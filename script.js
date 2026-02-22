function startExperience() {

    document.querySelector("button").style.display = "none";

    document.getElementById("slider").style.display = "block";
    showSlides();

    setTimeout(function () {
        document.getElementById("proposal").style.display = "block";
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });
    }, 9000);
}

let slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
  slides.forEach(slide => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");
}

function showSlides() {
  showSlide(current);
  current = (current + 1) % slides.length;
  setTimeout(showSlides, 3000);
}

function sayYes() {
    document.body.innerHTML = `
        <div style="
            height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            flex-direction:column;
            background:radial-gradient(circle,#14001f,#000);
            color:white;
            text-align:center;
            animation: fadeUp 2s ease;
        ">
            <h1 style="
                font-size:65px;
                background: linear-gradient(45deg,#ff4b91,#ff99cc);
                -webkit-background-clip:text;
                -webkit-text-fill-color:transparent;
            ">
                I Love You Shreya ❤️
            </h1>
            <p style="margin-top:25px; font-size:20px; opacity:0.8;">
                From this moment… it's always you.
            </p>
        </div>
    `;
}

function moveNo() {
    const button = document.querySelector(".no");

    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    button.style.position = "absolute";
    button.style.left = x + "px";
    button.style.top = y + "px";
}   