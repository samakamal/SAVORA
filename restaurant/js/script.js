
// ====================================
// 1. LOADING ANIMATION
// ====================================

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("done");
    }, 650);
});


// ====================================
// 2. MOBILE NAVIGATION
// ====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close navbar after clicking a link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// ====================================
// 3. SCROLL REVEAL ANIMATIONS
// ====================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ====================================
// 4. MENU FILTERING
// ====================================

const filterButtons = document.querySelectorAll(".filter");

const dishCards = document.querySelectorAll(".dish-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons

        filterButtons.forEach(item => {

            item.classList.remove("active");

        });

        // Activate selected button

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Show or hide food cards

        dishCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// ====================================
// 5. RESERVATION FORM
// ====================================

const bookingForm = document.getElementById("bookingForm");

const feedback = document.getElementById("formFeedback");

const dateInput = document.getElementById("bookingDate");


// Prevent selecting a past date

if (dateInput) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;

}


// Handle form submission

bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!bookingForm.reportValidity()) {
        return;
    }

    const customerName = document
        .getElementById("guestName")
        .value.trim();

    feedback.textContent =
        `Thank you, ${customerName}! Your demo reservation request is ready. Connect a booking service to receive real requests.`;

    feedback.classList.add("success");

});
