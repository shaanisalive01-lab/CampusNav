// Run: node --test app/share.test.js
const test = require("node:test");
const assert = require("node:assert");
const { routeLink, routeText, share } = require("./share.js");

const BASE = "https://example.github.io/CampusNav/";

test("a route link opens the directions to a place", () => {
    assert.strictEqual(routeLink(BASE, "boys-hostel", "main-gate"), BASE + "#go/boys-hostel");
});

test("a route link keeps a start point other than the Main Gate", () => {
    assert.strictEqual(routeLink(BASE, "library", "a105"), BASE + "#go/library/a105");
});

test("a route link never carries the page's other settings", () => {
    assert.strictEqual(routeLink(BASE + "?now=Mon@09:48", "library", "main-gate"), BASE + "#go/library");
    assert.strictEqual(routeLink(BASE + "#home", "library", "main-gate"), BASE + "#go/library");
});

test("odd characters in a place are encoded", () => {
    assert.strictEqual(routeLink(BASE, "a b/c", "main-gate"), BASE + "#go/a%20b%2Fc");
});

test("the message names the place, the start and the distance", () => {
    assert.strictEqual(routeText({ place: "Boys Hostel", from: "Main Gate", metres: 444, minutes: 6, sample: false }),
        "Directions to Boys Hostel from Main Gate: 444 m, about 6 min.");
});

test("the message of a made-up location says not to follow it", () => {
    assert.match(routeText({ place: "ATM", from: "Main Gate", metres: 60, minutes: 1, sample: true }), /Sample location/);
});

test("the share sheet is used when the phone has one", async () => {
    const seen = [];
    const result = await share({ title: "T", text: "words", url: "https://x/#go/a" }, { share: async data => seen.push(data) });
    assert.strictEqual(result, "shared");
    assert.deepStrictEqual(seen, [{ title: "T", text: "words", url: "https://x/#go/a" }]);
});

test("closing the share sheet is not an error", async () => {
    const nav = { share: async () => { throw Object.assign(new Error("closed"), { name: "AbortError" }); } };
    assert.strictEqual(await share({ title: "T", text: "w", url: "u" }, nav), "cancelled");
});

test("without a share sheet the link is copied with its message", async () => {
    const copied = [];
    const nav = { clipboard: { writeText: async text => copied.push(text) } };
    assert.strictEqual(await share({ title: "T", text: "words", url: "https://x/#go/a" }, nav), "copied");
    assert.deepStrictEqual(copied, ["words\nhttps://x/#go/a"]);
});

test("if the share sheet breaks the link is copied instead", async () => {
    const copied = [];
    const nav = {
        share: async () => { throw new Error("not allowed"); },
        clipboard: { writeText: async text => copied.push(text) }
    };
    assert.strictEqual(await share({ title: "T", text: "w", url: "u" }, nav), "copied");
    assert.strictEqual(copied.length, 1);
});

test("when nothing works it says so", async () => {
    assert.strictEqual(await share({ title: "T", text: "w", url: "u" }, {}), "failed");
    const nav = { clipboard: { writeText: async () => { throw new Error("blocked"); } } };
    assert.strictEqual(await share({ title: "T", text: "w", url: "u" }, nav), "failed");
});
