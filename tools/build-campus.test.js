// Run: node --test tools/build-campus.test.js
const test = require("node:test");
const assert = require("node:assert");
const { buildCampus, toSource } = require("./build-campus.js");

// positions are written in metres east and north of a corner, then turned into longitude and latitude
const DEGREE = 111320;
const at = (east, north) => [east / DEGREE, north / DEGREE];
const feature = (type, coordinates, properties) => ({ type: "Feature", properties: properties || {}, geometry: { type, coordinates } });
const place = (name, east, north, more) => feature("Point", at(east, north), { name, ...more });
const path = (points, more) => feature("LineString", points.map(p => at(...p)), more);
const campus = (...features) => ({ type: "FeatureCollection", features });
const gate = place("Main Gate", 0, 0, { category: "gate" });
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) <= 1, actual + " is not " + expected);

// walking distance from the gate, over the built graph
function walk(data, to) {
    const best = { "main-gate": 0 };
    const open = ["main-gate"];
    while (open.length) {
        const current = open.shift();
        Object.entries(data.graph[current] || {}).forEach(([next, metres]) => {
            if (best[next] === undefined || best[current] + metres < best[next]) {
                best[next] = best[current] + metres;
                open.push(next);
            }
        });
    }
    return best[to];
}

test("distance follows the bends of the traced path", () => {
    const { data, errors } = buildCampus(campus(gate, place("Boys Hostel", 100, 200, { category: "hostel" }),
        path([[0, 0], [0, 200], [100, 200]])));
    assert.deepStrictEqual(errors, []);
    near(walk(data, "boys-hostel"), 300);
});

test("a path ending beside the middle of another path joins it", () => {
    const { data, errors } = buildCampus(campus(gate, place("Library", 50, 80),
        path([[0, 0], [0, 200]]), path([[1.5, 80], [50, 80]])));
    assert.deepStrictEqual(errors, []);
    near(walk(data, "library"), 130);
});

test("a place no path reaches is an error that names it and the gap", () => {
    const { errors } = buildCampus(campus(gate, place("Library", 20, 100), path([[0, 0], [0, 200]])));
    assert.match(errors.join("\n"), /Library.*20 m/);
});

test("a place on a separate network is an error", () => {
    const { errors } = buildCampus(campus(gate, place("Ground", 300, 0),
        path([[0, 0], [100, 0]]), path([[200, 0], [300, 0]])));
    assert.match(errors.join("\n"), /Ground.*cannot be reached/);
});

test("floors above the same spot stay apart and only stairs join them", () => {
    const { data, errors } = buildCampus(campus(gate, place("Room 001", 0, 20), place("Room 101", 0, 20, { level: 1 }),
        path([[0, 0], [0, 20]]),
        path([[0, 20], [10, 20]], { stairs: true, from_level: 0, to_level: 1, metres: 15 }),
        path([[10, 20], [0, 20]], { level: 1 })));
    assert.deepStrictEqual(errors, []);
    near(walk(data, "room-001"), 20);
    near(walk(data, "room-101"), 45);
    assert.strictEqual(data.stairEdges.length, 1);
});

test("a measured length replaces the traced one", () => {
    const { data } = buildCampus(campus(gate, place("Library", 0, 100),
        path([[0, 0], [0, 40], [0, 100]], { metres: 130 })));
    near(walk(data, "library"), 130);
});

test("missing main gate, repeated ids and unknown categories are errors", () => {
    const { errors } = buildCampus(campus(place("Library", 0, 0), place("Library", 0, 50),
        place("Pool", 0, 100, { category: "swim" }), path([[0, 0], [0, 100]])));
    const all = errors.join("\n");
    assert.match(all, /main-gate/);
    assert.match(all, /library.*more than once/);
    assert.match(all, /swim/);
});

test("an id that could break a link is refused", () => {
    const { errors } = buildCampus(campus(gate, place("Lab", 0, 10, { id: "lab\"><img" }), path([[0, 0], [0, 10]])));
    assert.match(errors.join("\n"), /id/);
});

test("bad input reports an error instead of crashing", () => {
    assert.ok(buildCampus(null).errors.length);
    assert.ok(buildCampus(campus(feature("LineString", [[0, 0], ["x", 1]]))).errors.length);
});

test("ids the app already uses but the file lacks are warnings", () => {
    const { warnings } = buildCampus(campus(gate, path([[0, 0], [0, 10]])), ["a204", "main-gate"]);
    assert.match(warnings.join("\n"), /a204/);
});

test("buildings and trees are carried onto the map, north at the top", () => {
    const ring = [at(0, 0), at(10, 0), at(10, 10), at(0, 0)];
    const { data } = buildCampus(campus(gate, place("Library", 0, 100), path([[0, 0], [0, 100]]),
        feature("Polygon", [ring], { height: 30 }), feature("Point", at(5, 5), { kind: "tree" })));
    assert.strictEqual(data.shapes[0].height, 30);
    assert.strictEqual(data.shapes[0].points.length, 3);
    assert.strictEqual(data.trees.length, 1);
    assert.ok(data.coordinates.library.y < data.coordinates["main-gate"].y);
});

test("drawings kilometres apart are refused, such as real ones added to the sample file", () => {
    const { errors } = buildCampus(campus(gate, path([[0, 0], [0, 10]]), feature("Point", [77.5, 13.1], { name: "Real Block" })));
    assert.match(errors.join("\n"), /km apart.*sample/);
});

test("the written file defines the data the app reads", () => {
    const { data } = buildCampus(campus(gate, path([[0, 0], [0, 10]])));
    const read = new Function(toSource(data) + "return { campusLocations, campusGraph, mapCoordinates, campusStairEdges, campusShapes, campusTrees };")();
    assert.strictEqual(read.campusLocations["main-gate"].category, "gate");
});
