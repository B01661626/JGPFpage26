const images = [
    {
        src: "images/element1.png",
        link: "Element1/index.html",
        alt: "Element 1"
    },
    {
        src: "images/element2.png",
        link: "Element2/index.html",
        alt: "Element 2"
    },
    {
        src: "images/element3.png",
        link: "Element3/index.html",
        alt: "Element 3"
    },
    {
        src: "images/element4.png",
        link: "Element4/index.html",
        alt: "Element 4"
    },
    {
        src: "images/element5.png",
        link: "Element5/index.html",
        alt: "Element 5"
    }
];

let currentIndex = 0;

const image = document.getElementById("carouselImage");
const imageLink = document.getElementById("imageLink");

function updateImage() {
    image.src = images[currentIndex].src;
    image.alt = images[currentIndex].alt;
    imageLink.href = images[currentIndex].link;
}

document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
});

document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
});