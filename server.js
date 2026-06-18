const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use(express.static(__dirname));

const destinations = {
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
    }
};
app.get("/api/destination/:city", (req, res) => {
  const city = req.params.city.toLowerCase().trim();

  const result = destinations[city];

  if (!result) {
    return res.status(404).json({
      message: "Destination not found"
    });
  }

  res.json(result);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "pr.html"));
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});