// Made by tools/build-campus.js from campus/campus.geojson. Edit that file, not this one.

const campusLocations = {
 "main-gate": {
  "id": "main-gate",
  "name": "Main Gate",
  "category": "gate",
  "floor": 0,
  "short": "Main Gate",
  "icon": "gate",
  "aliases": [],
  "words": [
   "entrance",
   "exit",
   "security"
  ],
  "about": "Campus entrance",
  "sample": false
 },
 "block-a": {
  "id": "block-a",
  "name": "Block A",
  "category": "academic",
  "floor": 0,
  "short": "Block A",
  "icon": "building",
  "aliases": [],
  "words": [
   "main block"
  ],
  "about": "Main academic block and classrooms",
  "sample": false
 },
 "stairs-a": {
  "id": "stairs-a",
  "name": "Block A Stairs",
  "category": "stairs",
  "floor": 0,
  "short": "Stairs",
  "icon": "stairs",
  "aliases": [],
  "words": [],
  "about": "",
  "sample": false
 },
 "a105": {
  "id": "a105",
  "name": "Room 105",
  "category": "room",
  "floor": 0,
  "short": "A105",
  "icon": "flask",
  "aliases": [
   "Physics Lab"
  ],
  "words": [
   "lab",
   "physics"
  ],
  "about": "Physics Lab, Block A",
  "sample": false
 },
 "a201": {
  "id": "a201",
  "name": "Room 201",
  "category": "room",
  "floor": 1,
  "short": "A201",
  "icon": "door",
  "aliases": [],
  "words": [],
  "about": "",
  "sample": false
 },
 "a204": {
  "id": "a204",
  "name": "Room 204",
  "category": "room",
  "floor": 1,
  "short": "A204",
  "icon": "door",
  "aliases": [],
  "words": [],
  "about": "",
  "sample": false
 },
 "library": {
  "id": "library",
  "name": "Library",
  "category": "facility",
  "floor": 0,
  "short": "Library",
  "icon": "book",
  "aliases": [],
  "words": [
   "books",
   "study",
   "reading",
   "quiet"
  ],
  "about": "Quiet study space, books and academic resources",
  "sample": false
 },
 "cafeteria": {
  "id": "cafeteria",
  "name": "Cafeteria",
  "category": "facility",
  "floor": 0,
  "short": "Cafeteria",
  "icon": "cup",
  "aliases": [],
  "words": [
   "food",
   "canteen",
   "coffee",
   "tea",
   "snacks",
   "lunch",
   "eat",
   "mess"
  ],
  "about": "Food, breaks and a place to meet friends",
  "sample": false
 },
 "science-block": {
  "id": "science-block",
  "name": "Science Block",
  "category": "academic",
  "floor": 0,
  "short": "Sci Block",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "",
  "sample": true
 },
 "science-ground": {
  "id": "science-ground",
  "name": "Science Block Ground Floor",
  "category": "room",
  "floor": 0,
  "short": "Sci Ground",
  "icon": "door",
  "aliases": [
   "B011",
   "B012"
  ],
  "words": [],
  "about": "",
  "sample": true
 },
 "science-first": {
  "id": "science-first",
  "name": "Science Block First Floor",
  "category": "room",
  "floor": 1,
  "short": "Sci Floor 1",
  "icon": "door",
  "aliases": [
   "B212"
  ],
  "words": [],
  "about": "",
  "sample": true
 },
 "boys-hostel": {
  "id": "boys-hostel",
  "name": "Boys Hostel",
  "category": "hostel",
  "floor": 0,
  "short": "Boys Hostel",
  "icon": "bed",
  "aliases": [],
  "words": [
   "dorm",
   "dormitory",
   "residence",
   "stay"
  ],
  "about": "",
  "sample": true
 },
 "girls-hostel": {
  "id": "girls-hostel",
  "name": "Girls Hostel",
  "category": "hostel",
  "floor": 0,
  "short": "Girls Hostel",
  "icon": "bed",
  "aliases": [],
  "words": [
   "dorm",
   "dormitory",
   "residence",
   "stay",
   "ladies"
  ],
  "about": "",
  "sample": true
 },
 "college-ground": {
  "id": "college-ground",
  "name": "College Ground",
  "category": "sports",
  "floor": 0,
  "short": "Ground",
  "icon": "ball",
  "aliases": [],
  "words": [
   "playground",
   "field"
  ],
  "about": "",
  "sample": true
 },
 "sports-room": {
  "id": "sports-room",
  "name": "Sports Room",
  "category": "sports",
  "floor": 0,
  "short": "Sports Room",
  "icon": "ball",
  "aliases": [],
  "words": [
   "games",
   "equipment"
  ],
  "about": "",
  "sample": true
 },
 "parking-two-wheeler": {
  "id": "parking-two-wheeler",
  "name": "Two-wheeler Parking",
  "category": "parking",
  "floor": 0,
  "short": "Bike Parking",
  "icon": "parking",
  "aliases": [],
  "words": [
   "bike",
   "scooter",
   "motorcycle",
   "two wheeler"
  ],
  "about": "",
  "sample": true
 },
 "parking-car": {
  "id": "parking-car",
  "name": "Car Parking",
  "category": "parking",
  "floor": 0,
  "short": "Car Parking",
  "icon": "parking",
  "aliases": [],
  "words": [
   "car",
   "four wheeler"
  ],
  "about": "",
  "sample": true
 },
 "restrooms-block-a": {
  "id": "restrooms-block-a",
  "name": "Restrooms (Block A)",
  "category": "facility",
  "floor": 0,
  "short": "Restrooms",
  "icon": "pin",
  "aliases": [],
  "words": [
   "toilet",
   "washroom",
   "bathroom",
   "lavatory",
   "loo"
  ],
  "about": "Block A, ground floor",
  "sample": true
 },
 "atm": {
  "id": "atm",
  "name": "ATM",
  "category": "facility",
  "floor": 0,
  "short": "ATM",
  "icon": "pin",
  "aliases": [],
  "words": [
   "bank",
   "cash",
   "money",
   "withdraw"
  ],
  "about": "Cash machine",
  "sample": true
 },
 "admin-office": {
  "id": "admin-office",
  "name": "Admin Office",
  "category": "facility",
  "floor": 0,
  "short": "Admin",
  "icon": "building",
  "aliases": [],
  "words": [
   "office",
   "principal",
   "administration",
   "fees",
   "accounts",
   "registrar"
  ],
  "about": "Administration",
  "sample": true
 },
 "block-c": {
  "id": "block-c",
  "name": "Block C",
  "category": "academic",
  "floor": 0,
  "short": "Block C",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "Entrance only",
  "sample": true
 },
 "block-d": {
  "id": "block-d",
  "name": "Block D",
  "category": "academic",
  "floor": 0,
  "short": "Block D",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "Entrance only",
  "sample": true
 },
 "block-e": {
  "id": "block-e",
  "name": "Block E",
  "category": "academic",
  "floor": 0,
  "short": "Block E",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "Entrance only",
  "sample": true
 },
 "block-f": {
  "id": "block-f",
  "name": "Block F",
  "category": "academic",
  "floor": 0,
  "short": "Block F",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "Entrance only",
  "sample": true
 },
 "block-g": {
  "id": "block-g",
  "name": "Block G",
  "category": "academic",
  "floor": 0,
  "short": "Block G",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "Entrance only",
  "sample": true
 },
 "block-h": {
  "id": "block-h",
  "name": "Block H",
  "category": "academic",
  "floor": 0,
  "short": "Block H",
  "icon": "building",
  "aliases": [],
  "words": [],
  "about": "Entrance only",
  "sample": true
 }
};
const campusGraph = {
 "main-gate": {
  "p27": 25,
  "parking-two-wheeler": 116.1,
  "parking-car": 116.1
 },
 "p27": {
  "main-gate": 25,
  "p28": 30,
  "atm": 34.7,
  "admin-office": 34.7
 },
 "p28": {
  "p27": 30,
  "block-a": 55,
  "p29": 75,
  "p30": 75
 },
 "block-a": {
  "p28": 55,
  "stairs-a": 30,
  "p31": 35,
  "p32": 35
 },
 "p29": {
  "p28": 75,
  "block-h": 70,
  "p43": 120.4
 },
 "p30": {
  "p28": 75,
  "science-block": 110,
  "block-g": 70
 },
 "stairs-a": {
  "block-a": 30,
  "p33": 15
 },
 "p31": {
  "block-a": 35,
  "restrooms-block-a": 17.8
 },
 "p32": {
  "block-a": 35
 },
 "restrooms-block-a": {
  "p31": 17.8,
  "a105": 17.2
 },
 "a105": {
  "restrooms-block-a": 17.2
 },
 "p33": {
  "stairs-a": 15,
  "p34": 25
 },
 "p34": {
  "p33": 25,
  "p35": 35,
  "p36": 35
 },
 "p35": {
  "p34": 35,
  "a201": 30
 },
 "p36": {
  "p34": 35,
  "a204": 30
 },
 "a201": {
  "p35": 30
 },
 "a204": {
  "p36": 30
 },
 "science-block": {
  "p30": 110,
  "science-ground": 30,
  "p37": 30
 },
 "science-ground": {
  "science-block": 30
 },
 "p37": {
  "science-block": 30,
  "p38": 15
 },
 "p38": {
  "p37": 15,
  "science-first": 35
 },
 "science-first": {
  "p38": 35
 },
 "block-h": {
  "p29": 70,
  "p39": 60
 },
 "p39": {
  "block-h": 60,
  "library": 25
 },
 "library": {
  "p39": 25,
  "p41": 81.3,
  "p44": 100
 },
 "block-g": {
  "p30": 70,
  "p40": 60
 },
 "p40": {
  "block-g": 60,
  "cafeteria": 25
 },
 "cafeteria": {
  "p40": 25,
  "p42": 87.3,
  "p45": 100
 },
 "p41": {
  "library": 81.3,
  "boys-hostel": 77.5
 },
 "boys-hostel": {
  "p41": 77.5
 },
 "p42": {
  "cafeteria": 87.3,
  "girls-hostel": 71.2
 },
 "girls-hostel": {
  "p42": 71.2
 },
 "p43": {
  "p29": 120.4,
  "college-ground": 91.7,
  "sports-room": 90
 },
 "college-ground": {
  "p43": 91.7
 },
 "sports-room": {
  "p43": 90
 },
 "parking-two-wheeler": {
  "main-gate": 116.1
 },
 "parking-car": {
  "main-gate": 116.1
 },
 "atm": {
  "p27": 34.7
 },
 "admin-office": {
  "p27": 34.7
 },
 "p44": {
  "library": 100,
  "block-c": 80
 },
 "block-c": {
  "p44": 80,
  "block-d": 60
 },
 "block-d": {
  "block-c": 60,
  "block-e": 86.7
 },
 "block-e": {
  "block-d": 86.7,
  "block-f": 60
 },
 "block-f": {
  "block-e": 60,
  "p45": 73.3
 },
 "p45": {
  "block-f": 73.3,
  "cafeteria": 100
 }
};
const mapCoordinates = {
 "main-gate": {
  "x": 535,
  "y": 559.5,
  "level": 0
 },
 "block-a": {
  "x": 535,
  "y": 387,
  "level": 0
 },
 "stairs-a": {
  "x": 535,
  "y": 312,
  "level": 0
 },
 "a105": {
  "x": 395,
  "y": 387,
  "level": 0
 },
 "a201": {
  "x": 475,
  "y": 252,
  "level": 1
 },
 "a204": {
  "x": 595,
  "y": 252,
  "level": 1
 },
 "library": {
  "x": 265,
  "y": 237,
  "level": 0
 },
 "cafeteria": {
  "x": 805,
  "y": 237,
  "level": 0
 },
 "science-block": {
  "x": 790,
  "y": 589.5,
  "level": 0
 },
 "science-ground": {
  "x": 730,
  "y": 589.5,
  "level": 0
 },
 "science-first": {
  "x": 785,
  "y": 522,
  "level": 1
 },
 "boys-hostel": {
  "x": 45,
  "y": 147,
  "level": 0
 },
 "girls-hostel": {
  "x": 1025,
  "y": 147,
  "level": 0
 },
 "college-ground": {
  "x": 95,
  "y": 642,
  "level": 0
 },
 "sports-room": {
  "x": 225,
  "y": 732,
  "level": 0
 },
 "parking-two-wheeler": {
  "x": 435,
  "y": 702,
  "level": 0
 },
 "parking-car": {
  "x": 635,
  "y": 702,
  "level": 0
 },
 "restrooms-block-a": {
  "x": 422,
  "y": 387,
  "level": 0
 },
 "atm": {
  "x": 587,
  "y": 522,
  "level": 0
 },
 "admin-office": {
  "x": 483,
  "y": 522,
  "level": 0
 },
 "block-c": {
  "x": 385,
  "y": 87,
  "level": 0
 },
 "block-d": {
  "x": 475,
  "y": 87,
  "level": 0
 },
 "block-e": {
  "x": 605,
  "y": 87,
  "level": 0
 },
 "block-f": {
  "x": 695,
  "y": 87,
  "level": 0
 },
 "block-g": {
  "x": 785,
  "y": 372,
  "level": 0
 },
 "block-h": {
  "x": 285,
  "y": 372,
  "level": 0
 },
 "p27": {
  "x": 535,
  "y": 522,
  "level": 0
 },
 "p28": {
  "x": 535,
  "y": 477,
  "level": 0
 },
 "p29": {
  "x": 360,
  "y": 477,
  "level": 0
 },
 "p30": {
  "x": 710,
  "y": 477,
  "level": 0
 },
 "p31": {
  "x": 450,
  "y": 387,
  "level": 0
 },
 "p32": {
  "x": 620,
  "y": 387,
  "level": 0
 },
 "p33": {
  "x": 535,
  "y": 237,
  "level": 1
 },
 "p34": {
  "x": 535,
  "y": 192,
  "level": 1
 },
 "p35": {
  "x": 475,
  "y": 192,
  "level": 1
 },
 "p36": {
  "x": 595,
  "y": 192,
  "level": 1
 },
 "p37": {
  "x": 850,
  "y": 589.5,
  "level": 0
 },
 "p38": {
  "x": 850,
  "y": 522,
  "level": 1
 },
 "p39": {
  "x": 265,
  "y": 297,
  "level": 0
 },
 "p40": {
  "x": 805,
  "y": 297,
  "level": 0
 },
 "p41": {
  "x": 155,
  "y": 184.5,
  "level": 0
 },
 "p42": {
  "x": 925,
  "y": 184.5,
  "level": 0
 },
 "p43": {
  "x": 225,
  "y": 597,
  "level": 0
 },
 "p44": {
  "x": 265,
  "y": 87,
  "level": 0
 },
 "p45": {
  "x": 805,
  "y": 87,
  "level": 0
 }
};
const campusStairEdges = [
 [
  "stairs-a",
  "p33"
 ],
 [
  "p37",
  "p38"
 ]
];
const campusIndoorEdges = [
 [
  "block-a",
  "stairs-a"
 ],
 [
  "block-a",
  "p31"
 ],
 [
  "block-a",
  "p32"
 ],
 [
  "p31",
  "restrooms-block-a"
 ],
 [
  "restrooms-block-a",
  "a105"
 ],
 [
  "stairs-a",
  "p33"
 ],
 [
  "science-block",
  "science-ground"
 ],
 [
  "science-block",
  "p37"
 ],
 [
  "p37",
  "p38"
 ]
];
const campusShapes = [
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 219,
    "y": 183
   },
   {
    "x": 311,
    "y": 183
   },
   {
    "x": 311,
    "y": 261
   },
   {
    "x": 219,
    "y": 261
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 759,
    "y": 183
   },
   {
    "x": 851,
    "y": 183
   },
   {
    "x": 851,
    "y": 261
   },
   {
    "x": 759,
    "y": 261
   }
  ]
 },
 {
  "kind": "building",
  "height": 16,
  "points": [
   {
    "x": 361,
    "y": 348
   },
   {
    "x": 709,
    "y": 348
   },
   {
    "x": 709,
    "y": 426
   },
   {
    "x": 361,
    "y": 426
   }
  ]
 },
 {
  "kind": "room",
  "height": 18,
  "points": [
   {
    "x": 379,
    "y": 355.5
   },
   {
    "x": 409,
    "y": 355.5
   },
   {
    "x": 409,
    "y": 375
   },
   {
    "x": 379,
    "y": 375
   }
  ]
 },
 {
  "kind": "deck",
  "height": 8,
  "points": [
   {
    "x": 435,
    "y": 165
   },
   {
    "x": 635,
    "y": 165
   },
   {
    "x": 635,
    "y": 279
   },
   {
    "x": 435,
    "y": 279
   }
  ]
 },
 {
  "kind": "room",
  "height": 18,
  "points": [
   {
    "x": 453,
    "y": 255
   },
   {
    "x": 493,
    "y": 255
   },
   {
    "x": 493,
    "y": 273
   },
   {
    "x": 453,
    "y": 273
   }
  ]
 },
 {
  "kind": "room",
  "height": 18,
  "points": [
   {
    "x": 577,
    "y": 255
   },
   {
    "x": 617,
    "y": 255
   },
   {
    "x": 617,
    "y": 273
   },
   {
    "x": 577,
    "y": 273
   }
  ]
 },
 {
  "kind": "building",
  "height": 16,
  "points": [
   {
    "x": 705,
    "y": 561
   },
   {
    "x": 880,
    "y": 561
   },
   {
    "x": 880,
    "y": 618
   },
   {
    "x": 705,
    "y": 618
   }
  ]
 },
 {
  "kind": "deck",
  "height": 8,
  "points": [
   {
    "x": 763,
    "y": 489
   },
   {
    "x": 875,
    "y": 489
   },
   {
    "x": 875,
    "y": 549
   },
   {
    "x": 763,
    "y": 549
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 0,
    "y": 114
   },
   {
    "x": 70,
    "y": 114
   },
   {
    "x": 70,
    "y": 159
   },
   {
    "x": 0,
    "y": 159
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 1015,
    "y": 114
   },
   {
    "x": 1085,
    "y": 114
   },
   {
    "x": 1085,
    "y": 159
   },
   {
    "x": 1015,
    "y": 159
   }
  ]
 },
 {
  "kind": "building",
  "height": 30,
  "points": [
   {
    "x": 360,
    "y": 0
   },
   {
    "x": 420,
    "y": 0
   },
   {
    "x": 420,
    "y": 60
   },
   {
    "x": 360,
    "y": 60
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 445,
    "y": 0
   },
   {
    "x": 505,
    "y": 0
   },
   {
    "x": 505,
    "y": 60
   },
   {
    "x": 445,
    "y": 60
   }
  ]
 },
 {
  "kind": "building",
  "height": 26,
  "points": [
   {
    "x": 575,
    "y": 0
   },
   {
    "x": 635,
    "y": 0
   },
   {
    "x": 635,
    "y": 60
   },
   {
    "x": 575,
    "y": 60
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 665,
    "y": 0
   },
   {
    "x": 725,
    "y": 0
   },
   {
    "x": 725,
    "y": 60
   },
   {
    "x": 665,
    "y": 60
   }
  ]
 },
 {
  "kind": "building",
  "height": 30,
  "points": [
   {
    "x": 825,
    "y": 345
   },
   {
    "x": 885,
    "y": 345
   },
   {
    "x": 885,
    "y": 405
   },
   {
    "x": 825,
    "y": 405
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 205,
    "y": 349.5
   },
   {
    "x": 255,
    "y": 349.5
   },
   {
    "x": 255,
    "y": 409.5
   },
   {
    "x": 205,
    "y": 409.5
   }
  ]
 }
];
const campusTrees = [
 {
  "x": 340,
  "y": 195,
  "size": 9
 },
 {
  "x": 371,
  "y": 210,
  "size": 7
 },
 {
  "x": 695,
  "y": 195,
  "size": 8
 },
 {
  "x": 730,
  "y": 216,
  "size": 10
 },
 {
  "x": 307,
  "y": 519,
  "size": 9
 },
 {
  "x": 340,
  "y": 540,
  "size": 7
 },
 {
  "x": 905,
  "y": 522,
  "size": 10
 },
 {
  "x": 910,
  "y": 594,
  "size": 7
 },
 {
  "x": 435,
  "y": 546,
  "size": 8
 },
 {
  "x": 640,
  "y": 546,
  "size": 9
 },
 {
  "x": 231,
  "y": 342,
  "size": 8
 },
 {
  "x": 843,
  "y": 345,
  "size": 9
 },
 {
  "x": 335,
  "y": 42,
  "size": 8
 },
 {
  "x": 435,
  "y": 34.5,
  "size": 7
 },
 {
  "x": 555,
  "y": 39,
  "size": 9
 },
 {
  "x": 655,
  "y": 30,
  "size": 8
 },
 {
  "x": 745,
  "y": 42,
  "size": 9
 },
 {
  "x": 885,
  "y": 312,
  "size": 8
 }
];
