// Share a route: the phone's share sheet when there is one, otherwise copy the link.
(function () {
    "use strict";

    const MAIN_GATE = "main-gate";

    // only the place and the start go in the link: never the page's other settings, such as ?now=
    const routeLink = (base, destination, from) => String(base).split("#")[0].split("?")[0] +
        "#go/" + encodeURIComponent(destination) + (from && from !== MAIN_GATE ? "/" + encodeURIComponent(from) : "");

    function routeText({ place, from, metres, minutes, sample }) {
        return "Directions to " + place + " from " + from + ": " + metres + " m, about " + minutes + " min." +
            (sample ? " Sample location, don't follow on campus." : "");
    }

    // "shared", "cancelled" (the person closed the sheet), "copied" or "failed"
    async function share(data, nav) {
        if (nav && typeof nav.share === "function") {
            try {
                await nav.share(data);
                return "shared";
            } catch (error) {
                if (error && error.name === "AbortError") return "cancelled";
            }
        }
        try {
            if (nav && nav.clipboard && typeof nav.clipboard.writeText === "function") {
                await nav.clipboard.writeText(data.text + "\n" + data.url);
                return "copied";
            }
        } catch (error) {
            // blocked by the browser: fall through
        }
        return "failed";
    }

    if (typeof module !== "undefined") module.exports = { routeLink, routeText, share };
    else window.CampusShare = { routeLink, routeText, share: data => share(data, navigator) };
})();
