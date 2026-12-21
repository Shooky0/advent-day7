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

// 2. Grab elements from index.html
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

let pendingGift = null; // Stores gift data while waiting for a tree click

// 3. Open write pop-up
addBtn.addEventListener("click", () => {
  pendingGift = null;
  hint.hidden = true;
  writeBox.showModal();
});

formCancel.addEventListener("click", () => {
  writeBox.close();
  form.reset();
});

// 4. Save form details and wait for tree tap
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

// 5. Place gift on tree and push to Firebase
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

// 6. Render a gift element and open read pop-up on click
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

// 7. Load existing and new gifts from Firebase
giftsRef.on("child_added", (snapshot) => {
  const data = snapshot.val();
  if (data) {
    renderGift(data);
  }
});