
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GET HTML ELEMENTS
    // ==========================================

    const lockInput = document.getElementById("lock-input");
    const verifyLock = document.getElementById("verify-lock");
    const lockFeedback = document.getElementById("lock-feedback");

    const archiveSuccess = document.getElementById("archive-success");
    const unlockLevel5 = document.getElementById("unlock-level5");

    const correctCode = "042";


    // ==========================================
    // 2. VERIFY ACCESS CODE
    // ==========================================

    verifyLock.addEventListener("click", async function () {

        const enteredCode = lockInput.value.trim();

        if (enteredCode === "") {

            lockFeedback.textContent = "PLEASE ENTER THE ACCESS CODE.";
            lockFeedback.style.color = "#ff6464";

            return;
        }

        if (!/^\d{3}$/.test(enteredCode)) {

            lockFeedback.textContent = "CODE MUST CONTAIN EXACTLY THREE DIGITS.";
            lockFeedback.style.color = "#ff6464";

            return;
        }


        // Check correct code

        if (enteredCode === correctCode) {

            try {

                lockFeedback.textContent = "VERIFYING ACCESS...";
                lockFeedback.style.color = "#39ff78";


                // Save Level 5 progress to MongoDB

                const response = await fetch("/api/progress", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        highestUnlocked: 5
                    })

                });


                const result = await response.json();

                if (!response.ok) {

                    throw new Error(
                        result.message || "Progress save failed."
                    );

                }


                // Update localStorage

                localStorage.setItem(
                    "highestUnlocked",
                    result.highestUnlocked
                );


                // Show success message

                lockFeedback.textContent = "ACCESS GRANTED.";
                lockFeedback.style.color = "#39ff78";


                // Show decrypted archive

                archiveSuccess.hidden = false;
                archiveSuccess.style.display = "block";

                lockInput.disabled = true;
                verifyLock.disabled = true;

                lockInput.style.opacity = "0.5";
                verifyLock.style.opacity = "0.5";

                archiveSuccess.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

            catch (error) {

                console.error("Progress Error:", error);

                lockFeedback.textContent =
                    "ACCESS GRANTED, BUT PROGRESS SAVE FAILED. PLEASE TRY AGAIN.";

                lockFeedback.style.color = "#ff6464";

            }

        }

        else {

            lockFeedback.textContent =
                "ACCESS DENIED. THE CODE IS INCORRECT.";

            lockFeedback.style.color = "#ff6464";

            lockInput.value = "";
            lockInput.focus();

        }

    });


    // ==========================================
    // 3. ENTER KEY SUPPORT
    // ==========================================

    lockInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            verifyLock.click();
        }

    });


    // ==========================================
    // 4. OPEN LEVEL 5
    // ==========================================

    unlockLevel5.addEventListener("click", function () {

        window.location.href = "/level-5";

    });

});
