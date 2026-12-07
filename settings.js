
document.addEventListener("DOMContentLoaded", function () {


    // ==========================================
    // 1. SIDEBAR MENU
    // ==========================================

    const menuOpen = document.getElementById("menu-open");
    const menuClose = document.getElementById("menu-close");
    const sidebar = document.getElementById("sidebar");
    const menuOverlay = document.getElementById("menu-overlay");

    function closeSidebar() {
        sidebar.classList.remove("active");
        menuOverlay.classList.remove("active");
    }

    menuOpen.addEventListener("click", function () {
        sidebar.classList.add("active");
        menuOverlay.classList.add("active");
    });

    menuClose.addEventListener("click", closeSidebar);

    menuOverlay.addEventListener("click", closeSidebar);


    // ==========================================
    // 2. LOAD ACCOUNT INFORMATION
    // ==========================================

    async function loadSettings() {

        try {

            const response = await fetch("/api/account");

            if (!response.ok) {
                window.location.href = "/login";
                return;
            }

            const user = await response.json();

            document.getElementById("session-username").textContent =
                user.username;

            document.getElementById("session-email").textContent =
                user.email;

            const level = user.highestUnlocked || 1;

            document.getElementById("current-level").textContent =
                level + " / 5";

            document.getElementById("progress-fill").style.width =
                (level / 5) * 100 + "%";

            document.getElementById("progress-note").textContent =
                level === 5
                    ? "You have unlocked all investigation levels."
                    : "You have unlocked " + level + " out of 5 levels.";

        } catch (error) {

            console.error("Settings loading error:", error);

        }

    }

    loadSettings();


    // ==========================================
    // 3. CHANGE PASSWORD SLIDE
    // ==========================================

    const togglePasswordBtn =
        document.getElementById("toggle-password-btn");

    const passwordFormWrapper =
        document.getElementById("password-form-wrapper");

    togglePasswordBtn.addEventListener("click", function () {

        passwordFormWrapper.classList.toggle("show");

        if (passwordFormWrapper.classList.contains("show")) {

            togglePasswordBtn.textContent = "CLOSE";

        } else {

            togglePasswordBtn.textContent = "CHANGE PASSWORD";

        }

    });


    // ==========================================
    // 4. CHANGE PASSWORD FUNCTION
    // ==========================================

    const changePasswordBtn =
        document.getElementById("change-password-btn");

    changePasswordBtn.addEventListener("click", async function () {

        const currentPassword =
            document.getElementById("current-password").value;

        const newPassword =
            document.getElementById("new-password").value;

        const confirmPassword =
            document.getElementById("confirm-new-password").value;

        const message =
            document.getElementById("password-message");

        message.textContent = "";
        message.style.color = "#e47777";

        if (!currentPassword || !newPassword || !confirmPassword) {

            message.textContent = "Please fill in all fields.";
            return;

        }

        if (newPassword.length < 8) {

            message.textContent = "Password must be at least 8 characters.";
            return;

        }

        if (newPassword !== confirmPassword) {

            message.textContent = "New passwords do not match.";
            return;

        }

        if (currentPassword === newPassword) {

            message.textContent = "Choose a different new password.";
            return;

        }

        try {

            changePasswordBtn.disabled = true;

            const response = await fetch("/api/change-password", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    currentPassword: currentPassword,
                    newPassword: newPassword
                })

            });

            const result = await response.json();

            if (!response.ok) {

                message.textContent =
                    result.message || "Unable to change password.";

                return;

            }

            message.style.color = "#39ff78";
            message.textContent = "Password updated successfully.";

            document.getElementById("current-password").value = "";
            document.getElementById("new-password").value = "";
            document.getElementById("confirm-new-password").value = "";

        } catch (error) {

            console.error(error);
            message.textContent = "Something went wrong.";

        } finally {

            changePasswordBtn.disabled = false;

        }

    });


    // ==========================================
    // 5. RESET PROGRESS
    // ==========================================

    const resetBtn = document.getElementById("reset-btn");

    resetBtn.addEventListener("click", async function () {

        const confirmReset = confirm(
            "Are you sure you want to reset your progress?"
        );

        if (!confirmReset) return;

        try {

            const response = await fetch("/api/reset-progress", {
                method: "POST"
            });

            const result = await response.json();

            if (!response.ok) {

                alert(result.message || "Could not reset progress.");
                return;

            }

            localStorage.removeItem("highestUnlocked");

            alert("Your progress has been reset.");

            loadSettings();

        } catch (error) {

            console.error(error);
            alert("Something went wrong.");

        }

    });


    // ==========================================
    // 6. DELETE ACCOUNT
    // ==========================================

    const deleteBtn = document.getElementById("delete-btn");

    deleteBtn.addEventListener("click", async function () {

        const confirmation = confirm(
            "Are you sure you want to permanently delete your account?"
        );

        if (!confirmation) return;

        const password = prompt("Enter your current password:");

        if (password === null) return;

        if (!password.trim()) {

            alert("Password cannot be empty.");
            return;

        }

        try {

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

            if (!response.ok) {

                alert(result.message || "Account deletion failed.");
                return;

            }

            alert("Your account has been deleted.");

            window.location.href = "/";

        } catch (error) {

            console.error(error);
            alert("Something went wrong.");

        }

    });


    // ==========================================
    // 7. LOG OUT
    // ==========================================

    const logoutBtn = document.getElementById("logout-btn");

    logoutBtn.addEventListener("click", async function () {

        try {

            const response = await fetch("/logout", {
                method: "POST"
            });

            if (response.ok) {

                window.location.href = "/";

            } else {

                alert("Logout failed.");

            }

        } catch (error) {

            console.error(error);
            alert("Something went wrong.");

        }

    });

});
