// Offline use. Keeps a copy of the app's own files, so it opens without a signal.
// Other sites (the font, Google Maps, the photo reader) are never touched and need internet.
(function () {
    "use strict";

    const PREFIX = "campusnav-";
    const META = "campusnav-current";    // remembers which saved copy is the newest
    const NETWORK_WAIT_MS = 4000;        // on a slow signal, show the saved page instead of waiting

    // the page's own files, from its source: no list to keep up to date by hand
    function localFiles(html) {
        const files = ["./"];
        for (const [, url] of String(html).matchAll(/(?:src|href)="([^"]+)"/g)) {
            if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url) || files.includes(url)) continue;
            files.push(url);
        }
        return files;
    }

    // the saved copy is renewed whenever the page changes (every release raises a ?v= number in it)
    function versionOf(html) {
        let hash = 5381;
        for (const letter of String(html)) hash = ((hash * 33) ^ letter.codePointAt(0)) >>> 0;
        return hash.toString(36);
    }

    // network-first: the page, so a new release shows up. cache-first: the versioned files. ignore: everything else.
    function strategyFor({ url, mode, method }, scope) {
        let target;
        let base;
        try {
            target = new URL(url);
            base = new URL(scope);
        } catch (error) {
            return "ignore";
        }
        if (method !== "GET" || target.origin !== base.origin || !target.pathname.startsWith(base.pathname)) return "ignore";
        return mode === "navigate" ? "network-first" : "cache-first";
    }

    if (typeof module !== "undefined") {
        module.exports = { localFiles, versionOf, strategyFor };
        return;
    }

    // ---------- the worker itself ----------

    const scope = self.registration.scope;
    const absolute = file => new URL(file, scope).href;
    const metaKey = absolute("__current");

    async function currentName() {
        const entry = await (await caches.open(META)).match(metaKey);
        return entry ? entry.text() : "";
    }

    async function fresh(url) {
        const response = await fetch(new Request(url, { cache: "reload" }));
        if (!response.ok) throw new Error(url + " " + response.status);
        return response;
    }

    // save every file of this release under its own name, then forget the older releases
    async function save(html, page) {
        const name = PREFIX + versionOf(html);
        const cache = await caches.open(name);
        const files = await Promise.all(localFiles(html).filter(file => file !== "./").map(async file => [absolute(file), await fresh(absolute(file))]));
        await Promise.all(files.map(([url, response]) => cache.put(url, response)));
        await cache.put(absolute("./"), page.clone());
        await cache.put(absolute("index.html"), page.clone());
        await (await caches.open(META)).put(metaKey, new Response(name));
        for (const other of await caches.keys()) {
            if (other.startsWith(PREFIX) && other !== META && other !== name) await caches.delete(other);
        }
    }

    async function install() {
        const page = await fresh(scope);
        await save(await page.clone().text(), page);
        await self.skipWaiting();
    }

    self.addEventListener("install", event => event.waitUntil(install()));
    self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

    async function savedPage(request) {
        return (await caches.match(request, { ignoreSearch: true })) || caches.match(absolute("index.html"));
    }

    async function networkFirst(request, event) {
        const live = fetch(request);
        const tooSlow = new Promise((resolve, reject) => setTimeout(() => reject(new Error("slow")), NETWORK_WAIT_MS));
        try {
            const response = await Promise.race([live, tooSlow]);
            // a new release? save it in the background, so it works offline too
            if (response.ok) {
                // both copies are taken now: once the page starts reading the response, it cannot be copied
                const forText = response.clone();
                const forSaving = response.clone();
                event.waitUntil((async () => {
                    const html = await forText.text();
                    if (PREFIX + versionOf(html) !== (await currentName())) await save(html, forSaving);
                })().catch(error => console.warn("CampusNav: could not renew the saved copy", error)));
            }
            return response;
        } catch (error) {
            return (await savedPage(request)) || live;
        }
    }

    async function cacheFirst(request, event) {
        const saved = await caches.match(request);
        if (saved) return saved;
        const response = await fetch(request);
        const name = await currentName();
        if (response.ok && name) event.waitUntil(caches.open(name).then(cache => cache.put(request, response.clone())).catch(() => {}));
        return response;
    }

    self.addEventListener("fetch", event => {
        const how = strategyFor({ url: event.request.url, mode: event.request.mode, method: event.request.method }, scope);
        if (how === "ignore") return;
        event.respondWith(how === "network-first" ? networkFirst(event.request, event) : cacheFirst(event.request, event));
    });
})();
