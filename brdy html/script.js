function getRandomColor() {
    let r1 = Math.floor(Math.random() * 256)
    let r2 = Math.floor(Math.random() * 256)
    let r3 = Math.floor(Math.random() * 256)
    return `rgb(${r1},${r2},${r3})`
}

document.addEventListener("DOMContentLoaded", () => {
    const letters = document.querySelectorAll(".heading h1")
    setInterval(() => {
        letters.forEach(e => {
            e.style.color = getRandomColor()
        });
    }, 1000);
    const photo = document.querySelectorAll('.photos img')
    photo.forEach(e => {
        e.hidden = true;
    });


    btn3.hidden=true;
    let hack = document.querySelector('.question h2')
        hack.style.display = 'none';
        let para = document.querySelector('.question .msg')
        para.style.display = 'none';
        secondGif.hidden=true;

let Celebratebtn=document.getElementById("celebrateBtn")

    setInterval(() => {
        let b = document.createElement("div");
        b.className = "balloon"
        b.style.left = Math.random() * 90 + "vw"
        b.innerHTML = "🎈";
        document.body.appendChild(b);
        setTimeout(() => { b.remove(); }, 6000)
    }, 800)


    let btn1 = document.getElementById("btn1")
    let btn2 = document.getElementById("btn2")
    // let photobtn=document.getElementById("btn3")
    let btnClickcount = 0;
    btn1.addEventListener("click", () => {
        const photo = document.querySelectorAll('.container .item')
        photo.forEach(e => {
            e.hidden = false;
        });

        btn1.style.position = 'static'
        const gifElement1 = document.createElement('img')
        gifElement1.src = 'kiss-bubu-dudu.gif'
        gifElement1.width = 250;
        gifElement1.height = 250;
        btn1.innerText = "Yay I knew it !! I Love You Too😘❤️"


        btn2.hidden = true
        let hack = document.querySelector('.question h2')
        hack.style.display = 'none';
        let para = document.querySelector('.question .msg')
        para.style.display = 'none';
        let secondGif = document.querySelector('.question img')
        secondGif.replaceWith(document.body.appendChild(gifElement1));
    });

    btn2.addEventListener("click", () => {
        btnClickcount++;
        if (btnClickcount === 1) {
            const gifElement2 = document.createElement('img')
            gifElement2.src = 'milk-and-mocha-bears-love.gif'
            gifElement2.width = 250;
            gifElement2.height = 250;
            const hack = document.querySelector('.question h2')
            const secondGif = document.querySelector('.question img')
            secondGif.parentNode.replaceChild(gifElement2, secondGif);
            const para = document.querySelector('.question .msg')
            para.style.boxShadow = "5px 5px 2px 1px rgb(89, 7, 49)";
            para.style.backgroundColor = "rgb(76, 115, 178)";
            para.innerText = "!!!! Please...don't do this to me 😢";

        }
        else if (btnClickcount === 2) {
            const gifElement3 = document.createElement('img')
            gifElement3.src = 'cry.gif'
            gifElement3.width = 250;
            gifElement3.height = 250;
            const hack = document.querySelector('.question h2')
            const secondGif = document.querySelector('.question img')
            secondGif.parentNode.replaceChild(gifElement3, secondGif);
            const para = document.querySelector('.question .msg')
            para.style.boxShadow = "5px 5px 2px 1px rgb(89, 7, 49)";
            para.style.backgroundColor = "rgb(76, 115, 178)";
            para.innerText = "!! Still No...!!! 🥺😭";

            btn1.style.position = 'relative'
            btn1.style.left = '-50px';

            btn2.style.position = 'absolute';
            btn2.addEventListener("mouseover", () => {
                const x = Math.random() * 300 + 'px';
                const y = Math.random() * 170 + 'px';
                btn2.style.left = x;
                btn2.style.top = y;
            })
            btn2.style.position = 'absolute';
            btn2.addEventListener("touchstart", () => {
                const x = Math.random() * 300 + 'px';
                const y = Math.random() * 170 + 'px';
                btn2.style.left = x;
                btn2.style.top = y;
            })
        }
    });



    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide .item');
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
        });
    }
    showSlide(slideIndex);
    prev.addEventListener('click', () => {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        showSlide(slideIndex);
    });
    next.addEventListener('click', () => {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    });


    createDecorations();
    const messageContainer = document.getElementById('messageContainer');
    const initialMessage = document.getElementById('initialMessage');
    const secondMessage = document.getElementById('secondMessage');
    const enterButton = document.getElementById('enterButton');
    const gifContainer = document.getElementById('gifContainer');

    messageContainer.addEventListener('click', () => {
        gsap.to(initialMessage, {
            opacity: 0,
            y: -30,
            scale: 0.8,
            duration: 0.8,
            ease: "back.out(1.7)",
            onComplete: () => {
                initialMessage.classList.add('hidden');
                secondMessage.classList.remove('hidden');
                gsap.fromTo(secondMessage,
                    { opacity: 0, y: 30, scale: 0.8 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.75)" }
                );
            }
        });

        createHearts();
        createSparkles();
    });


    // Create hearts effect
    function createHearts() {
        const emojis = ['❤️', '💖', '💕', '💓', '💗', '💘', '💝', '💞', '💌'];

        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
                heart.innerHTML = randomEmoji;
                heart.classList.add('heart');
                heart.style.fontSize = `${Math.random() * 30 + 15}px`;

                // Position around the container
                const containerRect = messageContainer.getBoundingClientRect();
                const startX = containerRect.x + Math.random() * containerRect.width;
                const startY = containerRect.y + containerRect.height;
                heart.style.left = `${startX}px`;
                heart.style.top = `${startY}px`;
                document.body.appendChild(heart);

                // Animate the heart
                gsap.to(heart, {
                    y: -200 - Math.random() * 150,
                    x: (Math.random() - 0.5) * 150,
                    opacity: 0,
                    rotation: Math.random() * 180 - 90,
                    duration: 3 + Math.random() * 3,
                    ease: "power1.out",
                    onComplete: () => {
                        heart.remove();
                    }
                });

                gsap.to(heart, {
                    scale: 0.5,
                    duration: 2.5,
                    ease: "power1.in"
                });
            }, i * 100);
        }
    }

    // Create sparkles
    function createSparkles() {
        const sparkleEmojis = ['✨', '⭐', '🌟', '💫', '🔸', '🔆'];

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                const randomEmoji = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
                sparkle.innerHTML = randomEmoji;
                sparkle.classList.add('heart'); // Reuse the heart class for animation
                sparkle.style.fontSize = `${Math.random() * 25 + 10}px`;

                // Position randomly on screen
                const startX = Math.random() * window.innerWidth;
                const startY = Math.random() * window.innerHeight;
                sparkle.style.left = `${startX}px`;
                sparkle.style.top = `${startY}px`;
                document.body.appendChild(sparkle);

                gsap.to(sparkle, {
                    y: (Math.random() - 0.5) * 200,
                    x: (Math.random() - 0.5) * 200,
                    opacity: 0,
                    rotation: Math.random() * 360,
                    scale: 2,
                    duration: 2 + Math.random() * 2,
                    ease: "power1.out",
                    onComplete: () => {
                        sparkle.remove();
                    }
                });
            }, i * 200);
        }
    }
})