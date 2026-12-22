// Run: node --test app/report.test.js
const test = require("node:test");
const assert = require("node:assert");
const { CATEGORIES, MAX_TEXT, validate, categoryLabel, formHTML, sentHTML } = require("./report.js");

const PLACES = [{ id: "library", name: "Library" }, { id: "boys-hostel", name: "Boys Hostel" }, { id: "atm", name: "ATM" }];
const IDS = PLACES.map(p => p.id);
const good = { place: "library", category: "directions", text: "The sign points the wrong way." };

test("a complete report is accepted", () => {
    assert.deepStrictEqual(validate(good, IDS), { ok: true, errors: {} });
});

test("a place, a kind of problem and some words are all needed", () => {
    const { ok, errors } = validate({ place: "", category: "", text: "" }, IDS);
    assert.strictEqual(ok, false);
    assert.deepStrictEqual(Object.keys(errors).sort(), ["category", "place", "text"]);
    Object.values(errors).forEach(message => assert.match(message, /^[A-Z].*\.$/));
});

test("a place or kind that is not on the lists is refused", () => {
    assert.ok(validate({ ...good, place: "pool" }, IDS).errors.place);
    assert.ok(validate({ ...good, category: "spam" }, IDS).errors.category);
    assert.ok(validate({ ...good, place: "__proto__" }, IDS).errors.place);
});

test("spaces alone are not a description, and the words are counted without them", () => {
    assert.ok(validate({ ...good, text: "      " }, IDS).errors.text);
    assert.ok(validate({ ...good, text: "  hi  " }, IDS).errors.text);
    assert.strictEqual(validate({ ...good, text: "  fine now  " }, IDS).ok, true);
});

test("a description over the limit is refused, and the limit itself is allowed", () => {
    assert.strictEqual(validate({ ...good, text: "a".repeat(MAX_TEXT) }, IDS).ok, true);
    assert.ok(validate({ ...good, text: "a".repeat(MAX_TEXT + 1) }, IDS).errors.text);
});

test("input of the wrong type does not crash", () => {
    assert.strictEqual(validate(null, IDS).ok, false);
    assert.strictEqual(validate({ place: 5, category: {}, text: [] }, IDS).ok, false);
    assert.strictEqual(validate(good, null).ok, false);
});

test("every kind of problem has a name", () => {
    CATEGORIES.forEach(c => assert.ok(c.label && categoryLabel(c.id) === c.label));
    assert.strictEqual(categoryLabel("nope"), "");
});

const form = state => formHTML({ places: PLACES, icon: () => "", ...state });

test("the screen says plainly that it is a sample and nothing is sent", () => {
    const html = form({});
    assert.match(html, /Sample/);
    assert.match(html, /nothing is sent or saved/i);
    assert.match(html, /real complaint/i);
});

test("the screen asks for no personal details", () => {
    const html = form({});
    assert.doesNotMatch(html, /type="(email|tel|password|url|file)"/);
    assert.doesNotMatch(html, /<form|action=|method=/);
    assert.doesNotMatch(html, /name or contact|your name|phone|email/i);
});

test("the description box has the same limit the check uses", () => {
    assert.match(form({}), new RegExp('<textarea[^>]*maxlength="' + MAX_TEXT + '"'));
});

test("every place can be chosen, and the one asked for is selected", () => {
    const html = form({ place: "boys-hostel" });
    PLACES.forEach(p => assert.ok(html.includes('value="' + p.id + '"')));
    assert.match(html, /<option value="boys-hostel" selected>/);
    assert.strictEqual((html.match(/ selected>/g) || []).length, 1);
});

test("a place that is not on the list selects nothing, so an old link cannot break the page", () => {
    const html = form({ place: "<script>x</script>" });
    assert.strictEqual((html.match(/ selected>/g) || []).length, 0);
    assert.doesNotMatch(html, /<script>x/);
});

test("place names, words and error messages are escaped", () => {
    const evil = "<img src=x onerror=window.__x=1>";
    const html = formHTML({ places: [{ id: "a", name: evil }], icon: () => "", place: "a", category: "other", text: evil, errors: { text: evil } });
    assert.doesNotMatch(html, /<img/);
    assert.match(html, /&lt;img/);
});

test("help for emergencies shows only when the problem is about safety", () => {
    const hidden = form({ category: "directions" });
    const shown = form({ category: "safety" });
    assert.match(hidden, /class="demo safety-note" hidden/);
    assert.doesNotMatch(shown, /class="demo safety-note" hidden/);
    assert.match(shown, /href="tel:112"/);
});

test("the confirmation shows what would have been sent, escaped, and says nothing was", () => {
    const evil = "<b onmouseover=alert(1)>hi</b>";
    const html = sentHTML({ report: { place: "library", category: "safety", text: evil }, places: PLACES, icon: () => "" });
    assert.match(html, /Library/);
    assert.match(html, /Safety concern/);
    assert.doesNotMatch(html, /<b onmouseover/);
    assert.match(html, /nothing was sent/i);
});
