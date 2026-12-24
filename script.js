// ===== MOBILE NAVIGATION =====

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// ===== CONTACT FORM =====

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please fill in all the fields.";
        return;
    }

    const contactData = {
        name,
        email,
        subject,
        message
    };

    try {
        const response = await fetch("https://personal-portfolio-7ppl.onrender.com/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (response.ok) {
            formStatus.textContent = "Your message has been submitted successfully!";
            formStatus.style.color = "green";
            contactForm.reset();
        } else {
            throw new Error(result.message || "Submission failed");
        }

    } catch (error) {
        formStatus.textContent =
            "Unable to send your message. Please try again later.";
        formStatus.style.color = "red";
        console.error("Contact form error:", error);
    }
});


// ===== FOOTER YEAR =====

const footer = document.querySelector("footer p");

footer.textContent = `© ${new Date().getFullYear()} Nethravathi. All Rights Reserved.`;