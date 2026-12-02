// HAMBURGER NAVIGATION

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        // OPEN AND CLOSE MENU
        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // CLOSE MENU AFTER CLICKING A LINK
        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }

    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});


/* =================================
   DTDC WELLNESS WHATSAPP ENQUIRY
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const enquiryForm = document.getElementById("enquiryForm");

    // Only run on the enquiry page
    if (!enquiryForm) return;

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Replace with DTDC's actual WhatsApp number.
        // Include country code, without + or spaces.
        const dtdcWhatsAppNumber = "917876120147";

        // Get form details
        const name = document.getElementById("name").value.trim();
        const whatsapp = document.getElementById("whatsapp").value.trim();
        const email = document.getElementById("email").value.trim();
        const country = document.getElementById("country").value.trim();

        const adults = document.getElementById("adults").value;
        const children = document.getElementById("children").value || "0";
        const days = document.getElementById("days").value;

        const month = document.getElementById("month").value;
        const year = document.getElementById("year").value;

        const requirements =
            document.getElementById("requirements").value.trim() || "None";

        // Prepare WhatsApp message
        const message = `
*NEW WELLNESS TOURISM ENQUIRY*

*Name:* ${name}
*WhatsApp Number:* ${whatsapp}
*Email:* ${email}
*Country:* ${country}

*Number of Adults:* ${adults}
*Number of Children:* ${children}

*Duration:* ${days} Days
*Travel Month:* ${month}
*Travel Year:* ${year}

*Special Requirements:* ${requirements}

Interested in DTDC Sikkim Wellness Tourism Package.
        `;

        // Encode message for WhatsApp
        const encodedMessage = encodeURIComponent(message);

        // Create WhatsApp link
        const whatsappURL =
            `https://wa.me/${dtdcWhatsAppNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

    });

});

// POPULATE TRAVEL YEAR DROPDOWN
document.addEventListener("DOMContentLoaded", function () {

    const yearDropdown = document.getElementById("year");

    if (!yearDropdown) return;

    for (let year = 2026; year <= 2035; year++) {
        const option = document.createElement("option");

        option.value = year;
        option.textContent = year;

        yearDropdown.appendChild(option);
    }

});
