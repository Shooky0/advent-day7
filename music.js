const tracks = [
  {
    title: "Not feeling festive enough?",
    subtitle: "Press play!",
    src: "musicyay.mp3"
  }
];

const musicAudio = document.querySelector("#musicAudio");
const musicTitle = document.querySelector("#musicTitle");
const musicSubtitle = document.querySelector("#musicSubtitle");
const musicSeek = document.querySelector("#musicSeek");
const playToggle = document.querySelector("#playToggle");

let currentIndex = 0;

function loadTrack(index, autoPlay = false) {
  currentIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentIndex];
  musicAudio.src = track.src;
  musicTitle.textContent = track.title;
  musicSubtitle.textContent = autoPlay ? track.subtitle : "Press play!";
  musicSeek.value = 0;

  if (autoPlay) {
    musicAudio.play().catch(() => {});
    playToggle.textContent = "❚❚";
    playToggle.setAttribute("aria-label", "Pause");
  } else {
    playToggle.textContent = "▶";
    playToggle.setAttribute("aria-label", "Play");
  }
}

if (musicAudio && playToggle && musicSeek) {
  loadTrack(0, false);

  playToggle.addEventListener("click", () => {
    if (musicAudio.paused) {
      musicAudio.play().catch(() => {});
      musicSubtitle.textContent = tracks[currentIndex].subtitle === "Press play!"
        ? "Playing..."
        : tracks[currentIndex].subtitle;
      playToggle.textContent = "❚❚";
      playToggle.setAttribute("aria-label", "Pause");
    } else {
      musicAudio.pause();
      musicSubtitle.textContent = "Paused";
      playToggle.textContent = "▶";
      playToggle.setAttribute("aria-label", "Play");
    }
  });

  musicAudio.addEventListener("loadedmetadata", () => {
    musicSeek.max = Math.floor(musicAudio.duration || 100);
  });

  musicAudio.addEventListener("timeupdate", () => {
    musicSeek.value = Math.floor(musicAudio.currentTime);
  });

  musicSeek.addEventListener("input", () => {
    musicAudio.currentTime = Number(musicSeek.value);
  });

  musicAudio.addEventListener("ended", () => {
    loadTrack(currentIndex + 1, true);
  });
}
const cards = document.querySelectorAll('.music-card, .tree-stage');

document.addEventListener('mousemove', (e) => {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  cards.forEach((card) => {
        const speed = card.getAttribute('data-speed') || -0.01;
    
    const deltaX = (e.clientX - centerX) * speed;
    const deltaY = (e.clientY - centerY) * speed;

    card.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  });
})