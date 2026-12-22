// Registers the offline worker (sw.js) and says when the connection comes and goes.
(function () {
    "use strict";

    function start({ toast }) {
        window.addEventListener("offline", () => toast("You're offline. Maps links and photo scanning need internet."));
        window.addEventListener("online", () => toast("Back online"));
        if (!navigator.onLine) toast("You're offline. Saved pages still work.");

        // service workers only run on https, or on this computer
        if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
        const firstTime = !navigator.serviceWorker.controller;
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("sw.js").then(registration => {
                if (!firstTime) return;
                registration.addEventListener("updatefound", () => {
                    const worker = registration.installing;
                    if (worker) worker.addEventListener("statechange", () => {
                        if (worker.state === "activated") toast("Ready to use offline");
                    });
                });
            }).catch(() => { /* no offline mode in this browser: the app works as before */ });
        });
    }

    window.CampusOffline = { start };
})();
