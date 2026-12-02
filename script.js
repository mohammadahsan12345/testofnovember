
function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

function showMessage(carName) {
    alert("You selected " + carName +
          ". Thank you for your interest!");
}

function sendMessage(event) {
    event.preventDefault();

    alert("Thank you! Your message has been received.");

    event.target.reset();
}
