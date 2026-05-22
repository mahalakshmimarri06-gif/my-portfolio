document.getElementById('contactForm')?.addEventListener('submit', function(event) {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name.length < 3) {
        alert("Please enter a name with at least 3 characters.");
        event.preventDefault();
    } else if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        event.preventDefault();
    } else {
        alert("Thank you! Your message has been sent.");
    }
});