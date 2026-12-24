
// ===================================
// FEATURED VEHICLES DATA
// ===================================

const featuredCars = [
    {
        name: "Toyota Land Cruiser",
        category: "Luxury SUV",
        price: 8500,
        seats: 7,
        transmission: "Automatic",
        image: "assets/images/land-cruiser.jpg"
    },
    {
        name: "Toyota Corolla",
        category: "Economy Sedan",
        price: 3500,
        seats: 5,
        transmission: "Automatic",
        image: "assets/images/corolla.jpg"
    },
    {
        name: "Hyundai Tucson",
        category: "Compact SUV",
        price: 5500,
        seats: 5,
        transmission: "Automatic",
        image: "assets/images/tucson.jpg"
    }
];


// ===================================
// DISPLAY FEATURED VEHICLES
// ===================================

const featuredContainer = document.getElementById("featuredVehicles");

if (featuredContainer) {

    featuredContainer.innerHTML = featuredCars.map(car => `
        <article class="vehicle-card">

            <div class="vehicle-image">
                <img src="${car.image}" alt="${car.name}">
                <span class="vehicle-category">${car.category}</span>
            </div>

            <div class="vehicle-info">

                <h3>${car.name}</h3>

                <div class="vehicle-details">
                    <span>👥 ${car.seats} Seats</span>
                    <span>⚙ ${car.transmission}</span>
                </div>

                <div class="vehicle-price">
                    <div>
                        <strong>ETB ${car.price.toLocaleString()}</strong>
                        <small>/ day</small>
                    </div>

                    <a href="booking.html" class="rent-button">
                        Rent Now
                    </a>
                </div>

            </div>

        </article>
    `).join("");

}

// ===================================
// HOMEPAGE VEHICLE SEARCH
// ===================================

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    const pickupDate = document.getElementById("pickupDate");
    const returnDate = document.getElementById("returnDate");

    // Prevent selecting past dates
    const today = new Date().toISOString().split("T")[0];

    pickupDate.min = today;
    returnDate.min = today;

    // Return date must be after pickup date
    pickupDate.addEventListener("change", function () {

        returnDate.min = this.value;

        if (returnDate.value && returnDate.value <= this.value) {
            returnDate.value = "";
        }

    });

    // Handle search submission
    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const location = document.getElementById("pickup").value.trim();
        const pickup = pickupDate.value;
        const returning = returnDate.value;

        if (returning <= pickup) {
            alert("Return date must be after pickup date.");
            return;
        }

        // Save search details for the vehicles page
        const searchDetails = {
            location: location,
            pickupDate: pickup,
            returnDate: returning
        };

        localStorage.setItem(
            "vehicleSearch",
            JSON.stringify(searchDetails)
        );

        window.location.href = "vehicles.html";

    });

}
