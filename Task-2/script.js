const songs = [
  { title:"Tum Hi Ho", artist:"Arijit Singh", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title:"Channa Mereya", artist:"Arijit Singh", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title:"Tera Ban Jaunga", artist:"Akhil Sachdeva", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let index = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const playBtn = document.getElementById("playBtn");
const cover = document.getElementById("cover");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const playlist = document.getElementById("playlist");

audio.volume = 0.7;

/* LOAD SONG */
function loadSong(i){
    audio.src = songs[i].src;
    title.innerText = songs[i].title;
    artist.innerText = songs[i].artist;
    highlight();
}

/* PLAY / PAUSE */
function togglePlay(){
    if(audio.paused){
        audio.play();
        playBtn.innerText="⏸";
        cover.classList.add("rotate");
    }else{
        audio.pause();
        playBtn.innerText="▶";
        cover.classList.remove("rotate");
    }
}

function nextSong(){
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
}

function prevSong(){
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
}

/* PROGRESS */
audio.addEventListener("timeupdate",()=>{
    if(!audio.duration) return;
    progress.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    current.innerText = format(audio.currentTime);
    duration.innerText = format(audio.duration);
});

audio.addEventListener("ended", nextSong);

function setProgress(e){
    const width = e.currentTarget.clientWidth;
    audio.currentTime = (e.offsetX / width) * audio.duration;
}

function setVolume(v){ audio.volume = v; }

/* FORMAT TIME */
function format(t){
    const m = Math.floor(t/60);
    const s = Math.floor(t%60).toString().padStart(2,"0");
    return `${m}:${s}`;
}

/* PLAYLIST */
songs.forEach((song,i)=>{
    const li=document.createElement("li");
    li.innerText=song.title;
    li.onclick=()=>{
        index=i;
        loadSong(i);
        audio.play();
        playBtn.innerText="⏸";
        cover.classList.add("rotate");
    };
    playlist.appendChild(li);
});

function highlight(){
    document.querySelectorAll(".playlist li").forEach((li,i)=>{
        li.classList.toggle("active", i===index);
    });
}

/* KEYBOARD CONTROLS */
document.addEventListener("keydown",e=>{
    if(e.code==="Space"){e.preventDefault();togglePlay();}
    if(e.code==="ArrowRight") nextSong();
    if(e.code==="ArrowLeft") prevSong();
});

loadSong(index);
