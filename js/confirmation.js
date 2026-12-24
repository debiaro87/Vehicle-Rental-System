
// Retrieve booking information
const bookingData = JSON.parse(
    localStorage.getItem("currentBooking")
);

const bookingReference = document.getElementById("bookingReference");
const confirmationDetails = document.getElementById("confirmationDetails");

// Check whether booking information exists
if (bookingData) {

    bookingReference.textContent = bookingData.reference;

    confirmationDetails.innerHTML = `
        <div class="confirmation-row">
            <span>Customer Name</span>
            <strong>${bookingData.customerName}</strong>
        </div>

        <div class="confirmation-row">
            <span>Email Address</span>
            <strong>${bookingData.customerEmail}</strong>
        </div>

        <div class="confirmation-row">
            <span>Phone Number</span>
            <strong>${bookingData.customerPhone}</strong>
        </div>

        <div class="confirmation-row">
            <span>Vehicle</span>
            <strong>${bookingData.vehicleName}</strong>
        </div>

        <div class="confirmation-row">
            <span>Pickup Location</span>
            <strong>${bookingData.pickupLocation}</strong>
        </div>

        <div class="confirmation-row">
            <span>Pickup Date</span>
            <strong>${bookingData.pickupDate}</strong>
        </div>

        <div class="confirmation-row">
            <span>Return Date</span>
            <strong>${bookingData.returnDate}</strong>
        </div>

        <div class="confirmation-row">
            <span>Rental Duration</span>
            <strong>${bookingData.rentalDays} days</strong>
        </div>

        <div class="confirmation-row confirmation-total">
            <span>Estimated Total</span>
            <strong>ETB ${bookingData.totalPrice.toLocaleString()}</strong>
        </div>
    `;

} else {

    bookingReference.textContent = "No booking found";

    confirmationDetails.innerHTML = `
        <p>No booking information is available.</p>
        <a href="vehicles.html">Choose a vehicle</a>
    `;

}
