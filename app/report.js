// A sample "Report a problem" screen, tied to a place. It looks like the real thing, but it
// sends nothing and saves nothing: a real one needs a server and someone at the college to read it.
(function () {
    "use strict";

    const MIN_TEXT = 5;
    const MAX_TEXT = 500;
    const EXAMPLE = "The sign here points to the old entrance, so people walk to the wrong side.";

    const CATEGORIES = [
        { id: "directions", label: "Wrong directions" },
        { id: "facility", label: "Broken or missing facility" },
        { id: "clean", label: "Cleanliness" },
        { id: "safety", label: "Safety concern" },
        { id: "other", label: "Something else" }
    ];

    const escape = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
    const categoryLabel = id => (CATEGORIES.find(c => c.id === id) || { label: "" }).label;

    // errors is empty when ok; each message is a plain sentence for the person
    function validate(input, placeIds) {
        const report = input && typeof input === "object" ? input : {};
        const ids = Array.isArray(placeIds) ? placeIds : [];
        const errors = {};
        if (typeof report.place !== "string" || !ids.includes(report.place)) errors.place = "Choose where the problem is.";
        if (!CATEGORIES.some(c => c.id === report.category)) errors.category = "Choose the kind of problem.";
        const length = typeof report.text === "string" ? report.text.trim().length : 0;
        if (!length) errors.text = "Describe the problem in a few words.";
        else if (length < MIN_TEXT) errors.text = "Add a few more words so it can be understood.";
        else if (length > MAX_TEXT) errors.text = "Keep it under " + MAX_TEXT + " characters.";
        return { ok: !Object.keys(errors).length, errors };
    }

    const option = (value, label, selected) =>
        '<option value="' + escape(value) + '"' + (selected ? " selected" : "") + ">" + escape(label) + "</option>";

    // safety problems are not for a box that nobody may be reading: point to help that is
    const safetyNote = open => '<p class="demo safety-note"' + (open ? "" : " hidden") + ' role="note">' +
        '<strong>In an emergency call 112.</strong> <a href="tel:112">Call 112</a>. ' +
        "For harassment or ragging, contact the college's committee. Their details have not been added yet.</p>";

    function formHTML({ places, icon, pageHead, place, category, text, errors }) {
        const known = places.some(p => p.id === place);
        const mistakes = errors || {};
        const messages = Object.values(mistakes).map(escape).join(" ");
        return (pageHead ? pageHead("Report a problem") : "") + '<div class="report">' +
            '<p class="sample-row"><span class="sample-tag">Sample: nothing is sent or saved</span></p>' +
            '<p class="demo" role="note"><strong>Sample screen.</strong> Nothing is sent or saved, so please don\'t write a real complaint here.</p>' +
            '<label class="field">Where is the problem?<select id="reportPlace"' + (mistakes.place ? ' aria-invalid="true"' : "") + ">" +
            option("", "Choose a place", false) + places.map(p => option(p.id, p.name, known && p.id === place)).join("") + "</select></label>" +
            '<label class="field">What kind of problem?<select id="reportKind"' + (mistakes.category ? ' aria-invalid="true"' : "") + ">" +
            option("", "Choose one", false) + CATEGORIES.map(c => option(c.id, c.label, c.id === category)).join("") + "</select></label>" +
            safetyNote(category === "safety") +
            '<label class="field">What is wrong?<textarea id="reportText" rows="5" maxlength="' + MAX_TEXT + '" autocomplete="off"' +
            (mistakes.text ? ' aria-invalid="true"' : "") + ' placeholder="Say what you saw and where exactly">' + escape(text || "") + "</textarea></label>" +
            '<p class="note" id="reportCount">' + String((text || "").length) + " / " + MAX_TEXT + "</p>" +
            '<p class="problem" role="alert">' + messages + "</p>" +
            '<button type="button" class="btn primary wide" id="reportSend">Send (sample)</button>' +
            '<button type="button" class="btn wide" id="reportExample">' + (icon ? icon("flag") : "") + "Fill in an example</button></div>";
    }

    // what would have been sent: shown back so the idea is clear, and so it is clear nothing left
    function sentHTML({ report, places, icon }) {
        const place = places.find(p => p.id === report.place);
        return '<div class="report"><div class="arrived" role="status"><div class="tick">' + (icon ? icon("check") : "") + "</div>" +
            '<h1 id="reportDone" tabindex="-1">Report ready</h1><p>Sample screen: nothing was sent.</p></div>' +
            '<div class="login-card"><p class="note">This is what would reach the college:</p>' +
            "<p><strong>" + escape(place ? place.name : "") + "</strong><br>" + escape(categoryLabel(report.category)) + "</p>" +
            '<blockquote class="report-text">' + escape(report.text.trim()) + "</blockquote></div>" +
            '<button type="button" class="btn wide" id="reportAgain">Report another</button>' +
            '<a class="btn primary wide" href="#home">Done</a></div>';
    }

    if (typeof module !== "undefined") {
        module.exports = { CATEGORIES, MIN_TEXT, MAX_TEXT, validate, categoryLabel, formHTML, sentHTML };
        return;
    }

    function show(ctx) {
        const ids = ctx.places.map(p => p.id);
        const fresh = () => ({ place: ctx.place || "", category: "", text: "", errors: {} });
        let state = fresh();
        const sheet = ctx.sheet;
        const find = selector => sheet.querySelector(selector);

        function paint() {
            sheet.innerHTML = formHTML({ ...state, places: ctx.places, icon: ctx.icon, pageHead: ctx.pageHead });
            find("#reportPlace").addEventListener("change", event => { state.place = event.target.value; });
            find("#reportKind").addEventListener("change", event => {
                state.category = event.target.value;
                find(".safety-note").hidden = state.category !== "safety";
            });
            find("#reportText").addEventListener("input", event => {
                state.text = event.target.value;
                find("#reportCount").textContent = state.text.length + " / " + MAX_TEXT;
            });
            find("#reportExample").addEventListener("click", () => {
                state = { ...state, category: state.category || "directions", text: EXAMPLE, errors: {} };
                paint();
            });
            find("#reportSend").addEventListener("click", send);
        }

        function send() {
            const check = validate(state, ids);
            if (!check.ok) {
                state = { ...state, errors: check.errors };
                paint();
                const first = check.errors.place ? "#reportPlace" : check.errors.category ? "#reportKind" : "#reportText";
                find(first).focus();
                return;
            }
            sheet.innerHTML = sentHTML({ report: state, places: ctx.places, icon: ctx.icon });
            sheet.scrollTop = 0;
            find("#reportDone").focus();
            find("#reportAgain").addEventListener("click", () => { state = fresh(); paint(); });
        }

        paint();
    }

    window.ReportScreen = { show };
})();
