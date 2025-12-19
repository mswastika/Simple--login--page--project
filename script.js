function validateForm(event) {
    event.preventDefault();

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Username and Password must not be empty!");
        return false;
    } 
    else if (password.length < 6) {
        alert("Password must be at least 6 characters long!");
        return false;
    }
    else {
        // Save login status
        localStorage.setItem("loggedIn", "true");
        // Redirect to home page
        window.location.href = "home.html";
    }
}

// Logout function
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

// Page protection (home.html check)
window.onload = function() {
    if (window.location.pathname.includes("home.html")) {
        if (localStorage.getItem("loggedIn") !== "true") {
            window.location.href = "index.html";
        }
    }
};
