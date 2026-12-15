"use strict";
// LAB SPOT field notes: a rotating notebook of laboratory curiosities
// shown under the pictures, one note per difference the player finds.
// Written for this entry so the lab feels lived-in between taps.
const LAB_NOTES=[
 "Notebook: the robot assistant waters the floor plant every morning.",
 "Notebook: the lab cat's goggles are purely for style. Mostly.",
 "Notebook: green flask liquid means the experiment is happy.",
 "Notebook: the chalkboard star is drawn fresh after every level.",
 "Notebook: potion bottles are sorted by colour, never by danger.",
 "Notebook: the wall clock runs five minutes fast on purpose.",
 "Notebook: test tubes hum quietly when nobody is listening.",
 "Notebook: the microscope once spotted a difference by itself.",
 "Notebook: moonlight through the window charges the crystals.",
 "Notebook: the hanging lamp changes colour with the weather.",
 "Notebook: the skull model is named Professor. He never blinks.",
 "Notebook: bubble experiments always end with confetti. Always."
];
let noteIndex=0;
function nextLabNote(){
  const note=LAB_NOTES[noteIndex%LAB_NOTES.length];
  noteIndex++;
  return note;
}
function renderLabNote(){
  const el=document.getElementById('labNote');
  if(el)el.textContent='📓 '+nextLabNote();
}
function resetLabNotes(){
  noteIndex=0;
  const el=document.getElementById('labNote');
  if(el)el.textContent='📓 '+LAB_NOTES[0];
  noteIndex=1;
}
