// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// Contact form validation
const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(event){

event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const phone = document.getElementById("phone").value.trim();
const message = document.getElementById("message").value.trim();

const formMessage = document.getElementById("formMessage");

if(name === "" || email === "" || phone === "" || message === ""){

formMessage.style.color = "red";
formMessage.textContent = "Please fill in all fields.";

return;

}

formMessage.style.color = "green";
formMessage.textContent = "Your message has been sent successfully!";

form.reset();

});

}