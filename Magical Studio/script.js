// =====================================================
// MAGICAL STUDIO
// Basic JavaScript Functionality
// =====================================================


// 1. RUN CODE AFTER THE PAGE LOADS

document.addEventListener("DOMContentLoaded", function () {


    // 2. AUTOMATIC COPYRIGHT YEAR

    const year = document.getElementById("year");

    year.textContent = new Date().getFullYear();


    // 3. CLOSE MOBILE NAVIGATION AFTER CLICKING A LINK

    const menu = document.getElementById("mainMenu");

    const menuLinks = menu.querySelectorAll(".nav-link, .navbar-nav .btn");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                window.innerWidth < 992 &&
                menu.classList.contains("show")
            ) {

                bootstrap.Collapse
                    .getOrCreateInstance(menu)
                    .hide();

            }

        });

    });


    // 4. APPOINTMENT FORM MESSAGE

    const bookingForm = document.getElementById("bookingForm");

    const formMessage = document.getElementById("formMessage");

    bookingForm.addEventListener("submit", function (event) {

        // Prevent the browser from reloading the page.
        event.preventDefault();

        formMessage.textContent =
            "Thank you! Your demo form was submitted, but no booking has been sent. Connect a booking service to receive requests.";

        formMessage.classList.add("form-message-success");

    });


    // 5. PREVENT PAST EVENT DATES

    const eventDate = document.getElementById("eventDate");

    const today = new Date();

    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    eventDate.min = localDate;


});

// =========================================
// BACK TO TOP BUTTON
// =========================================

const backToTopButton = document.getElementById("backToTop");

// Show button after scrolling down

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTopButton.classList.add("show");

    } else {

        backToTopButton.classList.remove("show");

    }

});

// Scroll smoothly to the top when clicked

backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});