const keys = document.querySelectorAll(".white,.black");
let startTime = 0;
let recording=false;
let melody=[];
let playing=false;
let paused=false;
let playIndex=0;
let timer;
const notes={
A:"sounds/Piano.mf.C3.wav",
B:"sounds/Piano.mf.D3.wav",
C:"sounds/Piano.mf.E3.wav",
D:"sounds/Piano.mf.F3.wav",
E:"sounds/Piano.mf.G3.wav",
F:"sounds/Piano.mf.A3.wav",
G:"sounds/Piano.mf.B3.wav",
H:"sounds/Piano.mf.C4.wav",
I:"sounds/Piano.mf.D4.wav",
J:"sounds/Piano.mf.E4.wav",
K:"sounds/Piano.mf.F4.wav",
L:"sounds/Piano.mf.G4.wav",
M:"sounds/Piano.mf.A4.wav",
N:"sounds/Piano.mf.B4.wav",
O:"sounds/Piano.mf.C5.wav",
P:"sounds/Piano.mf.D5.wav",
Q:"sounds/Piano.mf.Db3.wav",
R:"sounds/Piano.mf.Eb3.wav",
S:"sounds/Piano.mf.Gb3.wav",
T:"sounds/Piano.mf.Ab3.wav",
U:"sounds/Piano.mf.Bb3.wav",
V:"sounds/Piano.mf.Db4.wav",
W:"sounds/Piano.mf.Eb4.wav",
X:"sounds/Piano.mf.Gb4.wav",
Y:"sounds/Piano.mf.Ab4.wav",
Z:"sounds/Piano.mf.Bb4.wav"
};
function playSound(letter){
if(!notes[letter]) return;
let audio=new Audio(notes[letter]);
audio.play();
if (recording && !playing) {

    melody.push({

        note: letter,

        delay: Date.now() - startTime

    });

    display();

}
let key=document.querySelector(`[data-key="${letter}"]`);
if(key){
key.classList.add("active");
setTimeout(()=>{
key.classList.remove("active");
},150);
}
}
keys.forEach(key=>{
key.onclick=()=>{
playSound(key.dataset.key);
};
});
document.addEventListener("keydown",e=>{
playSound(e.key.toUpperCase());
});
const recordBtn=document.getElementById("recordBtn");
const playBtn=document.getElementById("playBtn");
const saveBtn=document.getElementById("saveBtn");
const clearBtn=document.getElementById("clearBtn");
recordBtn.onclick=()=>{
recording=!recording;
if(recording){
melody=[];
startTime=Date.now();
recordBtn.innerHTML="⏹ Stop";
recordBtn.classList.add("recording");
}
else{
recordBtn.innerHTML="⏺ Record";
recordBtn.classList.remove("recording");
}
};
function startPlaying() {
    if (melody.length === 0) return;
    playing = true;
    playBtn.innerHTML = "⏸ Pause";
    function playNext(index) {
        if (!playing) return;
        if (index >= melody.length) {
            playing = false;
            paused = false;
            playIndex = 0;
            playBtn.innerHTML = "▶ Play";
            return;
        }
        playIndex = index;
        playSound(melody[index].note);
        let delay = 300;

if (index < melody.length - 1) {

    delay = Math.max(
        150,
        melody[index + 1].delay - melody[index].delay
    );

}timer = setTimeout(() => {
            playNext(index + 1);
        }, delay);
    }
    playNext(playIndex);
}
playBtn.onclick = () => {
    if (melody.length === 0) {
        alert("No melody available.");
        return;
    }
    if (!playing && !paused) {
        playIndex = 0;
        startPlaying();
    }
    else if (playing) {
        playing = false;
        paused = true;
        clearTimeout(timer);
        playBtn.innerHTML = "▶ Resume";
    }
    else {
        paused = false;
        startPlaying();
    }
};
saveBtn.onclick = async () => {
    let title = prompt("Enter composition name:");
    if (!title || melody.length === 0) return;
    const token = localStorage.getItem("token");
    if (!token) {
    alert("Please login first.");
    location.href = "login.html";
    return;
}
    try {
        const response = await fetch("http://localhost:5000/api/songs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                title: title,
                notes: melody
            })
        });
        const data = await response.json();
        if (response.ok) {

    alert("🎵 Composition Saved Successfully");

    melody = [];

    playIndex = 0;

    display();

} else {
            alert(data.error || data.message);
        }
    } catch (err) {
        console.error(err);
        alert("Server Error");
    }
};
clearBtn.onclick = () => {

    clearTimeout(timer);

    melody = [];

    playIndex = 0;

    playing = false;

    paused = false;

    recording = false;

    recordBtn.innerHTML = "⏺ Record";

    recordBtn.classList.remove("recording");

    display();

};
function display(){
let box=document.getElementById("melody");
box.innerHTML = melody.length
?
melody.map(n=>n.note).join(" - ")
:
"No notes recorded";
}
display();
// Auto Play Saved Song
const autoPlay = localStorage.getItem("autoPlay");
if (autoPlay === "true") {
    const savedMelody = JSON.parse(
        localStorage.getItem("playMelody")
    );
    if (savedMelody) {
        melody = savedMelody;
        display();
        setTimeout(() => {
            playIndex = 0;
            startPlaying();
        }, 500);
    }
    localStorage.removeItem("autoPlay");
    localStorage.removeItem("playMelody");
}