document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    // Simple JS validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    let msg = '';
    if (!name || !email || !message) {
        msg = "Please fill out all fields.";
    } else if (!validateEmail(email)) {
        msg = "Please enter a valid email address.";
    } else {
        msg = "Thank you! Your message has been sent.";
        this.reset();
    }
    document.getElementById('formMsg').textContent = msg;
});
function validateEmail(email) {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


document.querySelectorAll('#services a').forEach(link => {
    link.addEventListener('click', function (event) {
        event.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        document.querySelectorAll('.projects-section').forEach(section => {
            section.style.display = section.id === targetId ? 'block' : 'none';
        });
        // Optionally scroll to the projects section
        document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});
