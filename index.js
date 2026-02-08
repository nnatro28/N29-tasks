// "Character Counter"
const enterText = document.getElementById("enterText");
const textLength = document.getElementById("textLength");

enterText.addEventListener("input", e => {
    textLength.innerHTML = e.target.value.length;
    if (e.target.value.length > 50) {
        textLength.classList.add("redText");
    } else {
        textLength.classList.remove("redText");
    }
})


// "Simple To-Do"
const enterList = document.getElementById("enterList");
const submitBtn = document.getElementById("submitBtn");
const list = document.getElementById("list");

submitBtn.addEventListener("click", () => {
    const listItem = document.createElement("li");
    const listText = enterList.value;
    list.appendChild(listItem);
    listItem.textContent = listText;
})


// "Random Color Generator"
const bodyColor = document.getElementById("bodyColor");
bodyColor.addEventListener("click", () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    document.body.style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
})