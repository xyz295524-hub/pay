function login() {
    let user = document.getElementById("username").value;

    if (user.trim() === "") {
        alert("Please enter username");
        return;
    }

    sessionStorage.setItem("username", user);
    window.location.href = "dashboard.html";
}
