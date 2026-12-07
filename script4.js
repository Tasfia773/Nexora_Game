
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GET HTML ELEMENTS
    // ==========================================

    const continueBtn = document.getElementById("continue-btn");
    const databasePanel = document.getElementById("database-panel");

    const registryBtn = document.getElementById("registry-btn");
    const sessionBtn = document.getElementById("session-btn");
    const accountBtn = document.getElementById("account-btn");

    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");
    const searchLabel = document.getElementById("search-label");

    const resultOutput = document.getElementById("result-output");
    const evidenceList = document.getElementById("evidence-list");

    const finalQuestion = document.getElementById("final-question");
    const answerFeedback = document.getElementById("answer-feedback");
    const nextChapter = document.getElementById("next-chapter");

    const analysisOptions = document.querySelectorAll(".analysis-option");
    const analysisFeedback = document.getElementById("analysis-feedback");

    const answerButtons = document.querySelectorAll(".answer-button");


    // ==========================================
    // 2. INITIAL DATABASE STATE
    // ==========================================

    databasePanel.hidden = true;

    sessionBtn.disabled = false;
    accountBtn.disabled = false;

    evidenceList.innerHTML =
        '<p class="empty-evidence">No evidence collected yet.</p>';


    // ==========================================
    // 3. DATABASE RECORDS
    // ==========================================

    const employees = [

        {
            id: "B09",
            name: "Gracy Scarlett",
            department: "Cyber Engineering",
            status: "TERMINATED"
        },

        {
            id: "B14",
            name: "Graham Danvers",
            department: "Backend Engineering",
            status: "ACTIVE"
        },

        {
            id: "B45",
            name: "Ivy Sechars",
            department: "Database Administration",
            status: "ACTIVE"
        },

        {
            id: "B34",
            name: "Daniel Kross",
            department: "System Security",
            status: "ACTIVE"
        }

    ];


    const sessions = [

        {
            id: "B14",
            time: "10:34 PM",
            project: "Project 0",
            credentials: "B14",
            status: "AUTHORIZED"
        },

        {
            id: "B45",
            time: "10:34 PM",
            project: "Project 0",
            credentials: "B45",
            status: "AUTHORIZED"
        },

        {
            id: "B09",
            time: "11:47 PM",
            project: "Project 0",
            credentials: "B09",
            status: "AUTHORIZED"
        },

        {
            id: "B87",
            time: "11:56 PM",
            project: "Project 0",
            credentials: "B09",
            status: "FLAGGED"
        }

    ];


    // ==========================================
    // 4. INVESTIGATION PROGRESS
    // ==========================================

    let currentTool = "";

    let registryChecked = false;
    let sessionChecked = false;
    let accountChecked = false;


    // ==========================================
    // 5. SAVE PROGRESS TO DATABASE
    // ==========================================

    async function unlockLevelFive() {

        try {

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

            // Update localStorage after database success

            localStorage.setItem(
                "highestUnlocked",
                result.highestUnlocked
            );

            nextChapter.hidden = false;

            return true;

        }

        catch (error) {

            console.error("Progress Error:", error);

            nextChapter.hidden = true;

            return false;

        }

    }


    // ==========================================
    // 6. ESCAPE USER INPUT
    // ==========================================

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (char) {

            const characters = {

                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"

            };

            return characters[char];

        });

    }


    // ==========================================
    // 7. OPEN DATABASE CONSOLE
    // ==========================================

    continueBtn.addEventListener("click", function () {

        databasePanel.hidden = false;

        databasePanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        resultOutput.textContent =
            "> Select EMPLOYEE REGISTRY to begin investigation.";

        registryBtn.focus();

    });


    // ==========================================
    // 8. EMPLOYEE REGISTRY BUTTON
    // ==========================================

    registryBtn.addEventListener("click", function () {

        currentTool = "registry";

        searchLabel.textContent = "SEARCH EMPLOYEE ID";
        searchInput.placeholder = "Enter employee ID...";
        searchInput.value = "";

        resultOutput.textContent =
            "> Employee Registry selected. Search for an employee ID.";

        searchInput.focus();

    });


    // ==========================================
    // 9. SESSION AUDIT BUTTON
    // ==========================================

    sessionBtn.addEventListener("click", function () {

        if (sessionBtn.disabled) {
            return;
        }

        currentTool = "session";

        searchLabel.textContent = "SEARCH SESSION ID";
        searchInput.placeholder = "Enter session ID...";

        resultOutput.textContent =
            "> Session Audit selected. Search for session B87.";

        searchInput.focus();

    });


    // ==========================================
    // 10. ACCOUNT LOOKUP BUTTON
    // ==========================================

    accountBtn.addEventListener("click", function () {

        if (accountBtn.disabled) {
            return;
        }

        currentTool = "account";

        searchLabel.textContent = "SEARCH ACCOUNT ID";
        searchInput.placeholder = "Enter account ID...";

        resultOutput.textContent =
            "> Account Lookup selected. Search for account B09.";

        searchInput.focus();

    });


    // ==========================================
    // 11. SEARCH BUTTON
    // ==========================================

    searchBtn.addEventListener("click", function () {

        const id = searchInput.value.trim().toUpperCase();

        if (id === "") {

            resultOutput.textContent =
                "> ERROR: Please enter an ID.";

            return;

        }

        if (currentTool === "") {

            resultOutput.textContent =
                "> Select a database before searching.";

            return;

        }

        if (currentTool === "registry") {

            searchRegistry(id);

        }

        else if (currentTool === "session") {

            searchSession(id);

        }

        else if (currentTool === "account") {

            searchAccount(id);

        }

    });


    // Search using Enter key

    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchBtn.click();
        }

    });


    // ==========================================
    // 12. SEARCH EMPLOYEE REGISTRY
    // ==========================================

    function searchRegistry(id) {

        const employee = employees.find(function (item) {
            return item.id === id;
        });

        if (employee) {

            resultOutput.innerHTML = `

                <p>> DATABASE: EMPLOYEE REGISTRY</p>

                <p class="success-text">
                    > EMPLOYEE RECORD FOUND
                </p>

                <p>Employee ID: ${employee.id}</p>

                <p>Name: ${employee.name}</p>

                <p>Department: ${employee.department}</p>

                <p>Account Status: ${employee.status}</p>

            `;

        }

        else {

            resultOutput.innerHTML = `

                <p>> DATABASE: EMPLOYEE REGISTRY</p>

                <p>> SEARCH ID: ${escapeHTML(id)}</p>

                <p class="error-text">
                    > NO EMPLOYEE FOUND
                </p>

                <p>
                    This ID does not exist in the official
                    employee registry.
                </p>

            `;

        }


        // Check B87

        if (id === "B87") {

            registryChecked = true;

            addEvidence(
                "Evidence 01",
                "ID B87 does not exist in the official employee registry."
            );

            sessionBtn.disabled = false;

            resultOutput.innerHTML += `

                <p class="warning-text">
                    > Next step: Investigate the Session Audit.
                </p>

            `;

        }

    }


    // ==========================================
    // 13. SEARCH SESSION AUDIT
    // ==========================================

    function searchSession(id) {

        const session = sessions.find(function (item) {
            return item.id === id;
        });

        if (!session) {

            resultOutput.innerHTML = `

                <p>> DATABASE: SESSION AUDIT</p>

                <p class="error-text">
                    > NO SESSION FOUND FOR ${escapeHTML(id)}
                </p>

            `;

            return;

        }

        resultOutput.innerHTML = `

            <p>> DATABASE: SESSION AUDIT</p>

            <p class="success-text">
                > SESSION RECORD FOUND
            </p>

            <p>Session ID: ${session.id}</p>

            <p>Access Time: ${session.time}</p>

            <p>Project Accessed: ${session.project}</p>

            <p>Credentials Used: ${session.credentials}</p>

            <p>Session Status: ${session.status}</p>

        `;


        // Check B87

        if (id === "B87") {

            sessionChecked = true;

            addEvidence(
                "Evidence 02",
                "Session B87 accessed Project 0 at 11:56 PM using credentials associated with B09."
            );

            accountBtn.disabled = false;

            resultOutput.innerHTML += `

                <p class="warning-text">
                    > Next step: Look up account B09.
                </p>

            `;

        }

    }


    // ==========================================
    // 14. SEARCH ACCOUNT LOOKUP
    // ==========================================

    function searchAccount(id) {

        const employee = employees.find(function (item) {
            return item.id === id;
        });

        if (!employee) {

            resultOutput.innerHTML = `

                <p>> DATABASE: ACCOUNT LOOKUP</p>

                <p class="error-text">
                    > NO ACCOUNT FOUND FOR ${escapeHTML(id)}
                </p>

            `;

            return;

        }

        resultOutput.innerHTML = `

            <p>> DATABASE: ACCOUNT LOOKUP</p>

            <p class="success-text">
                > ACCOUNT RECORD FOUND
            </p>

            <p>Account ID: ${employee.id}</p>

            <p>Employee: ${employee.name}</p>

            <p>Department: ${employee.department}</p>

            <p>Account Status: ${employee.status}</p>

        `;


        // Check B09

        if (id === "B09") {

            accountChecked = true;

            addEvidence(
                "Evidence 03",
                "B09 belongs to Gracy Scarlett. Her account was terminated and her access was revoked."
            );

            finalQuestion.hidden = false;

            resultOutput.innerHTML += `

                <p class="warning-text">
                    > All three records have been examined.
                    Review your evidence and complete the final analysis.
                </p>

            `;

            finalQuestion.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }


    // ==========================================
    // 15. ADD EVIDENCE TO EVIDENCE LOG
    // ==========================================

    function addEvidence(title, description) {

        const evidenceID = title.replaceAll(" ", "-");

        // Prevent duplicate evidence

        if (document.getElementById(evidenceID)) {
            return;
        }

        // Remove empty message

        const emptyMessage =
            evidenceList.querySelector(".empty-evidence");

        if (emptyMessage) {
            emptyMessage.remove();
        }

        // Create evidence item

        const evidence = document.createElement("div");

        evidence.className = "evidence-item";
        evidence.id = evidenceID;

        const heading = document.createElement("strong");
        heading.textContent = title;

        const details = document.createElement("p");
        details.textContent = description;

        evidence.appendChild(heading);
        evidence.appendChild(details);

        evidenceList.appendChild(evidence);

    }


    // ==========================================
    // 16. CHECK FINAL ANSWER
    // ==========================================

    answerButtons.forEach(function (button) {

        button.addEventListener("click", async function () {

            // Check investigation progress

            if (!registryChecked || !sessionChecked || !accountChecked) {

                answerFeedback.textContent =
                    "Investigate all three databases before answering.";

                answerFeedback.className = "warning-text";

                return;

            }

            const answer = button.dataset.answer;


            // Correct answer

            if (answer === "correct") {

                answerFeedback.textContent =
                    "CORRECT. The records connect the session to Gracy's account, but they do not prove Gracy personally controlled it. Someone could have misused the credentials or manipulated the session.";

                answerFeedback.className = "success-text";

                const saved = await unlockLevelFive();

                if (saved) {

                    answerButtons.forEach(function (item) {
                        item.disabled = true;
                    });

                }

                else {

                    answerFeedback.textContent =
                        "Correct answer, but progress could not be saved. Please try again.";

                    answerFeedback.className = "error-text";

                }

            }

            // Wrong answer

            else {

                answerFeedback.textContent =
                    "Not quite. An account's name does not prove who controlled a session. Review the evidence again.";

                answerFeedback.className = "error-text";

            }

        });

    });


    // ==========================================
    // 17. ANALYSIS OPTIONS
    // ==========================================

    analysisOptions.forEach(function (button) {

        button.addEventListener("click", async function () {

            if (button.dataset.answer === "correct") {

                analysisFeedback.textContent =
                    "VERIFYING ACCESS...";

                analysisFeedback.style.color = "#39ff78";

                const saved = await unlockLevelFive();

                if (saved) {

                    analysisFeedback.textContent =
                        "CORRECT! CREDENTIALS DO NOT PROVE IDENTITY.";

                    analysisOptions.forEach(function (option) {
                        option.disabled = true;
                    });

                }

                else {

                    analysisFeedback.textContent =
                        "CORRECT ANSWER, BUT PROGRESS SAVE FAILED. TRY AGAIN.";

                    analysisFeedback.style.color = "#ff5555";

                }

            }

            else {

                analysisFeedback.textContent =
                    "INCORRECT. RE-EXAMINE THE EVIDENCE.";

                analysisFeedback.style.color = "#ff5555";

            }

        });

    });


    // ==========================================
    // 18. GO TO LEVEL 5
    // ==========================================

    nextChapter.addEventListener("click", function () {

        window.location.href = "/level-4ext";

    });

});
