
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            navigation.classList.toggle("show");
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("show");
            });
        });
    }


    
// FLAVOUR MULTISELECT DROPDOWN

const allFlavours = document.getElementById("allFlavours");

const flavourDropdown = document.getElementById("flavourDropdown");

const flavourSummary = document.getElementById("flavourSummary");

const flavourCheckboxes = document.querySelectorAll(
    'input[name="flavours"]'
);

const flavourError = document.getElementById("flavourError");

function updateFlavourSelection() {

    const selected = Array.from(flavourCheckboxes)
        .filter(item => item.checked)
        .map(item => item.value);

    const allSelected = selected.length === flavourCheckboxes.length;

    allFlavours.checked = allSelected;

    if (allSelected) {
        flavourSummary.textContent = "All Flavours";
    } else if (selected.length > 0) {
        flavourSummary.textContent =
            selected.length + " flavours selected";
    } else {
        flavourSummary.textContent = "Select flavours of interest";
    }

    if (selected.length > 0) {
        flavourError.classList.remove("show");
    }
}

allFlavours.addEventListener("change", function () {

    flavourCheckboxes.forEach(item => {
        item.checked = allFlavours.checked;
    });

    updateFlavourSelection();

});

flavourCheckboxes.forEach(item => {

    item.addEventListener("change", updateFlavourSelection);

});

document.addEventListener("click", function (event) {

    if (!flavourDropdown.contains(event.target)) {
        flavourDropdown.removeAttribute("open");
    }

});


    // WHATSAPP FORM SUBMISSION
    const bulkForm = document.getElementById("bulkForm");

    bulkForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Replace this with your actual WhatsApp business number.
        // Use country code + number, without + or spaces.
        const businessWhatsAppNumber = "91XXXXXXXXXX";

        if (businessWhatsAppNumber.includes("X")) {
            alert("Please add your Desi Crops WhatsApp number in bulk-enquiry.js first.");
            return;
        }

        // Validate flavours
        const selectedFlavours = Array.from(flavourCheckboxes)
            .filter(function (checkbox) {
                return checkbox.checked;
            })
            .map(function (checkbox) {
                return checkbox.value;
            });

        if (selectedFlavours.length === 0) {
            flavourError.classList.add("show");
            document.querySelector(".flavor-field").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
            return;
        }

        flavourError.classList.remove("show");

        // Get form values
        const fullName = document.getElementById("fullName").value.trim();
        const businessName = document.getElementById("businessName").value.trim();
        const inquiryType = document.getElementById("inquiryType").value;
        const city = document.getElementById("city").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const quantity = document.getElementById("quantity").value;
        const message = document.getElementById("message").value.trim();

        // Prepare WhatsApp message
        const whatsappMessage = `
*NEW BULK ENQUIRY – DESI CROPS*

*Contact Details*
Full Name: ${fullName}
Business Name: ${businessName}
Inquiry Type: ${inquiryType}
City: ${city}

*Contact Information*
Mobile / WhatsApp: ${phone}
Email: ${email}

*Flavours of Interest*
${selectedFlavours.join(", ")}

*Approximate Quantity*
${quantity}

*Message*
${message || "Not provided"}

----------------------------
Enquiry received from Desi Crops website.
        `.trim();

        const whatsappURL =
            "https://wa.me/" +
            businessWhatsAppNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

});
