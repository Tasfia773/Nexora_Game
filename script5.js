
const files = [

    // FILE 01
    {
        name: "FILE_01_DELETED_DRAFT.enc",
        title: "THE DELETED DRAFT",

        body: `An unfinished email was recovered from the executive archive.

The sender never completed the message.

But the attached approval record survived.

Someone approved an employee's termination shortly before Project_0 disappeared.

The final signature may be more important than the request itself.`,

        evidence: `RECOVERED EMAIL

TO: UNKNOWN
FROM: REDACTED
SUBJECT: THE WRONG PERSON

"Check the approval chain.
Do not trust the final signature."

ATTACHED RECORD:

REQUESTED BY: HR DEPARTMENT
REVIEWED BY: OPERATIONS MANAGER
FINAL APPROVAL: KAHARI WINDEN`,

        question: "Who gave the final approval for the termination?",

        type: "choice",

        choices: [
            "HR Department",
            "Operations Manager",
            "Kahari Winden"
        ],

        answer: "KAHARI WINDEN",

        success: "Approval identified. But why was the termination approved so close to the incident?"
    },


    // FILE 02
    {
        name: "FILE_02_UNUSUAL_REQUEST.dat",
        title: "THE UNUSUAL REQUEST",

        body: `Three database maintenance requests were recovered.

Most of them appear routine.

One request, however, contains an instruction that goes beyond ordinary maintenance.

Read the records carefully.`,

        evidence: `REQUEST A
ID: NX-198
TYPE: TEMPORARY CACHE CLEANUP
BACKUP: RETAINED

REQUEST B
ID: NX-204
TYPE: DATABASE CLEANUP
INSTRUCTION: DELETE ORIGINAL AUDIT SNAPSHOTS
BACKUP: NOT REQUIRED

REQUEST C
ID: NX-211
TYPE: STORAGE OPTIMIZATION
BACKUP: RETAINED`,

        question: "Which request contains an instruction that could erase the original evidence?",

        type: "choice",

        choices: [
            "NX-198",
            "NX-204",
            "NX-211"
        ],

        answer: "NX-204",

        success: "Suspicious request identified. Someone wanted the original audit snapshots gone."
    },


    // FILE 03
    {
        name: "FILE_03_HIDDEN_CONNECTION.enc",
        title: "THE HIDDEN CONNECTION",

        body: `A short internal conversation was recovered.

The participants used their real employee names.

One person questioned the missing report.

Another wanted it removed.

A third person tried to stop the discussion.`,

        evidence: `INTERNAL CHAT // 22:18

MIRA SEN:
"The original report is still missing."

NOLAN PRICE:
"Then remove the remaining snapshots.
We cannot leave another copy."

KAHARI WINDEN:
"End this discussion.
The request has already been approved."

STATUS: CONVERSATION ARCHIVED`,

        question: "Who explicitly asked for the remaining snapshots to be removed?",

        type: "text",

        answer: "NOLAN PRICE",

        success: "The request has a name now. Nolan Price."
    },


    // FILE 04
    {
        name: "FILE_04_LAST_WITNESS.enc",
        title: "THE LAST WITNESS",

        body: `A witness statement was attached to the archive.

The witness could not identify the person's face.

However, the visitor log contains a detail that was overlooked in the original investigation.

Compare the statement with the entry record.`,

        evidence: `WITNESS STATEMENT:

"I saw someone enter the archive room.
I could not identify their face.

They were carrying a badge.
It was not the usual employee badge."

VISITOR LOG:

ENTRY TIME: 23:41
BADGE TYPE: VISITOR
ESCORTED BY: NOLAN PRICE
DESTINATION: ARCHIVE ROOM

BADGE RETURN: NOT RECORDED`,

        question: "What type of badge was carried by the unidentified person?",

        type: "choice",

        choices: [
            "Employee badge",
            "Visitor badge",
            "Temporary system card"
        ],

        answer: "VISITOR BADGE",

        success: "The unidentified person was a visitor. The employee records alone cannot explain the archive access."
    },


    // FILE 05
    {
        name: "FILE_05_IDENTITY_REPORT.dat",
        title: "THE IDENTITY",

        body: `The final personnel document has been recovered.

This document was not part of the original employee registry.

It was stored separately, under a restricted HR folder.

Three details were preserved:

The employee worked in Database Operations.
Their initials were G.S.
Their termination was approved shortly before the Project_0 incident.

One identity matches all three details.`,

        evidence: `RECOVERED PERSONNEL RECORD

EMPLOYEE A
NAME: MIRA SEN
DEPARTMENT: HUMAN RESOURCES
INITIALS: M.S.

EMPLOYEE B
NAME: GRACY SCARLETT
DEPARTMENT: DATABASE OPERATIONS
INITIALS: G.S.
STATUS: TERMINATED

EMPLOYEE C
NAME: NOLAN PRICE
DEPARTMENT: SYSTEMS ADMINISTRATION
INITIALS: N.P.

ARCHIVE NOTE:

"Find the employee whose identity matches
the recovered personal record."`,

        question: "Which employee matches the initials G.S. and the Database Operations department?",

        type: "text",

        answer: "GRACY SCARLETT",

        success: "IDENTITY MATCH CONFIRMED. The final archive is now available."
    },


    // FINAL FILE
    {
        name: "PROJECT_0_ORIGIN",
        title: "THE ORIGIN OF PROJECT_0",

        body: `You have reached the final recovered file.

The evidence has established a connection between Gracy Scarlett and the incident.

Her termination was approved.
A suspicious cleanup request was submitted.
A visitor entered the archive room.
And the original records were not preserved.

But the evidence does not prove that Gracy stole Project_0.

A final note was hidden at the bottom of the archive.`,

        evidence: `FINAL PERSONAL NOTE

"I did not erase the original report.

I tried to preserve it.

They removed my access.
They removed my name from the investigation.
They made sure the records would point somewhere else.

But I knew someone would eventually look closer.

If you found this file,
then you have already seen what they wanted hidden.

Do not stop here."

SIGNATURE: G.S.

ARCHIVE STATUS: PARTIALLY RECOVERED`,

        final: true
    }

];


// ELEMENTS

const fileList = document.getElementById("fileList");
const fileContent = document.getElementById("fileContent");
const emptyViewer = document.getElementById("emptyViewer");
const unlockedCount = document.getElementById("unlockedCount");


// GAME STATE

let unlockedFiles = 1;
let currentFileIndex = null;
let solvedFiles = [];


// NORMALIZE ANSWERS

function normalizeAnswer(answer) {
    return answer
        .toUpperCase()
        .trim()
        .replace(/[^A-Z0-9]/g, "");
}


// RENDER FILE LIST

function renderFileList() {

    fileList.innerHTML = "";

    files.forEach((file, index) => {

        const isUnlocked = index < unlockedFiles;
        const isActive = index === currentFileIndex;

        const item = document.createElement("div");

        item.className = "file-item";

        if (isUnlocked) {
            item.classList.add("unlocked");
        }

        if (isActive) {
            item.classList.add("active");
        }

        item.innerHTML = `
            <div class="file-top">

                <span class="file-name">
                    ${file.name}
                </span>

                <span class="file-state ${isUnlocked ? "" : "locked"}">
                    ${isUnlocked ? "UNLOCKED" : "LOCKED"}
                </span>

            </div>

            <button
                class="open-file-btn"
                data-index="${index}"
                ${isUnlocked ? "" : "disabled"}
            >
                ${isUnlocked ? "OPEN FILE" : "LOCKED"}
            </button>
        `;

        fileList.appendChild(item);

    });

    unlockedCount.textContent = unlockedFiles;

}


// OPEN FILE BUTTON

fileList.addEventListener("click", function(event) {

    const button = event.target.closest(".open-file-btn");

    if (!button || button.disabled) {
        return;
    }

    const index = Number(button.dataset.index);

    if (index < unlockedFiles) {
        openFile(index);
    }

});


// OPEN A FILE ONLY WHEN CLICKED

function openFile(index) {

    currentFileIndex = index;

    const file = files[index];

    emptyViewer.classList.add("hidden");
    fileContent.classList.remove("hidden");

    renderFileList();

    let html = `
        <p class="content-tag">
            RECOVERED FILE // ${String(index + 1).padStart(2, "0")}
        </p>

        <h2 class="content-title">
            ${file.title}
        </h2>

        <div class="content-body">
            ${file.body}
        </div>

        <div class="evidence-box">
            ${file.evidence}
        </div>
    `;


    // FINAL FILE

    if (file.final) {

        html += `
            <div class="unlock-message final-warning">

                <strong>ARCHIVE COMPLETE</strong>

                <br><br>

                IDENTITY CONFIRMED:
                <span class="green">GRACY SCARLETT</span>

                <br><br>

                But the person responsible for deleting Project_0
                has not been identified.

                <br><br>

                <span class="green">
                    UNKNOWN USER CONNECTED.
                    <br>
                    ADMIN PRIVILEGES DETECTED.
                    <br>
                    PROJECT_0 IS NOT COMPLETE.
                    <br>
                    INVESTIGATOR PROFILE FOUND.
                    <br>
                    USER: YOU.
                    <br>
                    CONNECTION TERMINATED.
                </span>

            </div>
        `;

        fileContent.innerHTML = html;

        return;
    }


    // ALREADY SOLVED FILE

    if (solvedFiles.includes(index)) {

        html += `
            <div class="unlock-message">

                <strong>FILE VERIFIED</strong>

                <br><br>

                ${file.success}

                <br><br>

                This file has already been decrypted.
                You can review its evidence again.

            </div>
        `;

        fileContent.innerHTML = html;

        return;
    }


    // PUZZLE AREA

    html += `
        <div class="puzzle-box">

            <p class="puzzle-label">
                REQUIRED INVESTIGATION
            </p>

            <p class="puzzle-question">
                ${file.question}
            </p>

            ${
                file.type === "choice"
                ? `
                    <div class="choice-list" id="choiceList">

                        ${file.choices.map((choice, i) => `
                            <button
                                type="button"
                                class="choice-btn"
                                data-answer="${choice}"
                            >
                                ${String.fromCharCode(65 + i)}.
                                ${choice}
                            </button>
                        `).join("")}

                    </div>
                `
                : `
                    <input
                        type="text"
                        id="answerInput"
                        class="puzzle-input"
                        placeholder="ENTER YOUR ANSWER..."
                        autocomplete="off"
                    >
                `
            }

            <button
                type="button"
                class="submit-answer"
                id="submitAnswer"
            >
                VERIFY ANSWER
            </button>

            <p class="feedback" id="feedback"></p>

        </div>
    `;

    fileContent.innerHTML = html;


    // CHOICE SELECTION

    let selectedAnswer = "";

    const choiceList = document.getElementById("choiceList");

    if (choiceList) {

        choiceList.addEventListener("click", function(event) {

            const choice = event.target.closest(".choice-btn");

            if (!choice) {
                return;
            }

            document.querySelectorAll(".choice-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            choice.classList.add("selected");

            selectedAnswer = choice.dataset.answer;

        });

    }


    // VERIFY BUTTON

    document.getElementById("submitAnswer").addEventListener("click", function() {

        let answer = selectedAnswer;

        if (file.type === "text") {

            const input = document.getElementById("answerInput");

            answer = input ? input.value : "";

        }

        checkAnswer(answer);

    });


    // ENTER KEY FOR TEXT INPUT

    const input = document.getElementById("answerInput");

    if (input) {

        input.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {

                checkAnswer(input.value);

            }

        });

    }

}


// CHECK ANSWER

function checkAnswer(userAnswer) {

    const feedback = document.getElementById("feedback");

    if (!feedback || currentFileIndex === null) {
        return;
    }

    if (!normalizeAnswer(userAnswer)) {

        feedback.textContent = "Select or enter an answer first.";

        feedback.className = "feedback error";

        return;
    }

    const correctAnswer = files[currentFileIndex].answer;

    if (normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer)) {

        const solvedIndex = currentFileIndex;

        solvedFiles.push(solvedIndex);

        feedback.textContent = "ACCESS GRANTED.";

        feedback.className = "feedback success";


        // UNLOCK NEXT FILE

        if (unlockedFiles < files.length) {
            unlockedFiles++;
        }

        renderFileList();


        // DO NOT OPEN THE NEXT FILE AUTOMATICALLY

        const nextFile = files[unlockedFiles - 1];

        const message = document.createElement("div");

        message.className = "unlock-message";

        message.innerHTML = `
            <strong>NEW FILE UNLOCKED</strong>

            <br><br>

            ${files[solvedIndex].success}

            <br><br>

            <span class="green">
                AVAILABLE:
                ${nextFile.name}
            </span>

            <br><br>

            Go to the file list and click OPEN FILE
            to inspect the next evidence.
        `;

        fileContent.appendChild(message);


        // DISABLE CURRENT PUZZLE

        const submitButton = document.getElementById("submitAnswer");

        if (submitButton) {
            submitButton.disabled = true;
        }

        document.querySelectorAll(".choice-btn").forEach(button => {
            button.disabled = true;
        });

        const input = document.getElementById("answerInput");

        if (input) {
            input.disabled = true;
        }

    } else {

        feedback.textContent =
            "ACCESS DENIED. Re-examine the evidence and try again.";

        feedback.className = "feedback error";

    }

}


// INITIAL LOAD

renderFileList();
