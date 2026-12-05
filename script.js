
// MENU RESPONSIVE
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// FERMER LE MENU APRES UN CLIC
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// ANNEE AUTOMATIQUE
document.getElementById("year").textContent =
    new Date().getFullYear();

// FORMULAIRE DE CONTACT
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formMessage.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    // Ouvre le logiciel de messagerie de l'utilisateur.
    const destination = "issanouhou07@gmail.com";

    const body = `Nom : ${name}
Email : ${email}

Message :
${message}`;

    const mailto = `mailto:${destination}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formMessage.textContent = "Ouverture de votre logiciel de messagerie...";

    window.location.href = mailto;
});
