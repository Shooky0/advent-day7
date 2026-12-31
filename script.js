  const firebaseConfig = {

    apiKey: "AIzaSyCzyD0yqZuJ2MrPnA85cJgAOp6fcxrBols",

    authDomain: "advent-day7.firebaseapp.com",

    projectId: "advent-day7",

    storageBucket: "advent-day7.firebasestorage.app",

    messagingSenderId: "608454872741",

    appId: "1:608454872741:web:2b68efee535c324f60074c"

  };

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");
 
 
const tree = document.getElementById("tree");
const treeStage = document.getElementById("treeStage");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("add");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");
 
 
let tapX = 0;
let tapY = 0;
let placing = false;
 
 
function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "placed-gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function (event) {
        event.stopPropagation();
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    treeStage.appendChild(image);
}
 

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});
 
 
hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
}
 
 
tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});
 
 
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
    
    nameInput.value = "";
    messageInput.value = "";
    writeBox.close();
});
 
 
formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});