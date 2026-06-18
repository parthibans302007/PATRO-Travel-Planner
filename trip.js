const city = localStorage.getItem("city");

if (!city) {
    window.location.href = "search.html";
}

document.getElementById("cityName").innerText = city;

document.getElementById("map").src =
`https://maps.google.com/maps?q=${city}&output=embed`;

async function loadTrip() {
    try {

        const response = await fetch(
            `/api/destination/${city}`
        );

        if (!response.ok) {
            throw new Error("Not Found");
        }

        const data = await response.json();

        document.getElementById("budget").innerText =
            data.budget;

        document.getElementById("bestTime").innerText =
            data.bestTime;

        const places =
            document.getElementById("places");

        places.innerHTML = "";

        data.places.forEach(place => {
            places.innerHTML += `
            <li>📍 ${place}</li>
            `;
        });

    } catch {

        document.getElementById("budget").innerText =
            "Data Not Available";

        document.getElementById("bestTime").innerText =
            "Data Not Available";

        document.getElementById("places").innerHTML =
            "<li>No Information Available</li>";
    }
}

loadTrip();