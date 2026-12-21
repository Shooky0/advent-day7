  const firebaseConfig = {

    apiKey: "AIzaSyCzyD0yqZuJ2MrPnA85cJgAOp6fcxrBols",

    authDomain: "advent-day7.firebaseapp.com",

    projectId: "advent-day7",

    storageBucket: "advent-day7.firebasestorage.app",

    messagingSenderId: "608454872741",

    appId: "1:608454872741:web:2b68efee535c324f60074c"

  };

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const giftsRef = db.ref("gifts");

const addBtn = document.querySelector(".add");
const hint = document.querySelector("#hint");
const tree = document.querySelector("#tree");
const treeStage = document.querySelector(".tree-stage") || document.querySelector(".mainpart");

const writeBox = document.querySelector("#writeBox");
const form = document.querySelector("#form");
const nameInput = document.querySelector("#nameInput");
const messageInput = document.querySelector("#messageInput");
const formCancel = document.querySelector("#formCancel");

const readBox = document.querySelector("#readBox");
const readGift = document.querySelector("#readGift");
const readMessage = document.querySelector("#readMessage");
const readName = document.querySelector("#readName");
const closeButton = document.querySelector("#closeButton");

let pendingGift = null;

addBtn.addEventListener("click", () => {
  pendingGift = null;
  hint.hidden = true;
  writeBox.showModal();
});

formCancel.addEventListener("click", () => {
  writeBox.close();
  form.reset();
});


form.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedRadio = form.querySelector('input[name="gift"]:checked');
  pendingGift = {
    gift: selectedRadio ? selectedRadio.value : "gift1.png",
    name: nameInput.value.trim(),
    message: messageInput.value.trim()
  };

  writeBox.close();
  form.reset();
  hint.hidden = false;
});

tree.addEventListener("click", (event) => {
  if (!pendingGift) return;

  const rect = tree.getBoundingClientRect();
  const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
  const yPercent = ((event.clientY - rect.top) / rect.height) * 100;

  giftsRef.push({
    ...pendingGift,
    xPercent,
    yPercent
  });

  pendingGift = null;
  hint.hidden = true;
});

function renderGift(data) {
  const img = document.createElement("img");
  img.src = data.gift;
  img.alt = `Gift from ${data.name || "someone"}`;
  img.className = "placed-gift";
  img.style.left = `${data.xPercent}%`;
  img.style.top = `${data.yPercent}%`;

  img.addEventListener("click", (event) => {
    event.stopPropagation();
    readGift.src = data.gift;
    readGift.alt = img.alt;
    readMessage.textContent = data.message;
    readName.textContent = `From: ${data.name}`;
    readBox.showModal();
  });

  treeStage.appendChild(img);
}

closeButton.addEventListener("click", () => {
  readBox.close();
});

giftsRef.on("child_added", (snapshot) => {
  const data = snapshot.val();
  if (data) {
    renderGift(data);
  }
});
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