const city = localStorage.getItem("city");

if (!city) {
    window.location.href = "search.html";
} else {
    // Set cityName title
    document.getElementById("cityName").innerText = city;

    // Load Map safely
    document.getElementById("map").src =
        `https://maps.google.com/maps?q=${encodeURIComponent(city)}&output=embed`;

    // Fallback local database
    const destinationsFallback = {
        "andhra pradesh": {
            budget: "₹8,000 - ₹25,000",
            bestTime: "October - March",
            places: ["Tirupati","Araku Valley","Visakhapatnam","Lepakshi","Amaravati"]
        },
        "arunachal pradesh": {
            budget: "₹15,000 - ₹40,000",
            bestTime: "October - April",
            places: ["Tawang","Ziro Valley","Bomdila","Itanagar","Sela Pass"]
        },
        "assam": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "November - April",
            places: ["Kaziranga","Majuli","Guwahati","Sivasagar","Manas"]
        },
        "bihar": {
            budget: "₹7,000 - ₹20,000",
            bestTime: "October - March",
            places: ["Bodh Gaya","Nalanda","Rajgir","Patna","Vaishali"]
        },
        "goa": {
            budget: "₹12,000 - ₹40,000",
            bestTime: "November - February",
            places: ["Baga Beach","Calangute","Dudhsagar Falls","Fort Aguada","Old Goa"]
        },
        "gujarat": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "November - February",
            places: ["Statue of Unity","Gir","Somnath","Dwarka","Rann of Kutch"]
        },
        "himachal pradesh": {
            budget: "₹12,000 - ₹35,000",
            bestTime: "March - June",
            places: ["Shimla","Manali","Kasol","Dharamshala","Spiti Valley"]
        },
        "karnataka": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "October - March",
            places: ["Bangalore","Mysore","Coorg","Hampi","Gokarna"]
        },
        "kerala": {
            budget: "₹12,000 - ₹35,000",
            bestTime: "September - March",
            places: ["Munnar","Alleppey","Wayanad","Kochi","Thekkady"]
        },
        "maharashtra": {
            budget: "₹12,000 - ₹35,000",
            bestTime: "October - March",
            places: ["Mumbai","Pune","Lonavala","Ajanta Caves","Mahabaleshwar"]
        },
        "rajasthan": {
            budget: "₹12,000 - ₹40,000",
            bestTime: "October - March",
            places: ["Jaipur","Udaipur","Jaisalmer","Jodhpur","Mount Abu"]
        },
        "tamil nadu": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "November - February",
            places: ["Ooty","Kodaikanal","Madurai","Rameswaram","Chennai"]
        },
        "telangana": {
            budget: "₹10,000 - ₹28,000",
            bestTime: "October - February",
            places: ["Hyderabad","Warangal","Ramoji Film City","Yadadri","Nagarjuna Sagar"]
        },
        "uttar pradesh": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "October - March",
            places: ["Agra","Varanasi","Ayodhya","Lucknow","Prayagraj"]
        },
        "uttarakhand": {
            budget: "₹12,000 - ₹35,000",
            bestTime: "March - June",
            places: ["Nainital","Mussoorie","Rishikesh","Haridwar","Auli"]
        },
        "west bengal": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "October - March",
            places: ["Kolkata","Darjeeling","Sundarbans","Kalimpong","Digha"]
        },
        "delhi": {
            budget: "₹10,000 - ₹30,000",
            bestTime: "October - March",
            places: ["India Gate","Red Fort","Qutub Minar","Lotus Temple","Akshardham"]
        },
        "ladakh": {
            budget: "₹15,000 - ₹35,000",
            bestTime: "June - September",
            places: ["Leh Palace", "Pangong Lake", "Nubra Valley", "Khardung La", "Magnetic Hill"]
        },
        "andaman": {
            budget: "₹15,000 - ₹40,000",
            bestTime: "October - May",
            places: ["Havelock Island", "Radhanagar Beach", "Cellular Jail", "Neil Island", "Baratang Island"]
        }
    };

    function getLocalDestination(query) {
        const cleaned = query.toLowerCase().trim();

        // 1. Direct match on key
        let result = destinationsFallback[cleaned];

        // 2. Substring match on key
        if (!result) {
            const matchedKey = Object.keys(destinationsFallback).find(key => 
                key.includes(cleaned) || cleaned.includes(key)
            );
            if (matchedKey) {
                result = destinationsFallback[matchedKey];
            }
        }

        // 3. Search in the places array of all destinations
        if (!result) {
            const matchedKey = Object.keys(destinationsFallback).find(key => {
                const placesLower = destinationsFallback[key].places.map(p => p.toLowerCase());
                return placesLower.some(p => p.includes(cleaned) || cleaned.includes(p));
            });
            if (matchedKey) {
                result = destinationsFallback[matchedKey];
            }
        }

        return result || null;
    }

    async function loadTrip() {
        let data = null;

        // Try Relative Fetch
        try {
            const response = await fetch(`/api/destination/${encodeURIComponent(city)}`);
            if (response.ok) {
                data = await response.json();
            }
        } catch (err) {
            console.warn("Relative fetch failed, trying absolute fallback...", err);
        }

        // Try Absolute Localhost Fetch (CORS enabled)
        if (!data) {
            try {
                const response = await fetch(`http://localhost:5000/api/destination/${encodeURIComponent(city)}`);
                if (response.ok) {
                    data = await response.json();
                }
            } catch (err) {
                console.warn("Absolute fetch failed, trying local fallback database...", err);
            }
        }

        // Use Local Fallback Database
        if (!data) {
            data = getLocalDestination(city);
        }

        // Render Data or Show Error
        if (data) {
            document.getElementById("budget").innerText = data.budget;
            document.getElementById("bestTime").innerText = data.bestTime;

            const places = document.getElementById("places");
            places.innerHTML = "";
            data.places.forEach(place => {
                places.innerHTML += `<li>📍 ${place}</li>`;
            });
        } else {
            console.error(`Destination "${city}" not found in remote or local fallback database.`);
            document.getElementById("budget").innerText = "Data Not Available";
            document.getElementById("bestTime").innerText = "Data Not Available";
            document.getElementById("places").innerHTML = "<li>No Information Available</li>";
        }
    }

    loadTrip();
}