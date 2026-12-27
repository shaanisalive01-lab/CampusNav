# CampusNav

A phone-first campus app for SMVIT students: your next class, the way to it, your timetable and what is on at campus.

**Status: working prototype.** It is ready to be shown, not yet to be relied on. The map and its distances still need checking on campus, and much of the information is sample data.

**Website:** https://shaanisalive01-lab.github.io/CampusNav/

## What it does

- **Offline use:** after one visit with internet the app keeps its own files and opens without a signal. Directions, search, the map and the timetable all work. Google Maps links, the font and photo scanning need internet. A new release is saved the next time the app is opened online.
- **Share:** send a route (for example to a hostel) from the first step of the directions, or share the app from Campus info. It uses the phone's share sheet, or copies the link.
- **Report a problem (sample):** from the directions (**Report**), the "You're here" screen or Campus info. Choose a place and a kind of problem and describe it. It sends nothing and saves nothing: a real one needs a server and someone at the college to read the reports. Safety problems show 112 and a note that the college's committee details are not added yet.
- **Sample sign-in:** a first visit to Home offers a sample student or **Continue as guest**. The sample details cannot be edited, nothing is checked or sent, and both choices see the same app. Shared links skip this page. Reach it again from Campus info.
- **Home:** your next class with a countdown and when to leave, the rest of today, campus shortcuts and the next event.
- **Live block (sample):** from Home, see Block C room by room, lit while a class or event is on. Find the nearest room with no class for at least 20 minutes, slide or play through the day, and try moving a class as a class rep would. The rooms and timetables are made up, moves are not saved, and "no class" does not mean unlocked. Directions go to the block; the way to the room is drawn on the live view.
- **Map and directions:** a tilted campus map you can drag and zoom. Step-by-step directions with the total distance, from the Main Gate or another listed place, with a **No stairs** option. Search takes words in any order, offers close matches for typos when nothing matches exactly, and finds places by everyday words such as toilet, canteen or bank. Results and Campus info group places into academic, hostels, sports, parking and other facilities.
- **Timetable scanner:** take or choose a photo of your timetable. It is read in your browser and is not uploaded. Check every class before saving, because photo reading makes mistakes.
- **My day:** your week, free periods and directions to each mapped room.
- **Professors:** room, email and clubs, with search (sample entries for now).
- **Events and groups:** search, filter, join a group and find where it meets.
- **Nearby:** cafes, restaurants, hotels and transport, opened in Google Maps.
- **Campus info:** places, notices and the emergency number 112.
- **Class rep and club admin (hidden):** change or cancel a sample class, and publish club events. To turn them on, set `STAFF_TOOLS` to `true` in `app/app.js`.
- **Themes:** follow the phone, light or dark.

## What is sample data

Made-up information carries a dashed **Sample** label in the app: the starting timetable, built-in events, professors, groups and member counts, notices, and the **Science Block, Blocks C to H, hostels, college ground, sports room, parking, restrooms, ATM and admin office**, whose positions, paths and distances are made up.

The other campus places, routes and walking distances carry no label, but **they have not been verified on campus**.

## Limits

- There is no server and no sign-in, so the class rep and club admin tools are hidden. This is not security: the code is public. What is saved stays in that browser, and other students do not see it.
- The photo scanner was tuned on one timetable layout. Other layouts or photos may read worse.
- Offline use needs a first visit with internet, and a browser that supports it. The font (Google Fonts) and the photo reading library (jsDelivr) load from other websites and are not saved. Offline use is not yet tested on real phones.
- It has not been tested on a range of real phones, or with many people on the public site at once.
- The report screen is a picture of how reporting could work. Nothing reaches anyone. Before a real one: decide who reads and answers reports, how serious complaints (harassment, ragging, safety) reach the right committee, and how personal data is handled.
- The sign-in page is a picture of how entry could work, not security. Real sign-in needs a server. GitHub says Pages sites should not be used to send passwords.

## Run it on your computer

There is no build step. From the project folder:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765/

To preview another time of the week, add `?now=Mon@09:48` before the `#`, for example `http://127.0.0.1:8765/?now=Mon@09:48#home`. This changes the class countdowns, not event dates.

## Tests

The timetable reader, the campus converter, the empty room finder, the sample sign-in and report rules and search have automated tests (needs Node.js):

```bash
node --test app/parser.test.js app/parser.stacked.test.js app/login.test.js app/search.test.js app/share.test.js app/sw.test.js app/report.test.js app/live-rooms.test.js tools/build-campus.test.js
```

The screens have no automated tests yet.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | The app. Screens are hash routes such as `#map` or `#go/library` |
| `app/` | Styles, screens, routing, map drawing and the timetable reader |
| `liveData.js` | Sample rooms and timetables for the live block. A real block needs the timetable of every section that uses it |
| `campus/campus.geojson` | The campus drawing: places, paths, buildings and trees |
| `tools/build-campus.js` | Checks the drawing and makes `campusData.js` from it |
| `campusData.js` | Generated map data. Do not edit it by hand |
| `timetableData.js` | Sample timetable and class rep changes |
| `eventsData.js` | Sample weekly events and club events |
| `app/professors.js` | Professor entries (samples) |
| `sw.js` | Offline use: keeps the app's files and renews them on a new release. Needs no list of files |
| `app/report.js` | The sample report-a-problem screen and its checks |
| `app/share.js`, `app/offline.js` | Sharing a route, and registering the offline worker |
| `app/search.js` | Search: any word order, close matches for typos |
| `utils.js` | Shared checks and safe browser storage |
| `redirect.js` and the other `.html` files | Keep old page addresses working |
| `DESIGN.md`, `PRODUCT.md` | Design and product notes |

## Adding real information

- **Campus map:** see below.
- **Professors:** get each person's permission first, use college email addresses, and set `PROFESSORS_ARE_SAMPLES` to `false` only when every entry is real. Anything in this repository is public.

## Loading your campus map

1. On [geojson.io](https://geojson.io), start with an empty map. Do not add to the sample file: its positions are made up.
2. Draw walking paths as **lines**, following their bends. Where two paths meet, end one on the other (within 3 m).
3. Add each place as a **point** on a path, at its entrance. Give it the properties below.
4. Draw buildings as **polygons**. `height` is optional (default 30).
5. Save the file as `campus/campus.geojson`, replacing the sample, then run:

```bash
node tools/build-campus.js
```

6. Fix any errors it lists. It writes nothing until they are gone. Read the warnings too.
7. In `index.html`, raise the number in `campusData.js?v=`, so browsers load the new map.

| On a | Property | Meaning |
| --- | --- | --- |
| Point | `name` | Required, for example `Main Gate`. One point must be the Main Gate |
| Point | `category` | `gate`, `academic`, `room`, `hostel`, `sports`, `parking`, `facility` (default) or `stairs` |
| Point | `id` | Optional; made from the name. Set it to match ids the app uses, such as `a204` |
| Point | `short` | Optional shorter map label |
| Point | `aliases`, `words` | Optional, comma separated: other names or room numbers, and extra search words |
| Point | `about`, `icon` | Optional description and icon |
| Point or line | `level` | `1` for the first floor. Only ground and first floor are supported |
| Line | `stairs` | `true` for stairs or steps, so **No stairs** avoids them. Between floors, add `from_level` and `to_level`; the line starts on the first |
| Line | `indoor` | `true` for a corridor |
| Line | `metres` | A measured length, used instead of the traced one |
| Point | `sample` | `true` shows a **Sample** label |
| Point | `kind` | `tree` for a decorative tree |
| Polygon | `kind` | `building` (default), `deck` (an upper floor) or `room` |

For hostels, sports areas and parking, add only the entrance point. For parking, put the vehicle type in the name.

The sample file holds the indoor paths for Block A and the Science Block. A new file has none until you draw them, with `level: 1` for the first floor.

## Before students use it

1. Walk every route and correct the map, distances, floors and stairs.
2. Replace or remove the sample information.
3. Test on real Android phones and iPhones, including the scanner.
4. Get the college's permission to use its name and campus information.
5. Keep the class rep and club admin tools hidden until there is sign-in and shared data.
6. Add a way for students to report wrong directions or scan errors.
