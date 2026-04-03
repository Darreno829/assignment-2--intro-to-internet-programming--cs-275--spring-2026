// -----------------------------------------------------------------------------
// This file includes deliberate formatting errors in order for you to verify
// that ESLint and EditorConfig are working properly. If both tools are, indeed,
// working correctly, then you’d see errors in your editor about indentation and
// improper use of footmarks instead of back ticks. When you save this file,
// your editor should strip all excess newlines and whitespace characters from
// the file. If both of these events occur, then ESLint and EditorConfig are
// working correctly.
//
// DON’T PROCEED UNTIL YOU’RE SURE ESLINT AND EDITORCONFIG ARE WORKING CORRECTLY
// -----------------------------------------------------------------------------
let currentIndex = 0;
let totalSlides = 0;
let autoSlide;

window.loadImages = (data) => {
    const slidesContainer = document.querySelector(`.carousel-slides`);

    totalSlides = data[0].length;

    data[0].forEach((item) => {
        const slide = document.createElement(`div`);
        slide.className = `slide`;

        const img = document.createElement(`img`);
        img.src = item.cover_image.path;
        img.alt = item.cover_image.alt_content;

        slide.appendChild(img);
        slidesContainer.appendChild(slide);
    });
};

const loadJSONP = () => {
    const script = document.createElement(`script`);
    script.src = `data.js`;
    document.body.appendChild(script);
};

const updateSlide = () => {
    const track = document.querySelector(`.carousel-slides`);
    if (!track) return;
    track.style.left = `-${currentIndex * 640}px`;

};

const nextSlide = () => {
    currentIndex++;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }
    updateSlide();

};

const prevSlide = () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    }
    updateSlide();

};

const startAutoSlide = () => {
    autoSlide = setInterval(() => {
        nextSlide();
    }, 2000);
};

const resetAutoSlide = () => {
    clearInterval(autoSlide);
    startAutoSlide();
};
document.addEventListener(`DOMContentLoaded`, () => {
    loadJSONP();

    const prevBtn = document.querySelector(`.carousel-navigation a:first-child`);
    const nextBtn = document.querySelector(`.carousel-navigation a:last-child`); 

    prevBtn.addEventListener(`click`, (e) => {
        e.preventDefault();
        prevSlide();
        resetAutoSlide();
    });
    
    nextBtn.addEventListener(`click`, (e) => {
        e.preventDefault();
        nextSlide();
        resetAutoSlide();
    });

    startAutoSlide();
});
