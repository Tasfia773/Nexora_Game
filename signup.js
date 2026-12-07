
// PASSWORD VISIBILITY
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const confirmPassword = document.getElementById("confirm-password");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁";
    }
});

toggleConfirmPassword.addEventListener("click", function () {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        toggleConfirmPassword.textContent = "🙈";
    } else {
        confirmPassword.type = "password";
        toggleConfirmPassword.textContent = "👁";
    }
});

// SIGNUP VALIDATION
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    let isValid = true;

    function showError(inputId, message) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(inputId + "-error");

        if (input.value.trim() === "") {
            error.textContent = message;
            input.classList.add("invalid");
            isValid = false;
        } else {
            error.textContent = "";
            input.classList.remove("invalid");
        }
    }

    // EMPTY FIELD CHECK
    showError("first-name", "First name is required.");
    showError("last-name", "Last name is required.");
    showError("username", "Username is required.");
    showError("email", "Email is required.");
    showError("phone", "Phone number is required.");
    showError("password", "Password is required.");
    showError("confirm-password", "Please confirm your password.");

    // EMAIL VALIDATION
    const email = document.getElementById("email");
    const emailError = document.getElementById("email-error");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() !== "") {
        if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            email.classList.add("invalid");
            isValid = false;
        }
    }

    // PHONE VALIDATION
    const phone = document.getElementById("phone");
    const phoneError = document.getElementById("phone-error");

    if (phone.value.trim() !== "") {
        if (!/^\d{11}$/.test(phone.value.trim())) {
            phoneError.textContent = "Phone number must contain exactly 11 digits.";
            phone.classList.add("invalid");
            isValid = false;
        }
    }

    // PASSWORD VALIDATION
    if (password.value !== "") {
        let passwordError = "";

        if (password.value.length < 8) {
            passwordError = "Password must be at least 8 characters.";
        } else if (!/[a-zA-Z]/.test(password.value)) {
            passwordError = "Password must contain at least one letter.";
        } else if (!/[0-9]/.test(password.value)) {
            passwordError = "Password must contain at least one number.";
        } else if (!/[^a-zA-Z0-9]/.test(password.value)) {
            passwordError = "Password must contain a special character.";
        }

        if (passwordError !== "") {
            document.getElementById("password-error").textContent = passwordError;
            password.classList.add("invalid");
            isValid = false;
        }
    }

    // CONFIRM PASSWORD
    if (confirmPassword.value !== "" && password.value !== "") {
        if (password.value !== confirmPassword.value) {
            document.getElementById("confirm-password-error").textContent =
                "Passwords do not match.";

            confirmPassword.classList.add("invalid");
            isValid = false;
        }
    }

    // SEND DATA TO BACKEND
    // SEND DATA TO BACKEND
if (isValid) {
    try {
        const response = await fetch("/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                firstname: document.getElementById("first-name").value.trim(),
                lastname: document.getElementById("last-name").value.trim(),
                username: document.getElementById("username").value.trim(),
                email: email.value.trim(),
                phone: phone.value.trim(),
                password: password.value
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Account created successfully!");
            window.location.href = "/login";
        } else {
            alert(data.message);
        }

    } catch (err) {
        console.log(err);
        alert("Something went wrong. Please try again.");
    }
}
});
