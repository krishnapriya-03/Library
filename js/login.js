function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please Sign Up first");
        return;
    }

    if (email === user.email && password === user.password) {
        alert("Login Successful!");
        window.location.href = "landing.html";
    } else {
        alert("Invalid Email or Password");
    }
}