// Turns campus/campus.geojson into campusData.js, and says what is wrong with the traced file.
// Run from the project folder:  node tools/build-campus.js
(function () {
    "use strict";

    const METRES_PER_DEGREE = 111320;
    const UNITS_PER_METRE = 1.5;      // size of the drawing: the pins and zoom limits expect this
    const JOIN_METRES = 3;            // traced points this close are the same point
    const NEAR_MISS_METRES = 10;      // a path end this close to another path was probably meant to meet it
    const WIDEST_METRES = 5000;       // no campus is wider: something is in the wrong place

    const ICONS = {
        gate: "gate", academic: "building", room: "door", hostel: "bed",
        sports: "ball", parking: "parking", facility: "pin", stairs: "stairs"
    };
    const SHAPES = ["building", "room", "deck"];
    const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

    const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const round = value => Math.round(value * 10) / 10;
    const isPosition = p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]) &&
        Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90;
    const words = value => (Array.isArray(value) ? value : String(value || "").split(","))
        .map(v => String(v).trim()).filter(Boolean);

    function positionsOf(geometry) {
        if (!geometry) return null;
        const list = geometry.type === "Point" ? [geometry.coordinates]
            : geometry.type === "LineString" ? geometry.coordinates
                : geometry.type === "Polygon" ? geometry.coordinates && geometry.coordinates[0] : null;
        const least = { Point: 1, LineString: 2, Polygon: 4 }[geometry.type];
        return Array.isArray(list) && list.length >= least && list.every(isPosition) ? list : null;
    }

    // longitude and latitude to metres east and south of the north-west corner
    function projector(positions) {
        const west = Math.min(...positions.map(p => p[0]));
        const north = Math.max(...positions.map(p => p[1]));
        const shrink = Math.cos(north * Math.PI / 180);
        return p => ({ x: (p[0] - west) * METRES_PER_DEGREE * shrink, y: (north - p[1]) * METRES_PER_DEGREE });
    }

    // the closest point to p on the segment from a to b, and how far along it is (0 to 1)
    function closest(p, a, b) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const t = dx || dy ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy))) : 0;
        return { t, x: a.x + dx * t, y: a.y + dy * t };
    }

    function readPaths(features, project, errors) {
        return features.map(({ geometry, properties }, i) => {
            const stairs = properties.stairs === true;
            const level = Number(properties.level || 0);
            const from = stairs ? Number(properties.from_level ?? level) : level;
            const to = stairs ? Number(properties.to_level ?? level) : level;
            const points = geometry.coordinates.map(project);
            const metres = properties.metres === undefined ? null : Number(properties.metres);
            const label = "Path " + (i + 1) + (properties.name ? " (" + properties.name + ")" : "");
            if (![0, 1].includes(from) || ![0, 1].includes(to)) errors.push(label + ": level must be 0 or 1.");
            if (metres !== null && !(metres > 0)) errors.push(label + ": metres must be a number above 0.");
            // only the two ends of a staircase can be joined to a floor
            const levels = points.map((_, n) => (n === points.length - 1 ? to : from));
            return { label, points, levels, stairs, indoor: properties.indoor === true, metres };
        });
    }

    // a path end or place beside the middle of a segment gets a point there, so the two can join
    function splitAt(paths, spot) {
        paths.forEach(line => {
            if (line.stairs) return;
            for (let i = 1; i < line.points.length; i++) {
                if (line.levels[i] !== spot.level) continue;
                const a = line.points[i - 1];
                const b = line.points[i];
                const hit = closest(spot, a, b);
                if (gap(spot, hit) > JOIN_METRES || gap(hit, a) <= JOIN_METRES || gap(hit, b) <= JOIN_METRES) continue;
                // a length measured on the ground stays the same however the line is cut
                line.points.splice(i, 0, { x: hit.x, y: hit.y });
                line.levels.splice(i, 0, spot.level);
                i++;
            }
        });
    }

    function nearestGap(spot, paths, skip) {
        let best = Infinity;
        paths.forEach(line => {
            if (line === skip) return;
            for (let i = 1; i < line.points.length; i++) {
                if (line.levels[i] !== spot.level) continue;
                best = Math.min(best, gap(spot, closest(spot, line.points[i - 1], line.points[i])));
            }
        });
        return best;
    }

    function readPlaces(features, project, errors) {
        const places = [];
        const used = new Set();
        features.forEach(({ geometry, properties }) => {
            const name = String(properties.name || "").trim();
            if (!name) { errors.push("A place has no name. Every point needs a name, unless its kind is \"tree\"."); return; }
            const id = properties.id === undefined ? slug(name) : String(properties.id);
            const category = String(properties.category || "facility").toLowerCase();
            const level = Number(properties.level || 0);
            if (!ID.test(id)) { errors.push(name + ": the id \"" + id + "\" may only use a-z, 0-9 and single hyphens."); return; }
            if (used.has(id)) { errors.push("The id \"" + id + "\" is used more than once."); return; }
            if (!Object.hasOwn(ICONS, category)) {
                errors.push(name + ": unknown category \"" + category + "\". Use one of " + Object.keys(ICONS).join(", ") + ".");
            }
            used.add(id);
            const info = {
                id, name, category, floor: level,
                short: String(properties.short || name),
                icon: String(properties.icon || ICONS[category] || "pin"),
                aliases: words(properties.aliases),
                words: words(properties.words),
                about: String(properties.about || ""),
                sample: properties.sample === true || properties.sample === "true"
            };
            places.push({ info, spot: { ...project(geometry.coordinates), level } });
        });
        return places;
    }

    // points close together on the same floor become one node of the walking graph
    function nodeStore() {
        const nodes = [];
        const find = (point, level) => nodes.find(n => n.level === level && gap(n, point) <= JOIN_METRES);
        return {
            nodes, find,
            add(point, level, id) {
                const node = { id: id || "p" + (nodes.length + 1), x: point.x, y: point.y, level };
                nodes.push(node);
                return node;
            }
        };
    }

    function connect(paths, store, errors) {
        const graph = {};
        const stairEdges = [];
        const indoorEdges = [];
        paths.forEach(line => {
            const joined = line.points.map((p, i) => store.find(p, line.levels[i]) || store.add(p, line.levels[i]));
            // measured between the joined points, so distances match what is drawn
            const lengths = joined.slice(1).map((node, i) => gap(joined[i], node));
            const traced = lengths.reduce((a, b) => a + b, 0);
            if (!traced) { errors.push(line.label + " has no length."); return; }
            const stretch = line.metres ? line.metres / traced : 1;
            const ids = joined.map(node => node.id);
            lengths.forEach((length, i) => {
                const a = ids[i];
                const b = ids[i + 1];
                if (a === b) return;
                const metres = round(length * stretch);
                if (graph[a] && graph[a][b] <= metres) return;
                (graph[a] = graph[a] || {})[b] = metres;
                (graph[b] = graph[b] || {})[a] = metres;
                if (line.stairs) stairEdges.push([a, b]);
                if (line.indoor) indoorEdges.push([a, b]);
            });
        });
        return { graph, stairEdges, indoorEdges };
    }

    function reachable(graph, from) {
        const seen = new Set([from]);
        const open = [from];
        while (open.length) {
            Object.keys(graph[open.pop()] || {}).forEach(next => {
                if (!seen.has(next)) { seen.add(next); open.push(next); }
            });
        }
        return seen;
    }

    function nearMisses(paths) {
        const found = [];
        paths.forEach(line => {
            [0, line.points.length - 1].forEach(i => {
                const spot = { ...line.points[i], level: line.levels[i] };
                const away = nearestGap(spot, paths, line);
                if (away > JOIN_METRES && away <= NEAR_MISS_METRES) {
                    found.push(line.label + " ends " + Math.round(away) + " m from another path. Join them if they meet on the ground.");
                }
            });
        });
        return found;
    }

    function build(geojson, expectedIds) {
        const errors = [];
        const warnings = [];
        const all = geojson && Array.isArray(geojson.features) ? geojson.features : null;
        if (!all) return { errors: ["The file is not a GeoJSON FeatureCollection."], warnings };

        const features = [];
        all.forEach((feature, i) => {
            if (feature && positionsOf(feature.geometry)) features.push({ ...feature, properties: feature.properties || {} });
            else errors.push("Feature " + (i + 1) + " is not a valid Point, LineString or Polygon.");
        });
        if (!features.length) return { errors: errors.concat("The file has nothing to draw."), warnings };

        const positions = features.flatMap(f => positionsOf(f.geometry));
        const project = projector(positions);
        const widest = Math.max(...positions.map(p => Math.hypot(project(p).x, project(p).y)));
        if (widest > WIDEST_METRES) {
            return { errors: errors.concat("Some drawings are " + Math.round(widest / 1000) + " km apart. Trace your campus in a new file: the sample file's positions are made up."), warnings };
        }
        const of = type => features.filter(f => f.geometry.type === type);
        const isTree = f => f.properties.kind === "tree";
        const paths = readPaths(of("LineString"), project, errors);
        const places = readPlaces(of("Point").filter(f => !isTree(f)), project, errors);
        if (!places.some(p => p.info.id === "main-gate")) errors.push("Add a point named \"Main Gate\" (id main-gate). Directions start there.");
        if (!paths.length) errors.push("The file has no walking paths.");
        if (errors.length) return { errors, warnings };

        paths.forEach(line => [0, line.points.length - 1].forEach(i => splitAt(paths, { ...line.points[i], level: line.levels[i] })));
        places.forEach(p => splitAt(paths, p.spot));

        // places take their own names as node ids, so links and timetables can point at them
        const onPath = (spot) => paths.some(line => line.points.some((q, i) => line.levels[i] === spot.level && gap(spot, q) <= JOIN_METRES));
        const store = nodeStore();
        places.forEach(({ info, spot }) => {
            if (!onPath(spot)) {
                const away = nearestGap(spot, paths);
                errors.push(info.name + " is not on a path" + (Number.isFinite(away) ? " (the nearest is " + Math.round(away) + " m away)." : " on its floor."));
            } else if (store.find(spot, spot.level)) {
                errors.push(info.name + " is on the same spot as another place. Move them at least " + JOIN_METRES + " m apart.");
            } else {
                store.add(spot, spot.level, info.id);
            }
        });
        if (errors.length) return { errors, warnings };

        const { graph, stairEdges, indoorEdges } = connect(paths, store, errors);
        const fromGate = reachable(graph, "main-gate");
        places.filter(p => !fromGate.has(p.info.id))
            .forEach(p => errors.push(p.info.name + " cannot be reached from the Main Gate. Check that its paths join."));
        warnings.push(...nearMisses(paths));
        (expectedIds || []).filter(id => !places.some(p => p.info.id === id))
            .forEach(id => warnings.push("The app's sample timetable, events, groups or professors use \"" + id + "\", which is not in this file."));
        if (errors.length) return { errors, warnings };

        const onMap = p => ({ x: round(p.x * UNITS_PER_METRE), y: round(p.y * UNITS_PER_METRE) });
        const coordinates = {};
        store.nodes.filter(n => graph[n.id]).forEach(n => { coordinates[n.id] = { ...onMap(n), level: n.level }; });
        const shapes = of("Polygon").map(({ geometry, properties }) => ({
            kind: SHAPES.includes(properties.kind) ? properties.kind : "building",
            height: Number(properties.height) > 0 ? Number(properties.height) : 30,
            // a GeoJSON ring repeats its first point at the end
            points: geometry.coordinates[0].slice(0, -1).map(p => onMap(project(p)))
        }));
        const trees = of("Point").filter(isTree).map(({ geometry, properties }) =>
            ({ ...onMap(project(geometry.coordinates)), size: Number(properties.size) > 0 ? Number(properties.size) : 8 }));

        return {
            errors, warnings,
            data: {
                locations: Object.fromEntries(places.map(p => [p.info.id, p.info])),
                graph, coordinates, stairEdges, indoorEdges, shapes, trees
            }
        };
    }

    function toSource(data) {
        const line = (name, value) => "const " + name + " = " + JSON.stringify(value, null, 1) + ";\n";
        return "// Made by tools/build-campus.js from campus/campus.geojson. Edit that file, not this one.\n\n" +
            line("campusLocations", data.locations) +
            line("campusGraph", data.graph) +
            line("mapCoordinates", data.coordinates) +
            line("campusStairEdges", data.stairEdges) +
            line("campusIndoorEdges", data.indoorEdges) +
            line("campusShapes", data.shapes) +
            line("campusTrees", data.trees);
    }

    module.exports = { buildCampus: build, toSource };

    // ids the rest of the app refers to by name
    const APP_FILES = ["timetableData.js", "eventsData.js", "app/groups.js", "app/professors.js"];

    function main() {
        const fs = require("node:fs");
        const path = require("node:path");
        const root = path.join(__dirname, "..");
        const source = process.argv[2] || path.join(root, "campus", "campus.geojson");
        let geojson;
        try {
            geojson = JSON.parse(fs.readFileSync(source, "utf8").replace(/^﻿/, ""));
        } catch (error) {
            console.error("Could not read " + source + ": " + error.message);
            process.exit(1);
        }
        const expected = [...new Set(APP_FILES.flatMap(file =>
            [...fs.readFileSync(path.join(root, file), "utf8").matchAll(/\b(?:location|room): "([a-z0-9-]+)"/g)].map(m => m[1])))];
        const { data, errors, warnings } = build(geojson, expected);
        warnings.forEach(w => console.log("Warning: " + w));
        if (errors.length) {
            errors.forEach(e => console.error("Error: " + e));
            console.error("Nothing was changed.");
            process.exit(1);
        }
        fs.writeFileSync(path.join(root, "campusData.js"), toSource(data));
        console.log("campusData.js written: " + Object.keys(data.locations).length + " places, " +
            Object.keys(data.coordinates).length + " path points. Now raise its ?v= number in index.html.");
    }

    if (require.main === module) main();
})();
