// Run: node --test app/sw.test.js
const test = require("node:test");
const assert = require("node:assert");
const { localFiles, versionOf, strategyFor } = require("../sw.js");

const PAGE = `<!doctype html><html><head>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend">
<link rel="stylesheet" href="app/app.css?v=14">
</head><body>
<a class="logo" href="#home">Home</a><a href="tel:112">Call</a><a href="mailto:a@b.c">Mail</a>
<svg><use href="#i-search"/></svg>
<script src="utils.js?v=2"></script>
<script src="app/app.js?v=19"></script>
<script src="//cdn.example.com/x.js"></script>
<img src="data:image/png;base64,AAAA">
<script src="app/app.js?v=19"></script>
</body></html>`;

test("the files to keep are the page's own, once each, plus the page itself", () => {
    assert.deepStrictEqual(localFiles(PAGE), ["./", "manifest.webmanifest", "icon.svg", "app/app.css?v=14", "utils.js?v=2", "app/app.js?v=19"]);
});

test("links to other sites, phone numbers and page anchors are left alone", () => {
    const files = localFiles(PAGE).join(" ");
    ["fonts.googleapis", "cdn.example.com", "tel:", "mailto:", "#home", "data:"].forEach(part => assert.ok(!files.includes(part), part));
});

test("a page with nothing else still keeps itself", () => {
    assert.deepStrictEqual(localFiles("<html></html>"), ["./"]);
    assert.deepStrictEqual(localFiles(""), ["./"]);
});

test("the version changes when the page changes, and only then", () => {
    assert.strictEqual(versionOf(PAGE), versionOf(PAGE));
    assert.notStrictEqual(versionOf(PAGE), versionOf(PAGE.replace("app.js?v=19", "app.js?v=20")));
    assert.match(versionOf(PAGE), /^[a-z0-9]+$/);
});

const SCOPE = "https://example.github.io/CampusNav/";
const ask = (url, mode, method) => strategyFor({ url, mode: mode || "no-cors", method: method || "GET" }, SCOPE);

test("the page itself tries the network first, so a new version shows up", () => {
    assert.strictEqual(ask(SCOPE, "navigate"), "network-first");
    assert.strictEqual(ask(SCOPE + "index.html?now=Mon@09:48", "navigate"), "network-first");
});

test("versioned files come from the saved copy first", () => {
    assert.strictEqual(ask(SCOPE + "app/app.js?v=19"), "cache-first");
    assert.strictEqual(ask(SCOPE + "campusData.js?v=5"), "cache-first");
});

test("other sites, other methods and files outside the app are never touched", () => {
    assert.strictEqual(ask("https://fonts.googleapis.com/css2?family=Lexend"), "ignore");
    assert.strictEqual(ask("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js"), "ignore");
    assert.strictEqual(ask(SCOPE + "app/app.js", "cors", "POST"), "ignore");
    assert.strictEqual(ask("https://example.github.io/OtherSite/app.js"), "ignore");
    assert.strictEqual(ask("not a url"), "ignore");
});
