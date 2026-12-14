
// Doctor Search
const doctorSearch = document.getElementById("doctorSearch");
const doctorCards = document.querySelectorAll(".doctor-card");
const noDoctors = document.getElementById("noDoctors");

doctorSearch.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase().trim();
    let visibleCount = 0;

    doctorCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const specialty = card.dataset.specialty.toLowerCase();

        const matches =
            name.includes(searchValue) ||
            specialty.includes(searchValue);

        card.style.display = matches ? "block" : "none";

        if (matches) visibleCount++;
    });

    noDoctors.hidden = visibleCount !== 0;
});


// Select Doctor from Doctor Card
const doctorButtons = document.querySelectorAll(".doctor-btn");
const doctorSelect = document.getElementById("doctorSelect");

doctorButtons.forEach(button => {
    button.addEventListener("click", function () {
        doctorSelect.value = this.dataset.doctor;

        document.getElementById("appointment").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Set minimum appointment date to today
const appointmentDate = document.getElementById("appointmentDate");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

appointmentDate.min = localDate;


// Appointment Booking
const appointmentForm = document.getElementById("appointmentForm");
const confirmation = document.getElementById("confirmation");
const confirmationDetails = document.getElementById("confirmationDetails");
const newBooking = document.getElementById("newBooking");

appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const email = document.getElementById("patientEmail").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();
    const doctor = doctorSelect.value;
    const date = appointmentDate.value;
    const time = document.getElementById("appointmentTime").value;
    const message = document.getElementById("patientMessage").value.trim();

    // Check phone number
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Check appointment date
    if (date < localDate) {
        alert("Please select today or a future date.");
        return;
    }

    const appointment = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        doctor: doctor,
        date: date,
        time: time,
        message: message
    };

    // Save appointment in browser
    try {
        const appointments = JSON.parse(
            localStorage.getItem("carePlusAppointments") || "[]"
        );

        appointments.push(appointment);

        localStorage.setItem(
            "carePlusAppointments",
            JSON.stringify(appointments)
        );
    } catch (error) {
        alert("Unable to save appointment in this browser.");
        return;
    }

    // Display confirmation
    confirmationDetails.textContent =
        "Patient: " + name +
        "\nDoctor: " + doctor +
        "\nDate: " + date +
        "\nTime: " + time +
        "\nEmail: " + email +
        "\n\nYour appointment request has been saved in this browser.";

    appointmentForm.hidden = true;
    confirmation.hidden = false;

    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// Book Another Appointment
newBooking.addEventListener("click", function () {
    appointmentForm.reset();

    appointmentDate.min = localDate;

    confirmation.hidden = true;
    appointmentForm.hidden = false;
});
