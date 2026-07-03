/* ===========================
   SOCIAL ICON ANIMATIONS
=========================== */

const icons = document.querySelectorAll(".social-icons a");

icons.forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform = "scale(1.18)";

    });


    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "scale(1)";

    });


    icon.addEventListener("click", () => {

        icon.style.boxShadow = "0 0 30px #00d9ff";

        setTimeout(() => {

            icon.style.boxShadow = "";

        }, 300);

    });

});




/* ===========================
   ABOUT SECTION ANIMATION
=========================== */

const aboutCard = document.querySelector(".about-card");

window.addEventListener("scroll", () => {

    if (!aboutCard) return;

    const position = aboutCard.getBoundingClientRect().top;

    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {

        aboutCard.style.opacity = "1";

        aboutCard.style.transform = "translateY(0)";

    }

});





/* ===========================
   EXPERIENCE SECTION ANIMATION
=========================== */

const experienceCard = document.querySelector(".experience-card");

window.addEventListener("scroll", () => {

    if (!experienceCard) return;

    const position = experienceCard.getBoundingClientRect().top;

    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {

        experienceCard.style.opacity = "1";

        experienceCard.style.transform = "translateY(0)";

    }

});

/* ===========================
   EDUCATION CARD SELECTION
=========================== */

const educationCards = document.querySelectorAll(".education-card");

educationCards.forEach(card=>{

    card.addEventListener("click",()=>{

        document
        .querySelectorAll(".education-card")
        .forEach(c=>c.classList.remove("active"));

        document
        .querySelectorAll(".education-year")
        .forEach(y=>y.classList.remove("active"));

        card.classList.add("active");

        card.parentElement
            .querySelector(".education-year")
            .classList.add("active");

    });

});



/* ===========================
   EDUCATION HOVER
=========================== */

document.querySelectorAll(".education-item").forEach(item=>{

    const card=item.querySelector(".education-card");

    const year=item.querySelector(".education-year");

    item.addEventListener("mouseenter",()=>{

        card.classList.add("active");

        year.classList.add("active");

    });

    item.addEventListener("mouseleave",()=>{

        card.classList.remove("active");

        year.classList.remove("active");

    });

});



/* ===========================
   SCROLL REVEAL
=========================== */

const educationItems=document.querySelectorAll(".education-item");

function revealEducation(){

educationItems.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-80){

item.classList.add("show");

}

});

}

window.addEventListener("scroll",revealEducation);

revealEducation();

/* ===========================
      PROJECTS
=========================== */

const projectCards=document.querySelectorAll(".project-card");

projectCards.forEach(card=>{

    const btn=card.querySelector(".toggle-btn");

    btn.addEventListener("click",()=>{

        if(card.classList.contains("active")){

            card.classList.remove("active");

            btn.innerHTML='<i class="fa-solid fa-chevron-down"></i>';

        }

        else{

            projectCards.forEach(c=>{

                c.classList.remove("active");

                c.querySelector(".toggle-btn").innerHTML=
                '<i class="fa-solid fa-chevron-down"></i>';

            });

            card.classList.add("active");

            btn.innerHTML='<i class="fa-solid fa-chevron-up"></i>';

        }

    });

});

/* ==========================
        SKILLS
========================== */

const skillItems = document.querySelectorAll(".skill-item");

skillItems.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="translateY(-8px) scale(1.05)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="translateY(0) scale(1)";

    });

});

/* ===========================
   CERTIFICATION ANIMATION
=========================== */

const certificates = document.querySelectorAll(".cert-card");

function revealCertificates(){

    certificates.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 80){

            card.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealCertificates);

revealCertificates();

/* ===========================
   CONTACT ANIMATION
=========================== */

const contactCards = document.querySelectorAll(".contact-card");

contactCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        const icon = card.querySelector(".contact-icon");

        icon.style.transform="scale(1.15)";

    });

    card.addEventListener("mouseleave",()=>{

        const icon = card.querySelector(".contact-icon");

        icon.style.transform="scale(1)";

    });

});

/* ===========================
   ACTIVE NAVBAR
=========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});