
// =====================================
// 1. VEHICLE DATA
// =====================================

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


// =====================================
// 2. GET HTML ELEMENTS
// =====================================

const vehicleList = document.getElementById("vehicleList");

const vehicleSearch = document.getElementById("vehicleSearch");

const categoryFilter = document.getElementById("categoryFilter");

const sortFilter = document.getElementById("sortFilter");

const vehicleCount = document.getElementById("vehicleCount");


// =====================================
// 3. DISPLAY VEHICLES
// =====================================

function displayVehicles(vehicleArray) {

    vehicleList.innerHTML = "";

    vehicleCount.textContent =
        `Showing ${vehicleArray.length} vehicles`;

    if (vehicleArray.length === 0) {

        vehicleList.innerHTML = `
            <div class="no-vehicles">
                <h3>No vehicles found</h3>
                <p>Try another search or category.</p>
            </div>
        `;

        return;
    }

    vehicleArray.forEach(vehicle => {

        const vehicleCard = document.createElement("article");

        vehicleCard.className = "vehicle-card";

        vehicleCard.innerHTML = `

            <div class="vehicle-image">

                <img src="${vehicle.image}" alt="${vehicle.name}">

                <span class="vehicle-category">
                    ${vehicle.category}
                </span>

            </div>


            <div class="vehicle-info">

                <h3>${vehicle.name}</h3>

                <div class="vehicle-details">

                    <span>👥 ${vehicle.seats} Seats</span>

                    <span>⚙ ${vehicle.transmission}</span>

                </div>

                <div class="vehicle-price">

                    <div>

                        <strong>
                            ETB ${vehicle.price.toLocaleString()}
                        </strong>

                        <small>/ day</small>

                    </div>

                    <a href="booking.html?vehicle=${vehicle.id}"
                       class="rent-button">

                        Rent Now

                    </a>

                </div>

            </div>

        `;

        vehicleList.appendChild(vehicleCard);

    });

}


// =====================================
// 4. SEARCH AND FILTER VEHICLES
// =====================================

function filterVehicles() {

    const searchValue =
        vehicleSearch.value.toLowerCase().trim();

    const categoryValue = categoryFilter.value;

    const sortValue = sortFilter.value;


    let filteredVehicles = vehicles.filter(vehicle => {

        const matchesName =
            vehicle.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            vehicle.category === categoryValue;

        return matchesName && matchesCategory;

    });


    // Sort by rental price

    if (sortValue === "low") {

        filteredVehicles.sort((a, b) => a.price - b.price);

    } else if (sortValue === "high") {

        filteredVehicles.sort((a, b) => b.price - a.price);

    }


    displayVehicles(filteredVehicles);

}


// =====================================
// 5. EVENT LISTENERS
// =====================================

vehicleSearch.addEventListener("input", filterVehicles);

categoryFilter.addEventListener("change", filterVehicles);

sortFilter.addEventListener("change", filterVehicles);


// =====================================
// 6. INITIAL DISPLAY
// =====================================

displayVehicles(vehicles);
