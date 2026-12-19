const slides = document.querySelector(".slides");
const navLinks = document.querySelectorAll(".nav-link");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const mainInformation = document.querySelector(".main-information");
const locationCity = document.querySelector(".location-city");
const apartmentArea = document.querySelector(".apartment_area");
const repairPeriod = document.querySelector(".repair-period");
const repairCostPrice = document.querySelector(".repair_cost-price");

const descriptions = [
    { 
        "main-information": "Only a small part of the work performed by our company is presented on the site. For 14 years in the construction market we have made happy more than 1000 families.",
        "location-city": "Rostov-on-Don <br>LCD Admiral",
        "apartment_area": "81 m2",
        "repairPeriod": "3.5 months",
        "repairCostPrice": "Upon request"
    },
    {
        "main-information": "Only a small part of the work performed by our company is presented on the site. For 14 years in the construction market we have made happy more than 1000 families.",
        "location-city": "Sochi Thieves",
        "apartment_area": "105 m2",
        "repairPeriod": "4 months",
        "repairCostPrice": "Upon request"
    },
    {
        "main-information": "Only a small part of the work performed by our company is presented on the site. For 14 years in the construction market we have made happy more than 1000 families.",
        "location-city": "Rostov-on-Don Patriotic",
        "apartment_area": "93 m2",
        "repairPeriod": "3 months",
        "repairCostPrice": "Upon request"
    }
];

let currentIndex = 0;
const totalSlides = descriptions.length; 


function updateSlider(index) {
    slides.style.transform = `translateX(-${index * 100}%)`;


    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");

    navLinks.forEach(link => link.classList.remove("active"));
    navLinks[index].classList.add("active");


    mainInformation.innerHTML = descriptions[index]["main-information"];
    locationCity.innerHTML = descriptions[index]["location-city"];
    apartmentArea.innerHTML = descriptions[index]["apartment_area"];
    repairPeriod.innerHTML = descriptions[index]["repairPeriod"];
    repairCostPrice.innerHTML = descriptions[index]["repairCostPrice"];
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider(currentIndex);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider(currentIndex);
    });
});

navLinks.forEach((link, index) => {
link.addEventListener("click", (e) => {
e.preventDefault();
currentIndex = index;
updateSlider(currentIndex);
});
});

updateSlider(currentIndex);