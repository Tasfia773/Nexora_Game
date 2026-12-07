
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GET HTML ELEMENTS
    // ==========================================

    const continueBtn = document.getElementById("continue-btn");
    const notificationPanel = document.getElementById("notification-panel");
    const seeNotificationBtn = document.getElementById("see-notification");

    const answerArea = document.getElementById("answer-area");
    const recordsContainer = document.getElementById("records-container");
    const recordsStatus = document.getElementById("records-status");
    const puzzleArea = document.getElementById("puzzle-area");

    const decodeBtn = document.getElementById("decode-message");
    const answerInput = document.getElementById("answer-input");
    const answerFeedback = document.getElementById("answer-feedback");
    const nextChapterBtn = document.getElementById("next-chapter");


    // ==========================================
    // 2. EMPLOYEE RECORDS
    // ==========================================

    const employees = [

        {
            name: "Gracy Scarlett",
            Id: "B09",
            project: "Project 0",
            action: "Database updation",
            access_time: "11:47 pm",
            status: "authorized"
        },

        {
            name: "Graham Danvers",
            Id: "B14",
            project: "Project 0",
            action: "File Contribution",
            access_time: "10:34 pm",
            status: "authorized"
        },

        {
            name: "Ivy Sechars",
            Id: "B34",
            project: "Project 0",
            action: "File Contribution",
            access_time: "10:34 pm",
            status: "authorized"
        },

        {
            name: "X",
            Id: "B87",
            project: "Project 0",
            action: "backend data mangements",
            access_time: "11:56 pm",
            status: "corrupted"
        }

    ];


    // ==========================================
    // 3. SHOW PHONE NOTIFICATION
    // ==========================================

    continueBtn.addEventListener("click", function () {

        notificationPanel.hidden = false;
        continueBtn.hidden = true;

        notificationPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    // ==========================================
    // 4. RETRIEVE EMPLOYEE RECORDS
    // ==========================================

    seeNotificationBtn.addEventListener("click", async function () {

        answerArea.hidden = false;
        seeNotificationBtn.hidden = true;

        // Hide puzzle until records are loaded

        if (puzzleArea) {
            puzzleArea.hidden = true;
        }

        recordsStatus.textContent =
            "CONNECTING TO NEXORA DATABASE...";

        recordsContainer.innerHTML = "";

        recordsStatus.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        // Simulate database connection

        await new Promise(function (resolve) {
            setTimeout(resolve, 1500);
        });


        recordsStatus.textContent =
            "ACCESS GRANTED. RETRIEVING EMPLOYEE RECORDS...";


        // Display employee records

        for (const employee of employees) {

            const card = document.createElement("div");
            card.className = "record-card";

            const name = document.createElement("h3");
            name.textContent = employee.name;

            const id = document.createElement("p");
            id.textContent = "ID: " + employee.Id;

            const project = document.createElement("p");
            project.textContent = "Project: " + employee.project;

            const action = document.createElement("p");
            action.textContent = "Action: " + employee.action;

            const time = document.createElement("p");
            time.textContent = "Access Time: " + employee.access_time;

            const status = document.createElement("p");
            status.textContent = "Status: " + employee.status;


            // Style record according to status

            if (employee.status === "corrupted") {

                card.classList.add("corrupted");

            } else {

                card.classList.add("authorized");

            }


            card.appendChild(name);
            card.appendChild(id);
            card.appendChild(project);
            card.appendChild(action);
            card.appendChild(time);
            card.appendChild(status);

            recordsContainer.appendChild(card);

        }


        recordsStatus.textContent =
            "RECORDS RETRIEVED: " + employees.length;


        // Show puzzle after records

        if (puzzleArea) {

            await new Promise(function (resolve) {
                setTimeout(resolve, 700);
            });

            puzzleArea.hidden = false;

            puzzleArea.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });


    // ==========================================
    // 5. DECODE MESSAGE AND SAVE PROGRESS
    // ==========================================

    decodeBtn.addEventListener("click", async function () {

        const answer = answerInput.value
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();


if (answer === "NO ALGORITHM CAN MEASURE GRACE") {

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
                        highestUnlocked: 4
                    })

                });


                const result = await response.json();


                if (!response.ok) {

                    throw new Error(
                        result.message || "Progress save failed."
                    );

                }


                // Update localStorage after database success

                localStorage.setItem(
                    "highestUnlocked",
                    result.highestUnlocked
                );


                // Show success message

                answerFeedback.textContent =
                    "ACCESS GRANTED. THE LOG HAS BEEN DECODED.";

                answerFeedback.style.color = "#39ff78";


                // Show next chapter button

                nextChapterBtn.hidden = false;

            }

            catch (error) {

    console.error("Progress Error:", error);

    answerFeedback.textContent =
        "PROGRESS SAVE FAILED: " + error.message;

    answerFeedback.style.color = "#ff7070";

}

        }

        else {

            answerFeedback.textContent =
                "ACCESS DENIED. THE DECODED MESSAGE IS INCORRECT.";

            answerFeedback.style.color = "#ff7070";

            nextChapterBtn.hidden = true;

        }

    });


    // ==========================================
    // 6. GO TO LEVEL 4
    // ==========================================

    nextChapterBtn.addEventListener("click", function () {

        window.location.href = "/level-4";

    });

});
