
// ==========================================
// 1. LEVEL SOUND
// ==========================================

function playLevelSound() {

    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const now = audio.currentTime;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(500, now);
    oscillator.frequency.exponentialRampToValueAtTime(1000, now + 0.12);
    oscillator.frequency.exponentialRampToValueAtTime(650, now + 0.3);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.36);

    oscillator.onended = function () {
        audio.close();
    };
}


// ==========================================
// 2. LEVEL UNLOCK SYSTEM
// ==========================================

const levels = document.querySelectorAll(".level-btn");

let highestUnlocked = 1;


// ==========================================
// 3. LOAD PROGRESS FROM DATABASE
// ==========================================

async function loadProgress() {

    try {

        const response = await fetch("/api/account");

        if (!response.ok) {
            window.location.href = "/login";
            return;
        }

        const user = await response.json();

        highestUnlocked = Number(user.highestUnlocked) || 1;

        localStorage.setItem("highestUnlocked", highestUnlocked);

        updateLevelStatus();

    }
    catch (error) {

        console.error("Progress loading failed:", error);

    }

}


// ==========================================
// 4. UPDATE LEVEL STATUS
// ==========================================

function updateLevelStatus() {

    levels.forEach(function (button, index) {

        const levelNumber = index + 1;
        const status = button.querySelector(".level-status");

        if (levelNumber <= highestUnlocked) {

            status.textContent = "UNLOCKED";
            button.classList.remove("locked");

        }
        else {

            status.textContent = "LOCKED";
            button.classList.add("locked");

        }

    });

}


// ==========================================
// 5. HANDLE LEVEL CLICK
// ==========================================

levels.forEach(function (button, index) {

    const levelNumber = index + 1;

    button.addEventListener("click", function (event) {

        event.preventDefault();

        if (levelNumber > highestUnlocked) {

            alert("Complete the previous level first!");
            return;

        }

        const nextPage = button.href;

        playLevelSound();

        setTimeout(function () {

            window.location.href = nextPage;

        }, 450);

    });

});


// ==========================================
// 6. START
// ==========================================

loadProgress();
