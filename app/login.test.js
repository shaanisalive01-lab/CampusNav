// Run: node --test app/login.test.js
const test = require("node:test");
const assert = require("node:assert");
const { isSession, needsLogin, pageHTML } = require("./login.js");

test("a first visit to the app or to Home starts at the sign-in page", () => {
    assert.strictEqual(needsLogin("", null), true);
    assert.strictEqual(needsLogin("#home", null), true);
});

test("shared links, such as directions, open without signing in", () => {
    assert.strictEqual(needsLogin("#go/library", null), false);
    assert.strictEqual(needsLogin("#map", null), false);
    assert.strictEqual(needsLogin("#login", null), false);
});

test("someone who has chosen goes straight to Home", () => {
    assert.strictEqual(needsLogin("", "guest"), false);
    assert.strictEqual(needsLogin("#home", "student"), false);
});

test("only the two sample choices count as a saved session", () => {
    assert.strictEqual(isSession("guest"), true);
    assert.strictEqual(isSession("student"), true);
    ["admin", "", null, 1, {}].forEach(value => assert.strictEqual(isSession(value), false));
});

// the site is public and has no real sign-in, so it must never invite a real password
test("nothing on the page can be typed into or sent anywhere", () => {
    const html = pageHTML(name => "");
    const inputs = html.match(/<input[^>]*>/g);
    assert.strictEqual(inputs.length, 2);
    inputs.forEach(input => {
        assert.match(input, / readonly/);
        assert.match(input, /autocomplete="off"/);
        assert.doesNotMatch(input, / name=/);
    });
    assert.doesNotMatch(html, /<form|action=/);
    assert.match(html, /Sample/);
    assert.match(html, /Continue as guest/);
});
