
// ======================================
// UniConnect - Complete Login & Register
// ======================================

// Get saved student account
function getStudentAccount() {
    try {
        return JSON.parse(localStorage.getItem("studentAccount"));
    } catch (error) {
        return null;
    }
}

// ======================================
// REGISTRATION SYSTEM
// ======================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters!");
            return;
        }

        const existingAccount = getStudentAccount();

        if (existingAccount && existingAccount.email === email) {
            alert("This email is already registered. Please login.");
            return;
        }

        const student = {
            name: name,
            studentId: studentId,
            email: email,
            password: password,
            phone: "",
            city: ""
        };

        localStorage.setItem("studentAccount", JSON.stringify(student));

        alert("Account created successfully! Please login.");

        window.location.href = "index.html";
    });
}


// ======================================
// LOGIN SYSTEM
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const student = getStudentAccount();

        if (!student) {
            alert("No account found! Please register first.");
            return;
        }

        if (student.email === email && student.password === password) {

            const loggedInStudent = {
                name: student.name,
                studentId: student.studentId,
                email: student.email,
                phone: student.phone || "",
                city: student.city || ""
            };

            localStorage.setItem(
                "loggedInStudent",
                JSON.stringify(loggedInStudent)
            );

            alert("Login successful! Welcome " + student.name);

            window.location.href = "dashboard.html";

        } else {
            alert("Invalid email or password!");
        }
    });
}


// ======================================
// LOGOUT SYSTEM
// ======================================

function logoutStudent() {

    localStorage.removeItem("loggedInStudent");

    window.location.href = "index.html";
}


// ======================================
// PROTECTED PAGE CHECK
// Add class protected-page to body
// on pages that require login.
// ======================================

if (document.body.classList.contains("protected-page")) {

    if (!localStorage.getItem("loggedInStudent")) {
        window.location.href = "index.html";
    }
}


// ======================================
// SHOW STUDENT INFORMATION
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    let student;

    try {
        student = JSON.parse(localStorage.getItem("loggedInStudent"));
    } catch (error) {
        student = null;
    }

    if (!student) return;

    const nameElements = [
        "dashboardStudentName",
        "profileTopName",
        "profileStudentName",
        "personalName"
    ];

    nameElements.forEach(function(id) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = student.name;
        }
    });

    const emailElement = document.getElementById("profileStudentEmail");

    if (emailElement) {
        emailElement.textContent = student.email;
    }
});
