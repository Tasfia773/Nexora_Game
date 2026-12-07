
async function loadAccount() {

    try {

        const response = await fetch("/api/account");

        if (response.status === 401) {
            window.location.href = "/login";
            return;
        }

        const user = await response.json();

        if (!response.ok) {
            alert(user.message || "Could not load account.");
            return;
        }

        document.getElementById("account-username").textContent =
            user.username || "-";

        document.getElementById("first-name").textContent =
            user.firstname || "-";

        document.getElementById("last-name").textContent =
            user.lastname || "-";

        document.getElementById("username").textContent =
            user.username || "-";

        document.getElementById("email").textContent =
            user.email || "-";

        document.getElementById("phone").textContent =
            user.phone || "-";

        // CURRENT LEVEL

        const currentLevel = user.highestUnlocked || 1;

        document.getElementById("current-level").textContent =
            "Level " + currentLevel;

    } catch (err) {

        console.log(err);
        alert("Could not load account information.");

    }

}

loadAccount();
const highestUnlocked =
    Number(localStorage.getItem("highestUnlocked")) || 1;

document.getElementById("current-level").textContent =
    "Level " + highestUnlocked;

// LOGOUT

document.getElementById("logout-btn").addEventListener("click", async function () {

    try {

        const response = await fetch("/logout", {
            method: "POST"
        });

        if (response.ok) {
            window.location.href = "/";
        } else {
            alert("Logout failed. Please try again.");
        }

    } catch (err) {

        console.log(err);
        alert("Could not logout.");

    }

});

// DELETE ACCOUNT

const deleteBtn = document.getElementById("delete-account-btn");

if (deleteBtn) {

    deleteBtn.addEventListener("click", async function () {

        const confirmDelete = confirm(
            "WARNING: Your account and associated game data will be permanently deleted. Continue?"
        );

        if (!confirmDelete) {
            return;
        }

        const confirmation = prompt(
            'Type DELETE to confirm account deletion:'
        );

        if (confirmation !== "DELETE") {
            alert("Account deletion cancelled.");
            return;
        }

        const password = prompt(
            "Enter your account password to confirm deletion:"
        );

        if (!password) {
            alert("Password is required.");
            return;
        }

        try {

            deleteBtn.disabled = true;
            deleteBtn.textContent = "DELETING...";

            const response = await fetch("/api/delete-account", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    password: password
                })
            });

            const result = await response.json();

            if (response.status === 401) {
                window.location.href = "/login";
                return;
            }

            if (!response.ok) {
                throw new Error(
                    result.message || "Account deletion failed."
                );
            }

            alert("Your account has been deleted.");

            window.location.href = "/";

        } catch (error) {

            console.log("Delete account error:", error);

            alert(error.message || "Could not delete your account.");

        } finally {

            deleteBtn.disabled = false;
            deleteBtn.innerHTML =
                '<i class="fa-solid fa-trash"></i> DELETE ACCOUNT';

        }

    });

}

