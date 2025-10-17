// ✅ All element selections
let firstmsg = document.getElementById("initialMessage");
let secondmsg = document.getElementById("secondMessage");
let celebrateBtn = document.getElementById("celebrateBtn");
let questionImg = document.querySelector(".question img");
let letters = document.querySelectorAll(".heading h1");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let photo = document.querySelector(".container"); // ✅ FIXED (.container without getElementsByClassName)
let slides = document.querySelectorAll(".slide .item"); // ✅ Declare early
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");

// ✅ Hide everything initially
document.addEventListener("DOMContentLoaded", () => {
    letters.forEach(letter => letter.style.display = "none");
    slides.forEach(item => item.style.display = "none");


    let cont = document.getElementById("messageContainer")
    cont.style.display = "none"

    photo.hidden = true;
    prev.hidden = true;
    next.hidden = true;

    firstmsg.style.display = "block";
    secondmsg.style.display = "none";
    celebrateBtn.style.display = "none";
    btn1.hidden = true;
    btn2.hidden = true;
    btn3.hidden = true;


    document.querySelector(".middle img").classList.add("hidden");
    document.querySelector(".candles").classList.add("hidden");
    document.querySelector(".wish").classList.add("hidden");
    document.querySelector(".question").classList.add("hidden");

    document.querySelector(".flame1").classList.add("hidden");
    document.querySelector(".flame2").classList.add("hidden");
    document.querySelector(".flame3").classList.add("hidden");


    document.querySelector('footer').style.display = 'none';

});




const enterBtn = document.getElementById("Enter");
const codeInput = document.getElementById("codeInput");
const codeCheck = document.querySelector(".codeCheck");
const codeContainer = document.querySelector(".codeContainer");

enterBtn.addEventListener("click", () => {
    const enteredCode = codeInput.value.trim();

    if (enteredCode === "0701") {
        // Hide all related elements
        codeCheck.style.display = "none";
        codeInput.style.display = "none";
        enterBtn.style.display = "none";
        codeContainer.style.display = "none";



        let cont = document.getElementById("messageContainer")
        cont.style.display = "block"


        firstmsg.style.display = "block";


    } else {
        // Show message
        codeCheck.textContent = "❌ Wrong! Try again";
    }
});


// ✅ First message click
firstmsg.addEventListener("click", () => {
    firstmsg.style.display = "none";
    celebrateBtn.style.display = "block";
    secondmsg.style.display = "block";
});

// ✅ Celebrate button click
celebrateBtn.addEventListener("click", () => {
    firstmsg.style.display = "none";
    celebrateBtn.style.display = "none";
    secondmsg.style.display = "none";
    letters.forEach(letter => (letter.style.display = "block"));
    btn1.hidden = false;
    btn2.hidden = false;
    btn3.hidden = true;

    slides.forEach(item => (item.style.display = "none"));
    prev.hidden = true;
    next.hidden = true;

    let cont = document.getElementById("messageContainer")
    cont.style.display = "none"

    document.querySelector(".middle img").classList.remove("hidden");
    document.querySelector(".candles").classList.remove("hidden");
    document.querySelector(".wish").classList.remove("hidden");
    document.querySelector(".question").classList.remove("hidden");


    document.querySelector(".flame1").classList.remove("hidden");
    document.querySelector(".flame2").classList.remove("hidden");
    document.querySelector(".flame3").classList.remove("hidden");


    // Balloons 🎈
    setInterval(() => {
        let b = document.createElement("div");
        b.className = "balloon";
        b.style.left = Math.random() * 90 + "vw";
        b.innerHTML = "🎈";
        document.body.appendChild(b);
        setTimeout(() => b.remove(), 6000);
    }, 800);
});

// ✅ Random color animation
function getRandomColor() {
    return `rgb(${Math.floor(Math.random() * 256)},${Math.floor(
        Math.random() * 256
    )},${Math.floor(Math.random() * 256)})`;
}
setInterval(() => {
    letters.forEach(e => (e.style.color = getRandomColor()));
}, 1000);

// ✅ Button 1 (Yes) click
let btnClickcount = 0;
btn1.addEventListener("click", () => {
    btn3 = document.getElementById("btn3");
    btn3.hidden = false;

    btn1.style.position = "static";
    const gifElement1 = document.createElement("img");
    gifElement1.src = "kiss-bubu-dudu.gif";
    gifElement1.width = 250;
    gifElement1.height = 250;
    btn1.innerText = "Yay I knew it !! I Love You Too😘❤️";

    let hack = document.querySelector(".question h2");
    hack.style.display = "none";
    let para = document.querySelector(".question .msg");
    para.style.display = "none";
    let secondGif = document.querySelector(".question img");
    secondGif.replaceWith(document.body.appendChild(gifElement1));


    questionImg.hidden = false;
    btn1.hidden = false;
    btn2.hidden = true;


});

// ✅ Button 2 (No) click
btn2.addEventListener("click", () => {
    btnClickcount++;
    const photobtn = document.getElementById("btn3");
    photobtn.hidden = true;

    const para = document.querySelector(".question .msg");
    const secondGif = document.querySelector(".question img");

    if (btnClickcount === 1) {
        const gifElement2 = document.createElement("img");
        gifElement2.src = "milk-and-mocha-bears-love.gif";
        gifElement2.width = 250;
        gifElement2.height = 250;
        secondGif.parentNode.replaceChild(gifElement2, secondGif);
        para.style.boxShadow = "5px 5px 2px 1px rgb(89, 7, 49)";
        para.style.backgroundColor = "rgb(76, 115, 178)";
        para.innerText = "!!!! Please...don't do this to me 😢";
    } else if (btnClickcount === 2) {
        const gifElement3 = document.createElement("img");
        gifElement3.src = "cry.gif";
        gifElement3.width = 250;
        gifElement3.height = 250;
        secondGif.parentNode.replaceChild(gifElement3, secondGif);
        para.style.boxShadow = "5px 5px 2px 1px rgb(89, 7, 49)";
        para.style.backgroundColor = "rgb(76, 115, 178)";
        para.innerText = "!! Still No...!!! 🥺😭";

        btn1.style.position = "relative";
        btn1.style.left = "-50px";

        btn2.style.position = "absolute";
        btn2.addEventListener("mouseover", () => {
            const x = Math.random() * 300 + "px";
            const y = Math.random() * 170 + "px";
            btn2.style.left = x;
            btn2.style.top = y;
        });
        btn2.addEventListener("touchstart", () => {
            const x = Math.random() * 300 + "px";
            const y = Math.random() * 170 + "px";
            btn2.style.left = x;
            btn2.style.top = y;
        });
    }
});

// ✅ Show photo gallery (btn3)
btn3.addEventListener("click", () => {
    photo.hidden = false; // ✅ Show the container
    slides.forEach(item => (item.style.display = "none")); // Hide all first
    showSlide(slideIndex); // Show first slide
    prev.hidden = false;
    next.hidden = false;

    document.querySelector('footer').style.display = 'block';

});

// ✅ Slide control
let slideIndex = 0;
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.style.display = i === index ? "block" : "none";
    });
}
showSlide(slideIndex);

prev.addEventListener("click", () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
});

next.addEventListener("click", () => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
});

