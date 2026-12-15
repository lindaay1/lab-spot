"use strict";
// LAB SPOT data: three named laboratory levels, ten differences each.
// Every difference is drawn by scene.js from the same coordinates used
// here for tap detection, so a visible change is always tappable.
const LEVELS=[
 {name:'Level 1 · Morning Potion Shelf',wall:['#bfe8dd','#8fd0c2'],floor:'#7a5a43',floor2:'#64482f',shelf:'#8a6d4b',table:'#9c7a52',board:'#24584a',accent:'#ff8a3d'},
 {name:'Level 2 · Bubble Experiment',wall:['#d9d2f7','#b3a6e8'],floor:'#6b5578',floor2:'#554262',shelf:'#6e5a8a',table:'#7d6896',board:'#3a2d63',accent:'#ff5c8a'},
 {name:'Level 3 · Midnight Inventory',wall:['#2c4a73','#1d3557'],floor:'#4a3a2e',floor2:'#3a2d22',shelf:'#5d4a35',table:'#6b563e',board:'#173a33',accent:'#ffd93d'}
];
const DIFFS=[
 {x:84,y:95,r:34,label:'the purple potion turned green'},
 {x:320,y:92,r:36,label:'the star on the chalkboard vanished'},
 {x:540,y:88,r:38,label:'the moon left the window'},
 {x:438,y:72,r:32,label:'the wall clock hands moved'},
 {x:205,y:44,r:32,label:'the hanging lamp changed colour'},
 {x:110,y:242,r:38,label:'the microscope changed colour'},
 {x:268,y:262,r:38,label:'the flask liquid changed colour'},
 {x:195,y:271,r:34,label:'the middle test tube vanished'},
 {x:449,y:297,r:34,label:'the robot chest light changed colour'},
 {x:550,y:314,r:34,label:'the cat collar bell vanished'}
];
