


const authLinks = document.getElementById("auth-links");
const userInfo = document.getElementById("user-info");
const accountLink = document.getElementById("account-link");
const logoutBtn = document.getElementById("logout-btn");


// Start Game Sound


function playStartSound() {

    const audio = new (
        window.AudioContext || window.webkitAudioContext
    )();

    const now = audio.currentTime;

    // Deep mysterious sound
    const oscillator1 = audio.createOscillator();
    const gain1 = audio.createGain();

    oscillator1.type = "sine";
    oscillator1.frequency.setValueAtTime(65, now);
    oscillator1.frequency.exponentialRampToValueAtTime(110, now + 0.7);

    gain1.gain.setValueAtTime(0.001, now);
    gain1.gain.linearRampToValueAtTime(0.22, now + 0.2);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

    oscillator1.connect(gain1);
    gain1.connect(audio.destination);

    // Rising digital sweep
    const oscillator2 = audio.createOscillator();
    const gain2 = audio.createGain();

    oscillator2.type = "triangle";
    oscillator2.frequency.setValueAtTime(220, now + 0.15);
    oscillator2.frequency.exponentialRampToValueAtTime(900, now + 0.8);

    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.linearRampToValueAtTime(0.10, now + 0.35);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

    oscillator2.connect(gain2);
    gain2.connect(audio.destination);

    // Final activation tone
    const oscillator3 = audio.createOscillator();
    const gain3 = audio.createGain();

    oscillator3.type = "sine";
    oscillator3.frequency.setValueAtTime(440, now + 0.85);

    gain3.gain.setValueAtTime(0.001, now);
    gain3.gain.setValueAtTime(0.15, now + 0.85);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    oscillator3.connect(gain3);
    gain3.connect(audio.destination);

    oscillator1.start(now);
    oscillator2.start(now);
    oscillator3.start(now + 0.85);

    oscillator1.stop(now + 1.1);
    oscillator2.stop(now + 1.0);
    oscillator3.stop(now + 1.5);

    oscillator3.onended = function () {
        audio.close();
    };
}


// Start Game
async function startGame() {

    playStartSound();

    try {
        const response = await fetch("/auth-status");
        const data = await response.json();

        // Wait for sound before changing page
        await new Promise(resolve => setTimeout(resolve, 500));

        if (data.loggedIn) {
            window.location.href = "/levels";
        }
        else {
            window.location.href = "/login";
        }

    } catch (err) {
        console.log("Authentication check failed:", err);
    }

}


// Check whether user is logged in
async function checkLoginStatus() {

    try {
        const response = await fetch("/auth-status");
        const data = await response.json();

        if (data.loggedIn) {
            authLinks.hidden = true;
            userInfo.hidden = false;

            accountLink.textContent = data.username;
            accountLink.title = "My Account";

        } else {
            authLinks.hidden = false;
            userInfo.hidden = true;
        }

    } catch (err) {
        console.log("Authentication check failed:", err);
    }
}

// ==============================
// SIDEBAR NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const menuOverlay = document.getElementById("menu-overlay");
const menuClose = document.getElementById("menu-close");

function openMenu() {
    sidebar.classList.add("active");
    menuOverlay.classList.add("active");
}

function closeMenu() {
    sidebar.classList.remove("active");
    menuOverlay.classList.remove("active");
}

// Open sidebar
menuToggle.addEventListener("click", openMenu);

// Close sidebar
menuClose.addEventListener("click", closeMenu);

// Close when clicking outside
menuOverlay.addEventListener("click", closeMenu);

// Close with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Close after clicking a navigation link
document.querySelectorAll(".sidebar-links a").forEach(function(link) {
    link.addEventListener("click", closeMenu);
});



// Logout
logoutBtn.addEventListener("click", async function () {

    try {
        const response = await fetch("/logout", {
            method: "POST"
        });

        if (response.ok) {
            window.location.href = "/";
        }

    } catch (err) {
        console.log("Logout error:", err);
    }

});


// Run when homepage loads
checkLoginStatus();
