# CampusNav design notes

The front end switched to this design on 26 November 2026. A local copy of the previous one, `old-frontend/`, is not part of the repository.

## Layout
- One page (`index.html`) with hash routes. Styles and screen scripts are in `app/`; campus data stays at the root.
- Five tabs: Home, Map, My day, Profs, Events. Groups sits beside Events. Campus info is reached from Home. Class rep and Club admin are hidden behind `STAFF_TOOLS` in `app/app.js` until there is sign-in.
- The map is drawn from `campusData.js`, generated from `campus/campus.geojson` by `tools/build-campus.js`. Building heights are illustrative, and the current sample drawing is not surveyed.
- Report a problem (`app/report.js`) is a sample: it validates and shows back what would be sent, then stops. It asks for no name or contact details, and warns against writing a real complaint.
- Offline: `sw.js` saves every local file named in `index.html`, so a release only needs its `?v=` numbers raised. The page is fetched from the network first (4 s limit), the versioned files from the saved copy first.
- Search (`app/search.js`) matches every word typed, in any order. Typos are only guessed at when nothing matches exactly, and the results are headed "Close matches".
- Live block (`app/live.js`, logic in `app/live-rooms.js`): its own drawing of one block, floor by floor. Blue is a class, orange an event, and each room also says so in words. Outside class hours it opens on a preview time and says so.
- When pins would overlap, the less important one is hidden until the map is zoomed in.

- A sample sign-in page with a guest option stands alone, without tabs or search. Its boxes are read-only so no one types a real password.

## Look
- Neutral surfaces and one blue (`#2457d6` light, `#8fadff` dark). Tokens are at the top of `app/app.css`; the dark values appear twice.
- Lexend. Rounded panels; the room number is the largest thing on a screen.
- Little text: icons with short labels.

## Interaction
- Pressable things shrink slightly. Motion respects "reduce motion".
- Removing or changing something offers Undo instead of asking first.
- Saved data stays in the browser. Storage keys are unchanged from the old front end.

## Not done yet
- Self-host the font and the photo reading library.
- Real professor, event, notice and member data, and the campus floor plan (the Science Block is a sample).
- Shared data and sign-in for class reps and club leaders.
