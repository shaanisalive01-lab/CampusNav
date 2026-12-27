// Run: node --test app/live-rooms.test.js
const test = require("node:test");
const assert = require("node:assert");
const { withMoves, statusOf, emptyRooms, fits, minutesOf } = require("./live-rooms.js");
const block = require("../liveData.js");

const rooms = [{ id: "C101", floor: 1, place: 1 }, { id: "C102", floor: 1, place: 2 }, { id: "C201", floor: 2, place: 1 }];
const maths = { id: "m", day: "Monday", startTime: "10:00", endTime: "11:00", subject: "Maths", room: "C101" };
const lab = { id: "l", day: "Monday", startTime: "11:00", endTime: "12:00", subject: "Lab", room: "C102" };
const bookings = [maths, lab];
const at = minutesOf;
const ids = spots => spots.map(s => s.room.id);

test("a class counts from its first minute until the minute it ends", () => {
    assert.strictEqual(statusOf(bookings, "C101", "Monday", at("09:59")).current, null);
    assert.strictEqual(statusOf(bookings, "C101", "Monday", at("10:00")).current, maths);
    assert.strictEqual(statusOf(bookings, "C101", "Monday", at("10:59")).current, maths);
    assert.strictEqual(statusOf(bookings, "C101", "Monday", at("11:00")).current, null);
    assert.strictEqual(statusOf(bookings, "C101", "Tuesday", at("10:30")).current, null);
});

test("a room in use is never offered, and the nearest comes first", () => {
    assert.deepStrictEqual(ids(emptyRooms({ rooms, bookings, day: "Monday", minute: at("10:30") })), ["C102", "C201"]);
    assert.deepStrictEqual(ids(emptyRooms({ rooms, bookings, day: "Tuesday", minute: at("10:30") })), ["C101", "C102", "C201"]);
});

test("a room that fills up within 20 minutes is left out", () => {
    assert.deepStrictEqual(ids(emptyRooms({ rooms, bookings, day: "Monday", minute: at("10:40") })), ["C102", "C201"]);
    assert.deepStrictEqual(ids(emptyRooms({ rooms, bookings, day: "Monday", minute: at("10:41") })), ["C201"]);
});

test("a room reported as locked is left out", () => {
    assert.deepStrictEqual(ids(emptyRooms({ rooms, bookings, day: "Monday", minute: at("10:30"), locked: ["C102"] })), ["C201"]);
});

test("moving a class frees its old room and fills the new one, without changing the timetable", () => {
    const moved = withMoves(bookings, { m: "C201" });
    assert.deepStrictEqual(ids(emptyRooms({ rooms, bookings: moved, day: "Monday", minute: at("10:30") })), ["C101", "C102"]);
    assert.strictEqual(moved[0].from, "C101");
    assert.strictEqual(maths.room, "C101");
});

test("a class cannot move into a room that is booked at the same time", () => {
    const long = { ...maths, endTime: "11:30" };
    assert.strictEqual(fits(bookings, long, "C102"), false);
    assert.strictEqual(fits(bookings, maths, "C102"), true);
    assert.strictEqual(fits(bookings, maths, "C101"), true);
});

test("the sample block never books a room twice, and only uses rooms it has", () => {
    const known = new Set(block.rooms.map(r => r.id));
    assert.strictEqual(new Set(block.bookings.map(b => b.id)).size, block.bookings.length);
    block.bookings.forEach(b => {
        assert.ok(known.has(b.room), b.room);
        assert.ok(b.startTime < b.endTime, b.id);
        assert.ok(fits(block.bookings, b, b.room), b.id);
    });
});
