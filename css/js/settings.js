
function saveName() {
    const input = document.getElementById("userName");
    const name = input.value.trim();

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    localStorage.setItem("dailyTrackUser", name);
    alert("Your name has been saved! 💜");
}

function setTheme(theme) {
    localStorage.setItem("dailyTrackTheme", theme);
    applyTheme();

    document.getElementById("themeMessage").textContent =
        theme === "dark"
            ? "Dark Mode Activated! 🌙"
            : "Light Mode Activated! ☀️";
}

function applyTheme() {
    const theme = localStorage.getItem("dailyTrackTheme") || "light";

    document.documentElement.classList.toggle(
        "dark-mode",
        theme === "dark"
    );
}

let selectedProfilePicture = "";

function previewProfilePicture(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image.");
        event.target.value = "";
        return;
    }

    if (file.size > 1024 * 1024) {
        alert("Please choose an image smaller than 1 MB.");
        event.target.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        selectedProfilePicture = e.target.result;
        document.getElementById("profilePreview").src =
            selectedProfilePicture;
    };

    reader.readAsDataURL(file);
}

function saveProfilePicture() {
    if (!selectedProfilePicture) {
        alert("Please select a picture first!");
        return;
    }

    try {
        localStorage.setItem(
            "dailyTrackProfilePicture",
            selectedProfilePicture
        );

        alert("Profile picture saved! 💜");
    } catch (error) {
        alert("Unable to save the picture. Try a smaller image.");
    }
}

function loadSettings() {
    document.getElementById("userName").value =
        localStorage.getItem("dailyTrackUser") || "";

    const picture = localStorage.getItem("dailyTrackProfilePicture");

    if (picture) {
        document.getElementById("profilePreview").src = picture;
    }

    applyTheme();
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("saveNameButton")
        .addEventListener("click", saveName);

    document.getElementById("savePictureButton")
        .addEventListener("click", saveProfilePicture);

    document.getElementById("profileImage")
        .addEventListener("change", previewProfilePicture);

    document.getElementById("lightButton")
        .addEventListener("click", () => setTheme("light"));

    document.getElementById("darkButton")
        .addEventListener("click", () => setTheme("dark"));

    loadSettings();
});
