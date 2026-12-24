
// Get the selected vehicle ID from the URL
const urlParams = new URLSearchParams(window.location.search);
const vehicleId = Number(urlParams.get("vehicle"));

// Vehicle information
const vehicles = [
    {
        id: 1,
        name: "Toyota Land Cruiser",
        category: "SUV",
        price: 8500,
        seats: 7,
        transmission: "Automatic",
        fuel: "Diesel",
        image: "assets/images/land-cruiser.jpg"
    },
    {
        id: 2,
        name: "Toyota Corolla",
        category: "Sedan",
        price: 3500,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        image: "assets/images/corolla.jpg"
    },
    {
        id: 3,
        name: "Hyundai Tucson",
        category: "SUV",
        price: 5500,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        image: "assets/images/tucson.jpg"
    },
    {
        id: 4,
        name: "Toyota Yaris",
        category: "Economy",
        price: 2800,
        seats: 5,
        transmission: "Manual",
        fuel: "Petrol",
        image: "assets/images/yaris.jpg"
    },
    {
        id: 5,
        name: "Toyota Hilux",
        category: "SUV",
        price: 6500,
        seats: 5,
        transmission: "Manual",
        fuel: "Diesel",
        image: "assets/images/hilux.jpg"
    },
    {
        id: 6,
        name: "Hyundai Elantra",
        category: "Sedan",
        price: 4000,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        image: "assets/images/elantra.jpg"
    }
];

// Find the selected vehicle
const selectedVehicle = vehicles.find(vehicle => vehicle.id === vehicleId);

// Get the HTML container
const selectedVehicleContainer = document.getElementById("selectedVehicle");


 
// Display selected vehicle
if (selectedVehicle) {

    if ([1, 2, 3].includes(selectedVehicle.id)) {

        selectedVehicleContainer.innerHTML = `
            <div class="vehicle-viewer" id="vehicleViewer">

                <div class="viewer-image-container">
                <div class="viewer-loading" id="viewerLoading">
    <div class="viewer-spinner"></div>
    <p>Preparing 360° view...</p>
</div>
                    <img
                        id="vehicle360Image"
                        src="assets/images/land-cruiser-360/land-cruiser-01.jpg"
                        alt="${selectedVehicle.name} 360 degree view"
                        draggable="false"
                    >

                    <button type="button" class="viewer-arrow viewer-prev" id="viewerPrev">
                        &#10094;
                    </button>

                    <button type="button" class="viewer-arrow viewer-next" id="viewerNext">
                        &#10095;
                    </button>

                    <div class="viewer-hint">
                        Drag left or right to rotate 360°
                    </div>

                    <div class="viewer-counter" id="viewerCounter">
                        1 / 12
                    </div>
                </div>

            </div>

            <div class="booking-vehicle-info">

                <span class="vehicle-category">
                    ${selectedVehicle.category}
                </span>

                <h3>${selectedVehicle.name}</h3>

                <p>
                    ${selectedVehicle.seats} Seats |
                    ${selectedVehicle.transmission} |
                    ${selectedVehicle.fuel}
                </p>

                <div class="booking-price">
                    ETB ${selectedVehicle.price.toLocaleString()}
                    <small>/ day</small>
                </div>

            </div>
        `;

    } else {

        selectedVehicleContainer.innerHTML = `
            <img
                src="${selectedVehicle.image}"
                alt="${selectedVehicle.name}"
                class="booking-vehicle-image"
            >

            <div class="booking-vehicle-info">

                <span class="vehicle-category">
                    ${selectedVehicle.category}
                </span>

                <h3>${selectedVehicle.name}</h3>

                <p>
                    ${selectedVehicle.seats} Seats |
                    ${selectedVehicle.transmission} |
                    ${selectedVehicle.fuel}
                </p>

                <div class="booking-price">
                    ETB ${selectedVehicle.price.toLocaleString()}
                    <small>/ day</small>
                </div>

            </div>
        `;
    }

} else {

    selectedVehicleContainer.innerHTML = `
        <p>
            No vehicle selected. Please return to the
            <a href="vehicles.html">vehicle listing page</a>
            and choose a vehicle.
        </p>
    `;
}

// =====================================
// 360 DEGREE VEHICLE ROTATION
// =====================================

const vehicle360Folders = {
    1: "land-cruiser-360",
    2: "toyota-corolla-360-frames",
    3: "hyundai-tucson-360-frames"
};

const vehicle360Prefixes = {
    1: "land-cruiser",
    2: "toyota-corolla",
    3: "hyundai-tucson"
};

if (selectedVehicle && vehicle360Folders[selectedVehicle.id]) {

    const viewerImage = document.getElementById("vehicle360Image");
    const viewerPrev = document.getElementById("viewerPrev");
    const viewerNext = document.getElementById("viewerNext");
    const viewerCounter = document.getElementById("viewerCounter");
    const viewerLoading = document.getElementById("viewerLoading");

    let currentFrame = 1;
    let startX = 0;
    let lastStep = 0;
    let isDragging = false;

    const totalFrames = 12;
    const folder = vehicle360Folders[selectedVehicle.id];
    const prefix = vehicle360Prefixes[selectedVehicle.id];
// Preload all 360-degree vehicle frames
for (let i = 1; i <= totalFrames; i++) {
    const frameNumber = String(i).padStart(2, "0");
    const image = new Image();

    image.src = `assets/images/${folder}/${prefix}-${frameNumber}.jpg`;
}
    
function showVehicleFrame() {
    const frameNumber = String(currentFrame).padStart(2, "0");

    viewerLoading.style.display = "flex";

    viewerImage.onload = function () {
    viewerLoading.style.display = "none";
    viewerImage.style.display = "block";

    const errorMessage = document.getElementById("viewerError");

    if (errorMessage) {
        errorMessage.style.display = "none";
    }
};

    
viewerImage.onerror = function () {
    viewerLoading.style.display = "none";

    viewerImage.style.display = "none";

    const viewerContainer = document.querySelector(".viewer-image-container");

    let errorMessage = document.getElementById("viewerError");

    if (!errorMessage) {
        errorMessage = document.createElement("div");
        errorMessage.id = "viewerError";
        errorMessage.className = "viewer-error";
        viewerContainer.appendChild(errorMessage);
    }

    errorMessage.textContent =
        "Unable to load this vehicle image. Please try again later.";

    errorMessage.style.display = "flex";

    console.error("Unable to load vehicle frame:", viewerImage.src);
};


    viewerImage.src =
        `assets/images/${folder}/${prefix}-${frameNumber}.jpg`;

    viewerCounter.textContent = `${currentFrame} / ${totalFrames}`;
}

    function rotateVehicle(direction) {

        currentFrame += direction;

        if (currentFrame > totalFrames) currentFrame = 1;
        if (currentFrame < 1) currentFrame = totalFrames;

        showVehicleFrame();
    }

    viewerNext.addEventListener("click", () => rotateVehicle(1));
    viewerPrev.addEventListener("click", () => rotateVehicle(-1));

    viewerImage.addEventListener("pointerdown", function(event) {
        isDragging = true;
        startX = event.clientX;
        lastStep = 0;
        viewerImage.setPointerCapture(event.pointerId);
    });

    viewerImage.addEventListener("pointermove", function(event) {

        if (!isDragging) return;

        const distance = event.clientX - startX;
        const currentStep = Math.trunc(distance / 20);

        if (currentStep !== lastStep) {
            const direction = currentStep > lastStep ? -1 : 1;
            rotateVehicle(direction);
            lastStep = currentStep;
        }
    });

    function stopDragging() {
        isDragging = false;
    }

    viewerImage.addEventListener("pointerup", stopDragging);
    viewerImage.addEventListener("pointercancel", stopDragging);

    // Display the first frame
    showVehicleFrame();
}


// Rental price calculation

const pickupDateInput = document.getElementById("pickupDate");
const returnDateInput = document.getElementById("returnDate");

const dailyPriceElement = document.getElementById("dailyPrice");
const rentalDaysElement = document.getElementById("rentalDays");
const totalPriceElement = document.getElementById("totalPrice");

// Display daily vehicle price
if (selectedVehicle) {
    dailyPriceElement.textContent =
        `ETB ${selectedVehicle.price.toLocaleString()}`;
}

// Calculate rental duration and total price
function calculateRentalCost() {
    const pickupDate = pickupDateInput.value;
    const returnDate = returnDateInput.value;

    if (!pickupDate || !returnDate) {
        rentalDaysElement.textContent = "0 days";
        totalPriceElement.textContent = "ETB 0";
        return;
    }

    const startDate = new Date(pickupDate + "T00:00:00");
    const endDate = new Date(returnDate + "T00:00:00");

    const difference = endDate - startDate;
    const days = difference / (1000 * 60 * 60 * 24);

    if (days <= 0) {
        rentalDaysElement.textContent = "Invalid dates";
        totalPriceElement.textContent = "ETB 0";
        return;
    }

    const total = days * selectedVehicle.price;

    rentalDaysElement.textContent =
        `${days} ${days === 1 ? "day" : "days"}`;

    totalPriceElement.textContent =
        `ETB ${total.toLocaleString()}`;
}

// Listen for date changes
pickupDateInput.addEventListener("change", calculateRentalCost);
returnDateInput.addEventListener("change", calculateRentalCost);

// Set today's date as the earliest available pickup date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

pickupDateInput.min = localToday;
returnDateInput.min = localToday;

// Return date must be after pickup date
pickupDateInput.addEventListener("change", function () {
    returnDateInput.min = this.value;

    if (returnDateInput.value && returnDateInput.value <= this.value) {
        returnDateInput.value = "";
        calculateRentalCost();
    }
});

// Booking form validation
const bookingForm = document.getElementById("bookingForm");


bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();
    const customerEmail = document.getElementById("customerEmail").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();
    const pickupLocation = document.getElementById("pickupLocation").value.trim();

    const pickupDate = pickupDateInput.value;
    const returnDate = returnDateInput.value;

    // Check selected vehicle
    if (!selectedVehicle) {
        alert("Please select a vehicle first.");
        return;
    }

    // Check empty fields
    if (
        !customerName ||
        !customerEmail ||
        !customerPhone ||
        !pickupLocation ||
        !pickupDate ||
        !returnDate
    ) {
        alert("Please complete all booking fields.");
        return;
    }

    // Validate dates
    if (returnDate <= pickupDate) {
        alert("Return date must be after pickup date.");
        return;
    }

    // Calculate rental duration
    const startDate = new Date(pickupDate + "T00:00:00");
    const endDate = new Date(returnDate + "T00:00:00");

    const rentalDays = Math.round(
        (endDate - startDate) / 86400000
    );

    const totalPrice = rentalDays * selectedVehicle.price;

    // Create booking information
    const bookingData = {
        reference: "VR-" + Date.now().toString().slice(-8),
        customerName: customerName,
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        pickupLocation: pickupLocation,
        vehicleName: selectedVehicle.name,
        vehicleId: selectedVehicle.id,
        pickupDate: pickupDate,
        returnDate: returnDate,
        rentalDays: rentalDays,
        dailyPrice: selectedVehicle.price,
        totalPrice: totalPrice
    };

    // Save booking information
    localStorage.setItem(
        "currentBooking",
        JSON.stringify(bookingData)
    );

    // Open confirmation page
    window.location.href = "confirmation.html";
});
