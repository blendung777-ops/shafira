// =============================
// ELEMENT
// =============================

const pages = document.querySelectorAll(".page");

const openBtn = document.getElementById("openBtn");
const envelope = document.querySelector(".envelope");
const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finishBtn");

const music = document.getElementById("music");
const typing = document.getElementById("typing");

// =============================
// PINDAH HALAMAN
// =============================

function showPage(index){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

}

// =============================
// MUSIK
// =============================

openBtn.addEventListener("click",()=>{

    showPage(1);

    music.play().catch(()=>{});

});

// =============================
// BUKA AMPLOP
// =============================

envelope.addEventListener("click",()=>{

    showPage(2);

    typeLetter();

});

// =============================
// EFEK MENGETIK
// =============================

const text = `Happy Birthday My Beautiful Princess ❤️

Thank you for always making me smile.

I'm always proud of you.

May all your dreams come true.

Stay healthy.

Stay happy.

I Love You Forever ❤️`;

let index = 0;

function typeLetter(){

    typing.innerHTML="";
    index=0;

    let interval = setInterval(()=>{

        typing.innerHTML += text.charAt(index);

        index++;

        if(index>=text.length){

            clearInterval(interval);

        }

    },40);

}

// =============================
// KE HALAMAN KUE
// =============================

nextBtn.addEventListener("click",()=>{

    showPage(3);

});

// =============================
// GESER KUE
// =============================

const cake = document.querySelector(".cake");

let startX = 0;

cake.addEventListener("touchstart",(e)=>{

    startX = e.touches[0].clientX;

});

cake.addEventListener("touchend",(e)=>{

    let endX = e.changedTouches[0].clientX;

    if(Math.abs(endX-startX)>80){

        showPage(4);

    }

});

// =============================
// SLIDER FOTO
// =============================

const slides = document.querySelectorAll(".slide");

let current = 0;

setInterval(()=>{

    slides[current].classList.remove("active");

    current++;

    if(current>=slides.length){

        current=0;

    }

    slides[current].classList.add("active");

},3000);

// =============================
// HALAMAN TERAKHIR
// =============================

finishBtn.addEventListener("click",()=>{

    showPage(5);

});

// =============================
// HUJAN HATI
// =============================

const hearts = document.getElementById("hearts");

function createHeart(){

    let heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(20+Math.random()*25)+"px";

    heart.style.animationDuration=(3+Math.random()*4)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}

setInterval(createHeart,250);