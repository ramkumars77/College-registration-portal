const toggleViewButton = document.getElementById("toggleViewBtn");
const registeredSection = document.getElementById("registeredSection");

toggleViewButton.addEventListener("click", function () {
    const isHidden = registeredSection.hidden;
    registeredSection.hidden = !isHidden;
    toggleViewButton.textContent = isHidden ? "Hide Registered Colleges" : "View Registered Colleges";
    toggleViewButton.setAttribute("aria-expanded", String(isHidden));
});
