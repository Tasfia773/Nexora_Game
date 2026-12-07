const loginForm = document.getElementById("login-form");

const username = document.getElementById("username");
const password = document.getElementById("password");

const usernameError = document.getElementById("username-error");
const passwordError = document.getElementById("password-error");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const usernameValue = username.value.trim();
    const passwordValue = password.value;

    if (usernameValue === "") {
        usernameError.textContent = "Username is required.";
        return;
    }

    if (passwordValue === "") {
        passwordError.textContent = "Password is required.";
        return;
    }

    try {
        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: usernameValue,
                password: passwordValue
            })
        });

        const data = await response.json();

        if (response.ok) {
            window.location.href = "/";
        } else {
            passwordError.textContent = data.message;
        }

    } catch (err) {
        console.error("LOGIN ERROR:", err);
        alert("Something went wrong. Please try again.");
    }
});
// SHOW / HIDE PASSWORD

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } 
    else {
        password.type = "password";
        togglePassword.textContent = "👁";
    }

});