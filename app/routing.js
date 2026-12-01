// Routes over the campus road graph in campusData.js: shortest path and walking steps.
(function () {
    "use strict";

    const WALK_METRES_PER_SECOND = 1.3;
    const STAIR_SECONDS = 20;
    const level = id => (mapCoordinates[id] ? mapCoordinates[id].level : 0);
    const roads = campusGraph;
    const stairLinks = new Set(campusStairEdges.flatMap(([a, b]) => [a + "|" + b, b + "|" + a]));
    const isStairs = (a, b) => stairLinks.has(a + "|" + b) || level(a) !== level(b);

    // stepFree leaves out every staircase and flight of steps
    function findPath(from, to, stepFree) {
        if (!Object.hasOwn(roads, from) || !Object.hasOwn(roads, to)) return null;
        const best = new Map([[from, 0]]);
        const previous = new Map();
        const open = new Set([from]);
        while (open.size) {
            const current = [...open].reduce((a, b) => (best.get(a) <= best.get(b) ? a : b));
            open.delete(current);
            if (current === to) break;
            Object.keys(roads[current]).forEach(next => {
                if (stepFree && isStairs(current, next)) return;
                const length = best.get(current) + roads[current][next];
                if (!best.has(next) || length < best.get(next)) {
                    best.set(next, length);
                    previous.set(next, current);
                    open.add(next);
                }
            });
        }
        if (!best.has(to)) return null;
        const path = [to];
        while (path[0] !== from) path.unshift(previous.get(path[0]));
        const stairs = path.some((id, i) => i > 0 && isStairs(path[i - 1], id));
        const metres = Math.round(best.get(to));
        const seconds = metres / WALK_METRES_PER_SECOND + (stairs ? STAIR_SECONDS : 0);
        return { path, metres, stairs, minutes: Math.max(1, Math.round(seconds / 60)) };
    }

    // headings come from the flat campus coordinates
    const heading = (a, b) => Math.atan2(mapCoordinates[b].y - mapCoordinates[a].y, mapCoordinates[b].x - mapCoordinates[a].x);

    // nameOf returns "" for a point that is only a bend in a road
    function buildSteps(path, nameOf) {
        const steps = [];
        let from = 0;
        let metres = 0;
        let facing = null;
        for (let i = 1; i < path.length; i++) {
            metres += roads[path[i - 1]][path[i]];
            const last = i === path.length - 1;
            const climbs = isStairs(path[i - 1], path[i]);
            const climbsNext = !last && isStairs(path[i], path[i + 1]);
            const bends = !last && Math.abs(Math.sin((heading(path[i], path[i + 1]) - heading(path[i - 1], path[i])) / 2)) > 0.24;
            const target = nameOf(path[i]);
            if (!(last || climbs || climbsNext || bends || target)) continue;
            let kind = "up";
            let word = "Go straight";
            if (climbs) {
                kind = "stairs";
                const rise = level(path[i]) - level(path[i - 1]);
                word = rise > 0 ? "Stairs up" : rise < 0 ? "Stairs down" : "Take the steps";
            } else if (facing !== null) {
                let turn = heading(path[from], path[from + 1]) - facing;
                turn = Math.atan2(Math.sin(turn), Math.cos(turn));
                if (Math.abs(turn) > 2.6) { kind = "left"; word = "Turn around"; }
                else if (Math.abs(turn) > 0.4) {
                    kind = turn > 0 ? "right" : "left";
                    word = turn > 0 ? "Turn right" : "Turn left";
                }
            }
            steps.push({ kind, word, metres: Math.round(metres), target, from, to: i });
            if (!climbs) facing = heading(path[i - 1], path[i]);
            from = i;
            metres = 0;
        }
        return steps;
    }

    window.CampusRoutes = { roads, level, findPath, buildSteps };
})();
