// Tab switching
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".tab-btn.active").classList.remove("active");
        btn.classList.add("active");
        document.querySelector(".tab-content.active").classList.remove("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

// Simulate tracking interaction
const trackBtn = document.getElementById("trackBtn");
const resultSection = document.getElementById("trackingResult");

trackBtn.addEventListener("click", () => {
    const trackNo = document.getElementById("trackNumber").value.trim();
    if (trackNo.length < 3) {
        alert("Please enter a valid tracking number");
        return;
    }

    resultSection.classList.remove("hidden");

    // Animate timeline steps sequentially
    const steps = document.querySelectorAll(".step");
    steps.forEach((step, i) => {
        step.classList.remove("completed");
        setTimeout(() => step.classList.add("completed"), i * 500);
    });
});