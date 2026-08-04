function enterWebsite() {
    const name = document.getElementById("nameInput").value.trim();

    if (name === "") {
        alert("Please enter your name ❤️");
        return;
    }

    localStorage.setItem("visitorName", name);

    window.location.href = "index.html";
}