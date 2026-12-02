// DOM ელემენტები
const toggleBtn = document.getElementById("toggleBtn");
const btnText = toggleBtn.querySelector(".mh");
const isarImg = toggleBtn.querySelector(".isar");
const dmdPanel = document.getElementById("detailsPanel");
const quoteBox = document.querySelector(".p");
const clockBox = document.querySelector(".saati");
const bg = document.querySelector(".bg");

const greetingIcon = document.querySelector(".greeting-icon");
const greetingText = document.querySelector(".greeting-text");
const clockDisplay = document.querySelector(".dro");

const c44 = document.querySelector(".c4");
const c66 = document.querySelector(".c6");
const c88 = document.querySelector(".c8");

let isExpanded = false;

toggleBtn.addEventListener("click", () => {
    isExpanded = !isExpanded;

    if (isExpanded) {
        btnText.textContent = "LESS";
        isarImg.classList.add("rotated");
        dmdPanel.classList.add("active");
        quoteBox.classList.add("hidden");
        clockBox.classList.add("shifted");
    } else {
        btnText.textContent = "MORE";
        isarImg.classList.remove("rotated");
        dmdPanel.classList.remove("active");
        quoteBox.classList.remove("hidden");
        clockBox.classList.remove("shifted");
    }
});

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    let weekDay = now.getDay();
    if (weekDay === 0) weekDay = 7;

    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = Math.floor((now - startOfYear) / (1000 * 60 * 60 * 24)) + 1;

    const weekNumber = Math.ceil(dayOfYear / 7);

    c44.textContent = dayOfYear;
    c66.textContent = weekDay;
    c88.textContent = weekNumber;

    const formattedHours = hours < 10 ? "0" + hours : hours;
    const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
    const formattedSeconds = seconds < 10 ? "0" + seconds : seconds;

    clockDisplay.innerHTML = `${formattedHours}:${formattedMinutes}:${formattedSeconds} <span>BST</span>`;

    const isDayTime = hours >= 6 && hours < 20;

    if (isDayTime) {
        bg.style.backgroundImage = 'url("images/bg1.jpg")';
        dmdPanel.classList.remove("night-theme");
        greetingIcon.src = "images/sun.png";
        greetingText.textContent = "GOOD EVENING, IT’S CURRENTLY";
    } else {
        bg.style.backgroundImage = 'url("images/bg.png")';
        dmdPanel.classList.add("night-theme");
        greetingIcon.src = "images/moon.png";
        greetingText.textContent = "GOOD MORNING, IT’S CURRENTLY";
    }
}

setInterval(updateClock, 1000);
updateClock();

const citatebi = [
    "“The science of operations, as derived from mathematics more especially, is a science of itself, and has its own abstract truth and value.” <br><br> <b>Ada Lovelace</b>",
    "“Programming is the art of telling another human what one wants the computer to do.” <br><br> <b>Donald Knuth</b>",
    "“Mathematics is the language in which God has written the universe.” <br><br> <b>Galileo Galilei</b>",
    "“A computer is a logical machine; it only makes sense if you teach it how to reason.” <br><br> <b>Alan Perlis</b>",
    "“Machines take me by surprise with great frequency.” <br><br> <b>Alan Turing</b>",
    "“Pure mathematics is, in its way, the poetry of logical ideas.” <br><br> <b>Albert Einstein</b>",
    "“To understand recursion, one must first understand recursion.” <br><br> <b>Anonymous</b>",
    "“The computer was born to solve problems that did not exist before.” <br><br> <b>Bill Gates</b>",
    "“Good code is its own best documentation.” <br><br> <b>Steve McConnell</b>",
    "“Any sufficiently advanced technology is indistinguishable from magic.” <br><br> <b>Arthur C. Clarke</b>"
];

document.querySelector(".d").addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * citatebi.length);
    document.querySelector(".ctt").innerHTML = citatebi[randomIndex];
});

const isDayTime = false;