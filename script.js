
const continueBtn = document.getElementById("continue-btn");
const notificationPanel = document.getElementById("notification-panel");
const seeNotificationBtn = document.getElementById("see-notification");

const answerArea = document.getElementById("answer-area");
const answerInput = document.getElementById("answer-input");
const submitAnswerBtn = document.getElementById("submit-answer");
const answerFeedback = document.getElementById("answer-feedback");
const nextChapterBtn = document.getElementById("next-chapter");


// ==========================================
// 1. SHOW NOTIFICATION
// ==========================================

continueBtn.addEventListener("click", function () {

    notificationPanel.hidden = false;
    continueBtn.hidden = true;

});


// ==========================================
// 2. SHOW ANSWER AREA
// ==========================================

seeNotificationBtn.addEventListener("click", function () {

    answerArea.hidden = false;
    seeNotificationBtn.hidden = true;

    answerInput.focus();

});


// ==========================================
// 3. CHECK ANSWER AND SAVE PROGRESS
// ==========================================

submitAnswerBtn.addEventListener("click", async function () {

    const answer = answerInput.value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const currentPage = window.location.pathname.replace(/\/$/, "");

    let correctAnswer = [];
    let nextLevel = null;


    // Determine correct answer

    if (currentPage.endsWith("level-1")) {

        correctAnswer = ["17", "seventeen"];
        nextLevel = 2;

    }

    else if (currentPage.endsWith("level-2")) {

        correctAnswer = ["never trust anyone"];
        nextLevel = 3;

    }


    // Check answer

    if (correctAnswer.includes(answer)) {

        try {

            answerFeedback.textContent = "VERIFYING ACCESS...";
            answerFeedback.style.color = "#39ff78";

            // Save progress to MongoDB

            const response = await fetch("/api/progress", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    highestUnlocked: nextLevel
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

            answerFeedback.textContent = "ACCESS GRANTED! Correct answer.";
            answerFeedback.style.color = "#39ff78";


            // Show next chapter button

            nextChapterBtn.hidden = false;

            answerInput.disabled = true;
            submitAnswerBtn.disabled = true;


        }

        catch (error) {

            console.error("Progress Error:", error);

            answerFeedback.textContent =
                "ACCESS GRANTED, BUT PROGRESS SAVE FAILED. Please try again.";

            answerFeedback.style.color = "#ff5c68";

        }

    }

    else {

        answerFeedback.textContent = "ACCESS DENIED. Try again.";
        answerFeedback.style.color = "#ff5c68";

    }

});


// ==========================================
// 4. SUBMIT WITH ENTER
// ==========================================

answerInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        submitAnswerBtn.click();

    }

});


// ==========================================
// 5. NAVIGATE TO NEXT LEVEL
// ==========================================

nextChapterBtn.addEventListener("click", function () {

    const currentPage = window.location.pathname.replace(/\/$/, "");


    if (currentPage.endsWith("level-1")) {

        window.location.href = "/level-2";

    }

    else if (currentPage.endsWith("level-2")) {

        window.location.href = "/level-3";

    }

});
