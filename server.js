const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

// In-memory user database
const users = [
  { username: "hello", password: "1234" }
];

app.post("/api/auth/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const normalizedUser = username.toLowerCase().trim();
  const userExists = users.some(u => u.username.toLowerCase() === normalizedUser);
  if (userExists) {
    return res.status(400).json({ message: "Username is already taken" });
  }

  users.push({ username, password });
  res.status(201).json({ message: "User registered successfully" });
});

app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const normalizedUser = username.toLowerCase().trim();
  const user = users.find(u => u.username.toLowerCase() === normalizedUser);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  res.json({ message: "Login successful", username: user.username });
});

app.use(express.static(path.join(__dirname, "dist")));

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
async function getRealAttractions(city) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(city)}+tourist+attractions&utf8=&format=json&origin=*`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    const results = data.query.search || [];
    
    let landmarkTitles = results
      .map(r => r.title)
      .filter(title => {
        const lower = title.toLowerCase();
        return (
          !lower.includes("list of") &&
          !lower.includes("lists of") &&
          !lower.includes("tourist attraction") &&
          !lower.includes("tourism") &&
          !lower.includes("demographics") &&
          !lower.includes("geography") &&
          !lower.includes("history of") &&
          lower !== city.toLowerCase()
        );
      });
      
    if (landmarkTitles.length > 0) {
      return landmarkTitles.slice(0, 5);
    }
  } catch (err) {
    console.error("Wikipedia fetch failed, fallback to mock attractions:", err);
  }
  
  const formattedCity = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
  return [
    `Downtown ${formattedCity}`,
    `${formattedCity} Gardens`,
    `Old Town ${formattedCity}`,
    `${formattedCity} Viewpoint`,
    `Museum of ${formattedCity}`
  ];
}

app.get("/api/destination/:city", async (req, res) => {
  const city = req.params.city.toLowerCase().trim();

  // 1. Direct match on key
  let result = destinations[city];

  // 2. Substring match on key
  if (!result) {
    const matchedKey = Object.keys(destinations).find(key => 
      key.includes(city) || city.includes(key)
    );
    if (matchedKey) {
      result = destinations[matchedKey];
    }
  }

  // 3. Search in the places array of all destinations
  if (!result) {
    const matchedKey = Object.keys(destinations).find(key => {
      const placesLower = destinations[key].places.map(p => p.toLowerCase());
      return placesLower.some(p => p.includes(city) || city.includes(p));
    });
    if (matchedKey) {
      result = destinations[matchedKey];
    }
  }

  if (!result) {
    const formattedCity = city.charAt(0).toUpperCase() + city.slice(1);
    const hash = city.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const budgetRanges = [
      "₹12,000 - ₹35,000",
      "₹15,000 - ₹40,000",
      "₹10,000 - ₹30,000",
      "₹20,000 - ₹50,000",
      "₹8,000 - ₹25,000"
    ];
    const seasons = [
      "October - March",
      "November - February",
      "September - April",
      "March - June",
      "June - September",
      "October - May"
    ];

    const realPlaces = await getRealAttractions(city);

    result = {
      budget: budgetRanges[hash % budgetRanges.length],
      bestTime: seasons[hash % seasons.length],
      places: realPlaces
    };
  }

  res.json(result);
});

app.use((req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});