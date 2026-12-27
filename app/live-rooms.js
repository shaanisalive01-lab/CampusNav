// Which rooms have a class, which do not, and the nearest one without. No screen here, so it can be tested.
(function () {
    "use strict";

    const minutesOf = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
    const LEAST_USEFUL_MINUTES = 20;    // a room about to fill up is not worth the walk

    // moves: { bookingId: roomId }, the changes a class rep has made
    const withMoves = (bookings, moves) => bookings.map(b => (Object.hasOwn(moves, b.id) ? { ...b, room: moves[b.id], from: b.room } : b));

    // what is on in a room at a minute of a day, and what comes next
    function statusOf(bookings, room, day, minute) {
        const todays = bookings.filter(b => b.room === room && b.day === day)
            .sort((a, b) => minutesOf(a.startTime) - minutesOf(b.startTime));
        return {
            current: todays.find(b => minutesOf(b.startTime) <= minute && minute < minutesOf(b.endTime)) || null,
            next: todays.find(b => minutesOf(b.startTime) > minute) || null
        };
    }

    // metres from the block's entrance, by the stairs; a sample measure, like the block itself
    const walkTo = room => (room.floor - 1) * 18 + ((room.place - 1) % 3) * 8 + 6;

    // rooms with nothing scheduled for long enough, nearest first; then the ones free for longest
    function emptyRooms({ rooms, bookings, day, minute, locked = [] }) {
        return rooms.filter(room => !locked.includes(room.id)).map(room => {
            const { current, next } = statusOf(bookings, room.id, day, minute);
            return { room, current, next, free: next ? minutesOf(next.startTime) - minute : Infinity, walk: walkTo(room) };
        }).filter(spot => !spot.current && spot.free >= LEAST_USEFUL_MINUTES)
            .sort((a, b) => a.walk - b.walk || (a.free === b.free ? 0 : b.free - a.free));
    }

    // nothing else may be booked in the room while the class is on
    const fits = (bookings, booking, room) => !bookings.some(b => b.id !== booking.id && b.room === room && b.day === booking.day &&
        b.startTime < booking.endTime && booking.startTime < b.endTime);

    const api = { minutesOf, withMoves, statusOf, walkTo, emptyRooms, fits };
    if (typeof module !== "undefined") module.exports = api;
    else window.LiveRooms = api;
})();
