var dialogues = [
  "IT'S ME, PAPYRUS.",
  "I HAVE PREPARED MANY PUZZLES!",
  "NYEH HEH HEH HEH HEH!"
];

var currentLine = 0;
var charArray = [];
var timer;

function startDialogue() {
  if (currentLine >= dialogues.length) {
    console.log("Dialogue complete!");
    return;
  }

  document.getElementById("text").innerHTML = "";
  charArray = dialogues[currentLine].split("");
  
  frameLooper();
}

function frameLooper() {
  if (charArray.length > 0) {
    document.getElementById("text").innerHTML += charArray.shift();
    
    timer = setTimeout(frameLooper, 60); 
  }
}

function advanceDialogue() {
  if (charArray.length === 0) {
    currentLine++;
    startDialogue();
  }
}

window.addEventListener("click", advanceDialogue);

window.addEventListener("keydown", function(event) {
  if (event.key === "z" || event.key === "Z" || event.key === "Enter") {
    advanceDialogue();
  }
});

startDialogue();