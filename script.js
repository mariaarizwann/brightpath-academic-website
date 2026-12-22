
// Interactive button
function showMessage() {
    alert("Welcome to BrightPath! Explore our academic services.");
}

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.innerHTML = "Please fill in all fields.";
        formMessage.style.color = "red";
    }
    else {
        formMessage.innerHTML = "Thank you, " + name + "! Your message has been received.";
        formMessage.style.color = "green";

        document.getElementById("contactForm").reset();
    }

});
