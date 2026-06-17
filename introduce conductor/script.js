const learnBtn = document.getElementById("learnBtn");
const futureBtn = document.getElementById("futureBtn");
const futureInfo = document.getElementById("futureInfo");

learnBtn.addEventListener("click", () => {
    document
        .getElementById("about")
        .scrollIntoView({ behavior: "smooth" });
});

futureBtn.addEventListener("click", () => {
    futureInfo.classList.toggle("hidden");
});