// The live view of one block: every room on every floor, lit while something is on in it.
// Rooms and timetables come from liveData.js and are samples. Class moves here are not saved.
(function () {
    "use strict";

    const { minutesOf, withMoves, statusOf, emptyRooms, fits } = LiveRooms;
    const NS = "http://www.w3.org/2000/svg";
    const FLOORS = ["Ground floor", "First floor", "Second floor"];
    const SHORT_FLOORS = ["G", "L1", "L2"];
    const OPENS = 8 * 60;
    const CLOSES = 18 * 60;

    // kept while the app is open, so coming back from directions shows the same thing
    const state = { preview: null, picked: "", found: false, moves: {}, locked: [], moved: "" };
    let playing = 0;
    let ctx = null;
    let model = null;

    // ---------- drawing ----------

    const TURN = -14 * Math.PI / 180;
    const SQUASH = 0.56;
    const GAP = 128;             // height between floors, so each one can be seen
    const WIDE = 100;            // one room along the corridor
    const DEEP = 62;
    const HALL = 30;
    const HIGH = 15;
    const point = (x, y, z) => ({
        x: x * Math.cos(TURN) - y * Math.sin(TURN),
        y: (x * Math.sin(TURN) + y * Math.cos(TURN)) * SQUASH - z
    });
    const text = points => points.map(p => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");

    function el(tag, attributes, parent) {
        const node = document.createElementNS(NS, tag);
        Object.keys(attributes).forEach(key => node.setAttribute(key, attributes[key]));
        parent.appendChild(node);
        return node;
    }

    function box(parent, x, y, w, d, z, h) {
        const top = [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
        const wall = (a, b, cls) => el("polygon", { points: text([point(...a, z), point(...b, z), point(...b, z + h), point(...a, z + h)]), class: cls }, parent);
        wall(top[0], top[3], "l-flank");
        wall(top[3], top[2], "l-front");
        el("polygon", { points: text(top.map(p => point(...p, z + h))), class: "l-roof" }, parent);
    }

    const spotOf = room => ({
        x: ((room.place - 1) % 3) * WIDE,
        y: room.place > 3 ? DEEP + HALL : 0,
        z: (room.floor - 1) * GAP
    });

    function build(svg) {
        const nodes = new Map();
        FLOORS.forEach((_, i) => {
            const floor = el("g", {}, svg);
            const slab = el("g", { class: "l-slab" }, floor);
            box(slab, -34, -8, 3 * WIDE + 42, 2 * DEEP + HALL + 16, i * GAP - 6, 6);
            const label = point(-34, 2 * DEEP + HALL + 8, i * GAP - 6);
            el("text", { x: label.x - 14, y: label.y, class: "l-floor" }, floor).textContent = SHORT_FLOORS[i];
            liveBlock.rooms.filter(room => room.floor === i + 1).forEach(room => {
                const at = spotOf(room);
                const g = el("g", { class: "l-room", tabindex: 0, role: "button" }, floor);
                box(g, at.x + 3, at.y, WIDE - 6, DEEP, at.z, HIGH);
                const middle = point(at.x + WIDE / 2, at.y + DEEP / 2, at.z + HIGH);
                el("text", { x: middle.x, y: middle.y, class: "l-name" }, g).textContent = room.id;
                const what = el("text", { x: middle.x, y: middle.y + 13, class: "l-what" }, g);
                g.addEventListener("click", () => pick(room.id));
                g.addEventListener("keydown", event => {
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); pick(room.id); }
                });
                nodes.set(room.id, { g, what });
            });
        });
        const way = el("polyline", { class: "l-way", points: "" }, svg);
        const frame = svg.getBBox();
        svg.setAttribute("viewBox", [frame.x - 6, frame.y - 8, frame.width + 12, frame.height + 16].map(n => n.toFixed(1)).join(" "));
        return { nodes, way };
    }

    // in at the entrance, up the stairs, along the corridor, to the door
    function wayTo(room) {
        const at = spotOf(room);
        const hall = DEEP + HALL / 2;
        const points = [point(-34, 2 * DEEP + HALL, 0), point(-16, hall, 0), point(-16, hall, at.z), point(at.x + WIDE / 2, hall, at.z),
            point(at.x + WIDE / 2, room.place > 3 ? at.y + 4 : at.y + DEEP - 4, at.z + (room.place > 3 ? HIGH : 0))];
        return text(points);
    }

    // ---------- what is on ----------

    const bookings = () => withMoves(liveBlock.bookings, state.moves);
    const roomOf = id => liveBlock.rooms.find(room => room.id === id);

    function moment() {
        if (state.preview) return state.preview;
        const t = ctx.now();
        return { day: t.toLocaleDateString("en-US", { weekday: "long" }), minute: t.getHours() * 60 + t.getMinutes() };
    }
    const asTime = minute => ctx.clock(String(Math.floor(minute / 60)).padStart(2, "0") + ":" + String(minute % 60).padStart(2, "0"));
    const spots = () => emptyRooms({ rooms: liveBlock.rooms, bookings: bookings(), locked: state.locked, ...moment() });
    const until = next => (next ? "No class until " + ctx.clock(next.startTime) : "No more classes today");

    // ---------- screen ----------

    const $ = selector => ctx.sheet.querySelector(selector);
    const SCHOOL_TIME = { day: "Monday", minute: 10 * 60 + 30 };

    function show(context) {
        ctx = context;
        stop();
        // outside class hours every room is empty, which shows nothing: open on a busy moment and say so
        const now = moment();
        if (!state.preview && !liveBlock.bookings.some(b => b.day === now.day && minutesOf(b.startTime) <= now.minute && now.minute < minutesOf(b.endTime))) {
            state.preview = { ...SCHOOL_TIME };
        }
        ctx.sheet.innerHTML = '<div class="live">' + ctx.pageHead(escapeHTML(liveBlock.name) + " live") +
            '<p class="sample-row"><span class="sample-tag">Sample rooms and timetables</span></p>' +
            '<p class="live-count" id="liveCount"></p>' +
            '<button type="button" class="btn primary wide" id="liveFind">' + ctx.icon("search") + "<span>Find me an empty room</span></button>" +
            '<div id="liveCard" aria-live="polite"></div>' +
            '<svg id="liveMap" class="live-map" role="group" aria-label="Rooms in ' + escapeHTML(liveBlock.name) + '"></svg>' +
            '<ul class="live-key" aria-label="What the colours mean"><li class="busy">Class on</li><li class="event">Event on</li><li>No class</li></ul>' +
            '<section class="live-time" aria-label="Time shown"><div class="live-clock"><b id="liveClock"></b>' +
            '<button type="button" class="live-small" id="liveNow">Back to now</button>' +
            '<button type="button" class="live-small" id="livePlay">Play the day</button></div>' +
            '<input type="range" id="liveRange" min="' + OPENS + '" max="' + CLOSES + '" step="5" aria-label="Time of day">' +
            '<div class="chips" role="group" aria-label="Day">' + liveBlock.days.map(day =>
                '<button type="button" data-chip="' + day + '">' + day.slice(0, 3) + "</button>").join("") + "</div></section>" +
            '<p class="note">"No class" means nothing is on the timetable. The room could still be locked.</p></div>';
        model = build($("#liveMap"));
        $("#liveFind").addEventListener("click", find);
        $("#livePlay").addEventListener("click", () => (playing ? stop() : play()));
        $("#liveNow").addEventListener("click", () => { stop(); state.preview = null; clearFound(); paint(); });
        $("#liveRange").addEventListener("input", event => { stop(); at({ minute: Number(event.target.value) }); });
        ctx.onChip(day => { stop(); at({ day }); });
        $("#liveCard").addEventListener("click", event => {
            const button = event.target.closest("[data-do]");
            if (button) ACTIONS[button.dataset.do]();
        });
        paint();
    }

    // a room that was found empty may not be at another time
    function clearFound() {
        if (state.found) { state.found = false; state.picked = ""; }
        state.moved = "";
    }

    function at(change) {
        const { day, minute } = moment();
        state.preview = { day: liveBlock.days.includes(day) ? day : liveBlock.days[0], minute, ...change };
        clearFound();
        paint();
    }

    function play() {
        let minute = moment().minute;
        if (minute < OPENS || minute >= CLOSES - 60) minute = 8 * 60 + 45;
        playing = setInterval(() => {
            if (!model || !model.way.isConnected) return stop();
            minute += 5;
            if (minute > CLOSES) return stop();
            at({ minute });
        }, 160);
        $("#livePlay").textContent = "Pause";
    }

    function stop() {
        clearInterval(playing);
        playing = 0;
        if (ctx && $("#livePlay")) $("#livePlay").textContent = "Play the day";
    }

    function pick(id) {
        stop();
        state.picked = state.picked === id ? "" : id;
        state.found = false;
        state.moved = "";
        paint();
    }

    // each press offers the next nearest room
    function find() {
        stop();
        const list = spots();
        const before = state.found ? list.findIndex(spot => spot.room.id === state.picked) : -1;
        state.moved = "";
        state.found = list.length > 0;
        state.picked = list.length ? list[(before + 1) % list.length].room.id : "";
        paint();
        if (!list.length) ctx.toast("Every room is in use or about to be");
    }

    const ACTIONS = {
        locked() {
            const id = state.picked;
            state.locked = state.locked.concat(id);
            state.found = false;
            find();
            ctx.toast(id + " left out for now", { label: "Undo", run: () => { state.locked = state.locked.filter(other => other !== id); if (model.way.isConnected) paint(); } });
        },
        move() {
            const { day, minute } = moment();
            const booking = statusOf(bookings(), state.picked, day, minute).current;
            const target = booking && spots().find(spot => fits(bookings(), booking, spot.room.id));
            if (!target) { ctx.toast("No empty room for the whole class"); return; }
            const before = { moves: { ...state.moves }, picked: state.picked };
            state.moves = { ...state.moves, [booking.id]: target.room.id };
            state.picked = target.room.id;
            state.moved = booking.id;
            paint();
            ctx.toast("Class moved to " + target.room.id, { label: "Undo", run: () => {
                Object.assign(state, before, { moved: "" });
                if (model.way.isConnected) paint();
            } });
        }
    };

    function cardHTML() {
        if (!state.picked) return "";
        const { day, minute } = moment();
        const room = roomOf(state.picked);
        const { current, next } = statusOf(bookings(), room.id, day, minute);
        const go = '<a class="go" href="#go/' + liveBlock.place + '" aria-label="Directions to ' + escapeHTML(liveBlock.name + ", then " + room.id) + '">Go<i>' + ctx.icon("next") + "</i></a>";
        const moved = current && current.id === state.moved;
        const words = moved ? current.section + " now meets here, not in " + current.from
            : current ? current.section + ", until " + ctx.clock(current.endTime)
            : until(next);
        return '<div class="live-card"><div><p class="room">' + escapeHTML(room.id) + "</p>" +
            '<p class="subject">' + escapeHTML(moved ? "Room changed: " + current.subject : current ? current.subject : FLOORS[room.floor - 1]) + "</p>" +
            "<p>" + escapeHTML(words) + "</p></div>" + go +
            (!current && !state.locked.includes(room.id) ? '<button type="button" class="live-small" data-do="locked">It\'s locked, find another</button>' : "") +
            (current && current.kind === "class" && !moved ? '<button type="button" class="live-small" data-do="move">Class rep demo: move this class</button>' : "") +
            "</div>";
    }

    function paint() {
        const { day, minute } = moment();
        const all = bookings();
        let used = 0;
        liveBlock.rooms.forEach(room => {
            const { current, next } = statusOf(all, room.id, day, minute);
            const { g, what } = model.nodes.get(room.id);
            const locked = !current && state.locked.includes(room.id);
            if (current) used += 1;
            g.setAttribute("class", "l-room" + (current ? (current.kind === "event" ? " event" : " busy") : "") + (locked ? " locked" : "") +
                (room.id === state.picked ? " picked" : ""));
            what.textContent = current ? (current.kind === "event" ? "Event" : current.section) : locked ? "Locked?" : "No class";
            g.setAttribute("aria-label", room.id + ", " + (current ? current.subject + ", " + current.section + ", until " + ctx.clock(current.endTime)
                : locked ? "reported locked" : until(next)));
            g.setAttribute("aria-pressed", String(room.id === state.picked));
        });
        model.way.setAttribute("points", state.picked ? wayTo(roomOf(state.picked)) : "");
        const card = cardHTML();
        // written only when it changes, so a screen reader is not told the same thing twice
        if ($("#liveCard").dataset.shown !== card) { $("#liveCard").innerHTML = card; $("#liveCard").dataset.shown = card; }
        $("#liveCount").innerHTML = "<b>" + used + "</b> in use <b>" + (liveBlock.rooms.length - used) + "</b> with no class";
        $("#liveFind span").textContent = state.found ? "Show another room" : "Find me an empty room";
        $("#liveClock").textContent = (state.preview ? "Preview: " : "Now: ") + day.slice(0, 3) + " " + asTime(minute);
        $("#liveNow").hidden = !state.preview;
        const range = $("#liveRange");
        range.value = minute;
        range.setAttribute("aria-valuetext", asTime(minute));
        ctx.sheet.querySelectorAll(".live-time [data-chip]").forEach(chip => chip.setAttribute("aria-pressed", String(chip.dataset.chip === day)));
    }

    // the clock moved on
    const refresh = () => { if (!state.preview && model && model.way.isConnected) paint(); };

    window.LiveScreen = { show, refresh };
})();
