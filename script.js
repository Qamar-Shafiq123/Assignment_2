const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");

const firstName = document.getElementById("first_name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm_password");
const country = document.getElementById("country");
const terms = document.getElementById("terms");

function showError(id, message) {
    const div = document.getElementById(id);
    div.textContent = message;
    div.classList.add("error");
}

function clearError(id) {
    const div = document.getElementById(id);
    div.textContent = "";
    div.classList.remove("error");
}

function validateForm() {
    let valid = true;

    if (firstName.value.length < 5) {
        showError("firstNameError", "First Name must be at least 5 characters");
        valid = false;
    } else {
        clearError("firstNameError");
    }

    if (!email.value.includes("@")) {
        showError("emailError", "Email must contain @");
        valid = false;
    } else {
        clearError("emailError");
    }

    const upperCase = /[A-Z]/;
    if (password.value.length < 8 || !upperCase.test(password.value)) {
        showError("passwordError", "Password must be 8 characters & one uppercase letter");
        valid = false;
    } else {
        clearError("passwordError");
    }

    if (confirmPassword.value !== password.value) {
        showError("confirmPasswordError", "Passwords do not match");
        valid = false;
    } else {
        clearError("confirmPasswordError");
    }

    const genderSelected = document.querySelector('input[name="gender"]:checked');
    if (!genderSelected) {
        showError("genderError", "Please select gender");
        valid = false;
    } else {
        clearError("genderError");
    }

    if (country.value === "") {
        showError("countryError", "Please select country");
        valid = false;
    } else {
        clearError("countryError");
    }

    if (!terms.checked) {
        showError("termsError", "You must accept terms");
        valid = false;
    } else {
        clearError("termsError");
    }

    submitBtn.disabled = !valid;
    return valid;
}

form.addEventListener("input", validateForm);

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    const summary = document.createElement("div");
    summary.classList.add("summary");

    const gender = document.querySelector('input[name="gender"]:checked').value;

    summary.innerHTML = `
        <h3>Registration Successful</h3>
        <p><strong>Name:</strong> ${firstName.value}</p>
        <p><strong>Email:</strong> ${email.value}</p>
        <p><strong>Country:</strong> ${country.value}</p>
        <p><strong>Gender:</strong> ${gender}</p>
    `;

    document.getElementById("result").appendChild(summary);
    form.reset();
    submitBtn.disabled = true;
});
