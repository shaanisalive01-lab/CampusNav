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
  "words": [],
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
  "words": [],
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
   "lab"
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
   "books"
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
   "coffee"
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
  "words": [],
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
  "words": [],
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
  "words": [],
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
  "words": [],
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
   "scooter"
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
   "car"
  ],
  "about": "",
  "sample": true
 }
};
const campusGraph = {
 "main-gate": {
  "p18": 55,
  "parking-two-wheeler": 116.1,
  "parking-car": 116.1
 },
 "p18": {
  "main-gate": 55,
  "block-a": 55,
  "p19": 75,
  "p20": 75
 },
 "block-a": {
  "p18": 55,
  "stairs-a": 30,
  "p21": 35,
  "p22": 35
 },
 "p19": {
  "p18": 75,
  "p29": 70,
  "p35": 120.4
 },
 "p20": {
  "p18": 75,
  "science-block": 110,
  "p31": 70
 },
 "stairs-a": {
  "block-a": 30,
  "p23": 15
 },
 "p21": {
  "block-a": 35,
  "a105": 35
 },
 "p22": {
  "block-a": 35
 },
 "a105": {
  "p21": 35
 },
 "p23": {
  "stairs-a": 15,
  "p24": 25
 },
 "p24": {
  "p23": 25,
  "p25": 35,
  "p26": 35
 },
 "p25": {
  "p24": 35,
  "a201": 30
 },
 "p26": {
  "p24": 35,
  "a204": 30
 },
 "a201": {
  "p25": 30
 },
 "a204": {
  "p26": 30
 },
 "science-block": {
  "p20": 110,
  "science-ground": 30,
  "p27": 30
 },
 "science-ground": {
  "science-block": 30
 },
 "p27": {
  "science-block": 30,
  "p28": 15
 },
 "p28": {
  "p27": 15,
  "science-first": 35
 },
 "science-first": {
  "p28": 35
 },
 "p29": {
  "p19": 70,
  "p30": 60
 },
 "p30": {
  "p29": 60,
  "library": 25
 },
 "library": {
  "p30": 25,
  "p33": 81.3
 },
 "p31": {
  "p20": 70,
  "p32": 60
 },
 "p32": {
  "p31": 60,
  "cafeteria": 25
 },
 "cafeteria": {
  "p32": 25,
  "p34": 87.3
 },
 "p33": {
  "library": 81.3,
  "boys-hostel": 77.5
 },
 "boys-hostel": {
  "p33": 77.5
 },
 "p34": {
  "cafeteria": 87.3,
  "girls-hostel": 71.2
 },
 "girls-hostel": {
  "p34": 71.2
 },
 "p35": {
  "p19": 120.4,
  "college-ground": 91.7,
  "sports-room": 90
 },
 "college-ground": {
  "p35": 91.7
 },
 "sports-room": {
  "p35": 90
 },
 "parking-two-wheeler": {
  "main-gate": 116.1
 },
 "parking-car": {
  "main-gate": 116.1
 }
};
const mapCoordinates = {
 "main-gate": {
  "x": 535,
  "y": 445.5,
  "level": 0
 },
 "block-a": {
  "x": 535,
  "y": 273,
  "level": 0
 },
 "stairs-a": {
  "x": 535,
  "y": 198,
  "level": 0
 },
 "a105": {
  "x": 395,
  "y": 273,
  "level": 0
 },
 "a201": {
  "x": 475,
  "y": 138,
  "level": 1
 },
 "a204": {
  "x": 595,
  "y": 138,
  "level": 1
 },
 "library": {
  "x": 265,
  "y": 123,
  "level": 0
 },
 "cafeteria": {
  "x": 805,
  "y": 123,
  "level": 0
 },
 "science-block": {
  "x": 790,
  "y": 475.5,
  "level": 0
 },
 "science-ground": {
  "x": 730,
  "y": 475.5,
  "level": 0
 },
 "science-first": {
  "x": 785,
  "y": 408,
  "level": 1
 },
 "boys-hostel": {
  "x": 45,
  "y": 33,
  "level": 0
 },
 "girls-hostel": {
  "x": 1025,
  "y": 33,
  "level": 0
 },
 "college-ground": {
  "x": 95,
  "y": 528,
  "level": 0
 },
 "sports-room": {
  "x": 225,
  "y": 618,
  "level": 0
 },
 "parking-two-wheeler": {
  "x": 435,
  "y": 588,
  "level": 0
 },
 "parking-car": {
  "x": 635,
  "y": 588,
  "level": 0
 },
 "p18": {
  "x": 535,
  "y": 363,
  "level": 0
 },
 "p19": {
  "x": 360,
  "y": 363,
  "level": 0
 },
 "p20": {
  "x": 710,
  "y": 363,
  "level": 0
 },
 "p21": {
  "x": 450,
  "y": 273,
  "level": 0
 },
 "p22": {
  "x": 620,
  "y": 273,
  "level": 0
 },
 "p23": {
  "x": 535,
  "y": 123,
  "level": 1
 },
 "p24": {
  "x": 535,
  "y": 78,
  "level": 1
 },
 "p25": {
  "x": 475,
  "y": 78,
  "level": 1
 },
 "p26": {
  "x": 595,
  "y": 78,
  "level": 1
 },
 "p27": {
  "x": 850,
  "y": 475.5,
  "level": 0
 },
 "p28": {
  "x": 850,
  "y": 408,
  "level": 1
 },
 "p29": {
  "x": 285,
  "y": 258,
  "level": 0
 },
 "p30": {
  "x": 265,
  "y": 183,
  "level": 0
 },
 "p31": {
  "x": 785,
  "y": 258,
  "level": 0
 },
 "p32": {
  "x": 805,
  "y": 183,
  "level": 0
 },
 "p33": {
  "x": 155,
  "y": 70.5,
  "level": 0
 },
 "p34": {
  "x": 925,
  "y": 70.5,
  "level": 0
 },
 "p35": {
  "x": 225,
  "y": 483,
  "level": 0
 }
};
const campusStairEdges = [
 [
  "stairs-a",
  "p23"
 ],
 [
  "p27",
  "p28"
 ]
];
const campusIndoorEdges = [
 [
  "block-a",
  "stairs-a"
 ],
 [
  "block-a",
  "p21"
 ],
 [
  "block-a",
  "p22"
 ],
 [
  "p21",
  "a105"
 ],
 [
  "stairs-a",
  "p23"
 ],
 [
  "science-block",
  "science-ground"
 ],
 [
  "science-block",
  "p27"
 ],
 [
  "p27",
  "p28"
 ]
];
const campusShapes = [
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 219,
    "y": 69
   },
   {
    "x": 311,
    "y": 69
   },
   {
    "x": 311,
    "y": 147
   },
   {
    "x": 219,
    "y": 147
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 759,
    "y": 69
   },
   {
    "x": 851,
    "y": 69
   },
   {
    "x": 851,
    "y": 147
   },
   {
    "x": 759,
    "y": 147
   }
  ]
 },
 {
  "kind": "building",
  "height": 16,
  "points": [
   {
    "x": 361,
    "y": 234
   },
   {
    "x": 709,
    "y": 234
   },
   {
    "x": 709,
    "y": 312
   },
   {
    "x": 361,
    "y": 312
   }
  ]
 },
 {
  "kind": "room",
  "height": 18,
  "points": [
   {
    "x": 379,
    "y": 241.5
   },
   {
    "x": 409,
    "y": 241.5
   },
   {
    "x": 409,
    "y": 261
   },
   {
    "x": 379,
    "y": 261
   }
  ]
 },
 {
  "kind": "deck",
  "height": 8,
  "points": [
   {
    "x": 435,
    "y": 51
   },
   {
    "x": 635,
    "y": 51
   },
   {
    "x": 635,
    "y": 165
   },
   {
    "x": 435,
    "y": 165
   }
  ]
 },
 {
  "kind": "room",
  "height": 18,
  "points": [
   {
    "x": 453,
    "y": 141
   },
   {
    "x": 493,
    "y": 141
   },
   {
    "x": 493,
    "y": 159
   },
   {
    "x": 453,
    "y": 159
   }
  ]
 },
 {
  "kind": "room",
  "height": 18,
  "points": [
   {
    "x": 577,
    "y": 141
   },
   {
    "x": 617,
    "y": 141
   },
   {
    "x": 617,
    "y": 159
   },
   {
    "x": 577,
    "y": 159
   }
  ]
 },
 {
  "kind": "building",
  "height": 16,
  "points": [
   {
    "x": 705,
    "y": 447
   },
   {
    "x": 880,
    "y": 447
   },
   {
    "x": 880,
    "y": 504
   },
   {
    "x": 705,
    "y": 504
   }
  ]
 },
 {
  "kind": "deck",
  "height": 8,
  "points": [
   {
    "x": 763,
    "y": 375
   },
   {
    "x": 875,
    "y": 375
   },
   {
    "x": 875,
    "y": 435
   },
   {
    "x": 763,
    "y": 435
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 0,
    "y": 0
   },
   {
    "x": 70,
    "y": 0
   },
   {
    "x": 70,
    "y": 45
   },
   {
    "x": 0,
    "y": 45
   }
  ]
 },
 {
  "kind": "building",
  "height": 34,
  "points": [
   {
    "x": 1015,
    "y": 0
   },
   {
    "x": 1085,
    "y": 0
   },
   {
    "x": 1085,
    "y": 45
   },
   {
    "x": 1015,
    "y": 45
   }
  ]
 }
];
const campusTrees = [
 {
  "x": 340,
  "y": 81,
  "size": 9
 },
 {
  "x": 371,
  "y": 96,
  "size": 7
 },
 {
  "x": 695,
  "y": 81,
  "size": 8
 },
 {
  "x": 730,
  "y": 102,
  "size": 10
 },
 {
  "x": 307,
  "y": 405,
  "size": 9
 },
 {
  "x": 340,
  "y": 426,
  "size": 7
 },
 {
  "x": 905,
  "y": 408,
  "size": 10
 },
 {
  "x": 910,
  "y": 480,
  "size": 7
 },
 {
  "x": 435,
  "y": 432,
  "size": 8
 },
 {
  "x": 640,
  "y": 432,
  "size": 9
 },
 {
  "x": 231,
  "y": 228,
  "size": 8
 },
 {
  "x": 843,
  "y": 231,
  "size": 9
 }
];
