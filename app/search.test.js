// Run: node --test app/search.test.js
const test = require("node:test");
const assert = require("node:assert");
const { normalize, score, rank, filter } = require("./search.js");

const PLACES = [
    { id: "library", fields: ["Library", "books"] },
    { id: "cafeteria", fields: ["Cafeteria", "food", "canteen", "coffee"] },
    { id: "science-block", fields: ["Sci Block", "Science Block"] },
    { id: "boys-hostel", fields: ["Boys Hostel", "hostel"] },
    { id: "girls-hostel", fields: ["Girls Hostel", "hostel"] },
    { id: "a105", fields: ["A105", "Room 105", "Physics Lab", "lab"] },
    { id: "restrooms", fields: ["Restrooms", "toilet", "washroom"] }
];
const ids = (query, fuzzy) => rank(query, PLACES, p => p.fields, { fuzzy }).map(p => p.id);

test("case, accents and punctuation do not matter", () => {
    assert.strictEqual(normalize("  Prof.  CAFÉ!! "), "prof cafe");
    assert.deepStrictEqual(ids("LIBRARY"), ["library"]);
    assert.deepStrictEqual(ids("caf\u00e9te"), ["cafeteria"]);
});

test("words can be typed in any order and every word must match", () => {
    assert.deepStrictEqual(ids("hostel boys"), ["boys-hostel"]);
    assert.deepStrictEqual(ids("sci block"), ["science-block"]);
    assert.deepStrictEqual(ids("boys library"), []);
});

test("an exact word beats a start of a word, which beats a fragment", () => {
    const list = [{ f: ["classroom"] }, { f: ["room"] }, { f: ["roomy"] }];
    const order = rank("room", list, x => x.f).map(x => x.f[0]);
    assert.deepStrictEqual(order, ["room", "roomy", "classroom"]);
});

test("a match in the first field ranks above the same match later", () => {
    const list = [{ id: "later", f: ["Block A", "food court"] }, { id: "first", f: ["Food Hall", "x"] }];
    assert.deepStrictEqual(rank("food", list, x => x.f).map(x => x.id), ["first", "later"]);
});

test("a single letter matches only the start of a word", () => {
    assert.deepStrictEqual(ids("a"), ["a105"]);
});

test("in a longer search a single letter must be a whole word, not the start of any word", () => {
    const people = [{ f: ["Prof. Sample C", "Electronics"] }, { f: ["Prof. Sample D", "Chemistry"] }];
    assert.strictEqual(rank("prof sample c", people, x => x.f).length, 1);
    assert.strictEqual(rank("prof sample d", people, x => x.f).length, 1);
});

test("two letters match only the start of a word, never the middle", () => {
    const list = [{ f: ["Main Gate", "security"] }, { f: ["Car Parking", "four wheeler"] }];
    assert.deepStrictEqual(rank("ur", list, x => x.f), []);
    assert.strictEqual(rank("secu", list, x => x.f).length, 1);
    assert.deepStrictEqual(ids("li"), ["library"]);
});

test("a number matches inside a room number", () => {
    assert.deepStrictEqual(ids("105"), ["a105"]);
});

test("typos are ignored unless close matches are asked for", () => {
    ["libary", "cafetria", "hostle", "sceince"].forEach(word => assert.deepStrictEqual(ids(word), []));
});

test("close matches forgive a missing, extra, wrong or swapped letter", () => {
    assert.deepStrictEqual(ids("libary", true), ["library"]);
    assert.deepStrictEqual(ids("cafetria", true), ["cafeteria"]);
    assert.deepStrictEqual(ids("sceince", true), ["science-block"]);
    assert.deepStrictEqual(ids("libraryy", true), ["library"]);
    assert.deepStrictEqual(ids("toliet", true), ["restrooms"]);
    assert.deepStrictEqual(ids("boys hostle", true), ["boys-hostel"]);
});

test("short words are never guessed at, even if one letter is off a real word", () => {
    assert.deepStrictEqual(ids("food", true), ["cafeteria"]);
    assert.deepStrictEqual(ids("good", true), []);
    assert.deepStrictEqual(ids("lib", true), ["library"]);
    assert.deepStrictEqual(ids("lob", true), []);
});

test("close matches stay close: unrelated words do not match", () => {
    assert.deepStrictEqual(ids("garage", true), []);
    assert.deepStrictEqual(ids("hospital", true), []);
});

test("empty, blank and very long input are safe and fast", () => {
    assert.strictEqual(score("", ["Library"]), 0);
    assert.strictEqual(score("   ", ["Library"]), 0);
    const began = Date.now();
    assert.deepStrictEqual(ids("a".repeat(5000), true), []);
    assert.deepStrictEqual(ids("zzzz ".repeat(2000), true), []);
    assert.ok(Date.now() - began < 200);
});

test("odd values in the data do not crash a search", () => {
    const list = [{ f: [undefined, null, 42, "Library"] }];
    assert.strictEqual(rank("library", list, x => x.f).length, 1);
});

test("a filter keeps exact matches, and forgives typos only when there are none", () => {
    const names = ["Robotics Club", "Photography and Media", "Campus Gaming"];
    assert.deepStrictEqual(filter("media photo", names, n => [n]), ["Photography and Media"]);
    assert.deepStrictEqual(filter("robotcs", names, n => [n]), ["Robotics Club"]);
    assert.deepStrictEqual(filter("", names, n => [n]), names);
    assert.deepStrictEqual(filter("zzzz", names, n => [n]), []);
});
