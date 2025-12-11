document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const msg  = document.getElementById("contactMsg");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); 

        let name    = document.getElementById("c_name").value.trim();
        let email   = document.getElementById("c_email").value.trim();
        let number  = document.getElementById("c_number").value.trim();
        let message = document.getElementById("c_message").value.trim();

        
        if (!name || !email || !number || !message) {
            msg.textContent = "All fields must be filled!";
            msg.style.color = "red";
            return;
        }

        
        msg.textContent = "Message sent successfully!";
        msg.style.color = "green";

        
        form.reset();
    });
});
