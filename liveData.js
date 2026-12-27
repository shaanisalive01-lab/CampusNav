// Sample rooms and timetables for the live view of one block. Everything here is made up.
// To use a real block: list its rooms, and the timetable of EVERY section that uses it.
// If one section is missing, a room with a class in it will be shown as empty.
(function () {
    "use strict";

    const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const PERIODS = [["09:00", "10:00"], ["10:00", "11:00"], ["11:15", "12:15"], ["12:15", "13:15"], ["14:00", "15:00"], ["15:00", "16:00"]];
    const SUBJECTS = { M: "Mathematics", P: "Physics", C: "Chemistry", E: "Electronics", D: "Engineering Drawing", W: "Programming", H: "English" };

    // three floors of six rooms: 1 to 3 on one side of the corridor, 4 to 6 on the other. Stairs are beside 1 and 4.
    const rooms = [1, 2, 3].flatMap(floor => [1, 2, 3, 4, 5, 6].map(place => ({ id: "C" + floor + "0" + place, floor, place })));

    // one letter for each period of the day, "-" for a free one
    const WEEKS = [
        ["MPC-E-", "PM-WHH", "C-MPE-", "EWM---", "HPCM--", "MW----"],
        ["-CMEP-", "WWPM--", "MH-CPE", "-PMWE-", "EC-MPH", "--CM--"],
        ["EE-PM-", "C-HMWP", "PMEC--", "MCP-HW", "-WMPE-", "PE----"],
        ["WH-CMP", "-EPMC-", "HMW-EP", "CPE-M-", "MM-WCH", "-HP---"]
    ];
    const HOME_ROOMS = ["C101", "C102", "C103", "C104", "C106", "C201", "C202", "C203", "C205", "C206", "C301", "C302", "C304", "C305"];
    const classes = HOME_ROOMS.flatMap((room, i) => DAYS.flatMap((day, d) =>
        [...WEEKS[i % WEEKS.length][(d + i) % DAYS.length]].flatMap((letter, p) => (letter === "-" ? [] : [{
            id: "live-" + room + "-" + d + "-" + p,
            kind: "class",
            day,
            startTime: PERIODS[p][0],
            endTime: PERIODS[p][1],
            subject: SUBJECTS[letter],
            section: "Section " + String.fromCharCode(65 + i),
            room
        }]))));

    const events = [
        { id: "live-e1", kind: "event", day: "Monday", startTime: "10:00", endTime: "12:00", subject: "Robotics club demo", section: "Open to all", room: "C303" },
        { id: "live-e2", kind: "event", day: "Wednesday", startTime: "14:00", endTime: "16:00", subject: "Coding club", section: "Open to all", room: "C303" },
        { id: "live-e3", kind: "event", day: "Friday", startTime: "15:00", endTime: "17:00", subject: "Photography walk briefing", section: "Open to all", room: "C303" }
    ];

    const data = { place: "block-c", name: "Block C", days: DAYS, rooms, bookings: classes.concat(events) };
    if (typeof module !== "undefined") module.exports = data;
    else window.liveBlock = data;
})();
