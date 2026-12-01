// A sample sign-in page with a guest option. It shows how entry could look: it checks nothing and
// protects nothing. Real sign-in needs a server.
(function () {
    "use strict";

    const KEY = "campusnav-sample-session";
    const SESSIONS = ["student", "guest"];
    const isSession = value => SESSIONS.includes(value);
    // only the front door asks; a shared link to a place should open that place
    const needsLogin = (hash, session) => !isSession(session) && (hash === "" || hash === "#home");

    // the boxes are fixed on purpose, so nobody types a real password into a public sample
    const field = (label, type, value) => '<label class="field">' + label +
        '<input type="' + type + '" value="' + value + '" readonly autocomplete="off"></label>';

    const pageHTML = icon => '<div class="login">' +
        '<p class="login-logo">Campus<span>Nav</span></p>' +
        "<h1>Sign in</h1>" +
        '<p class="sample-row"><span class="sample-tag">Sample sign-in: not a real account</span></p>' +
        '<div class="login-card">' +
        field("College email", "email", "student@example.com") +
        field("Password", "password", "sample-only") +
        '<p class="note">These sample details are filled in and cannot be changed. Nothing is checked or sent.</p>' +
        '<button type="button" class="btn primary wide" data-enter="student">Sign in as sample student</button>' +
        "</div>" +
        '<button type="button" class="btn wide" data-enter="guest">' + icon("people") + "Continue as guest</button>" +
        '<p class="note">No account needed. Your choice is saved on this device only.</p></div>';

    if (typeof module !== "undefined") {
        module.exports = { isSession, needsLogin, pageHTML };
        return;
    }

    // kept here too, so a browser that refuses to save does not ask again and again
    let session = readJSON(KEY, null, isSession);

    function show(ctx) {
        ctx.sheet.innerHTML = pageHTML(ctx.icon);
        ctx.sheet.querySelectorAll("[data-enter]").forEach(button => button.addEventListener("click", () => {
            session = button.dataset.enter;
            writeJSON(KEY, session);
            // replace, so Back does not return to the sign-in page
            location.replace("#home");
        }));
    }

    window.LoginScreen = { show, needsLogin: hash => needsLogin(hash, session), session: () => session };
})();
