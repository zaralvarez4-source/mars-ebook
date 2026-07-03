// ==========================================
// LOADER
// ==========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1800);

});

// ==========================================
// PROGRESS BAR
// ==========================================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const progress =
    (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width =
    progress + "%";

});

// ==========================================
// QUIZ
// ==========================================

function checkAnswer(correct){

    const result =
    document.getElementById("quizResult");

    if(correct){

        result.innerHTML =
        "✅ Benar! Warna merah Mars berasal dari oksida besi (karat).";

        result.style.color = "#00ff99";

    }else{

        result.innerHTML =
        "❌ Jawaban kurang tepat. Coba baca kembali Bab 1.";

        result.style.color = "#ff5555";

    }

}

// ==========================================
// SCROLL ANIMATION
// ==========================================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(

".content,.toc-card,.fact-card,.stat-card,.quiz"

).forEach(item=>{

    observer.observe(item);

});

// ==========================================
// PLANET PARALLAX
// ==========================================

const planet =
document.querySelector(".planet");

document.addEventListener("mousemove",(e)=>{

    let x =
    (window.innerWidth - e.clientX) / 120;

    let y =
    (window.innerHeight - e.clientY) / 120;

    planet.style.transform =
    `translate(${x}px,${y}px)`;

});

// ==========================================
// METEOR RANDOM SPEED
// ==========================================

const meteor =
document.querySelector(".meteor");

setInterval(()=>{

    meteor.style.animationDuration =
    (5 + Math.random()*6)+"s";

},5000);