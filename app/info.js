// Campus info: places and what they are for, emergency help and notices.
(function () {
    "use strict";

    // carried over from the old page; they are samples, not real announcements
    const NOTICES = [
        { name: "Timetable updates", about: "Check your timetable before heading to your next class." },
        { name: "Campus facilities", about: "Find facilities and places through CampusNav." },
        { name: "Event updates", about: "See Events for upcoming student activities." }
    ];

    function show(ctx) {
        const row = (href, glyph, title, about, extra) => '<li><a class="line" href="' + href + '"' + (extra || "") + '><span class="tile">' +
            ctx.icon(glyph) + "</span><span><strong>" + escapeHTML(title) + "</strong><small>" + escapeHTML(about) + "</small></span>" +
            ctx.icon("next") + "</a></li>";
        const group = (title, rows) => '<div class="section-head spaced"><h2>' + title + '</h2></div><ul class="lines">' + rows + "</ul>";

        ctx.sheet.innerHTML = ctx.pageHead("Campus info") +
            ctx.placeGroups().map(section => group(section.title, section.places.map(p => row(
                p.id === "main-gate" ? "#map" : "#go/" + p.id, p.icon, p.name,
                [p.about, p.sample && "Sample position"].filter(Boolean).join(" · ") || "Directions to the entrance")).join(""))).join("") +
            group("Emergency", row("tel:112", "alert", "Call 112", "India's emergency number")) +
            '<p class="note">Campus emergency contacts have not been added yet.</p>' +
            group(ctx.staffTools ? "People and tools" : "People and groups",
                row("#profs", "people", "Professors and departments", "Rooms, email and clubs") +
                row("#groups", "star", "Clubs and groups", "Join one and find where it meets") +
                (ctx.staffTools
                    ? row("#cr", "edit", "Class rep", "Change a room or time, or cancel a class") +
                      row("#club-admin", "edit", "Club admin", "Publish a club event")
                    : "")) +
            group("Your entry", row("#login", "people",
                ctx.session === "student" ? "Sample student" : ctx.session === "guest" ? "Guest" : "Not signed in",
                "Open the sample sign-in page")) +
            group("Help", row("#report", "flag", "Report a problem", "Wrong directions, a broken facility or a safety concern (sample)")) +
            group("Share", '<li><button type="button" class="line" id="shareApp"><span class="tile">' + ctx.icon("share") +
                "</span><span><strong>Share CampusNav</strong><small>Send the link to a friend</small></span>" + ctx.icon("next") + "</button></li>") +
            group('Notices <span class="sample-tag">Sample</span>', NOTICES.map(n => '<li><div class="line still"><span class="tile">' + ctx.icon("bell") + "</span><span><strong>" +
                escapeHTML(n.name) + "</strong><small>" + escapeHTML(n.about) + "</small></span></div></li>").join(""));
        ctx.sheet.querySelector("#shareApp").addEventListener("click", ctx.shareApp);
    }

    window.InfoScreen = { show };
})();
