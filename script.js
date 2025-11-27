const partsDatabase = {

    // -------------------------
    // LOW BUDGET ($400–$700)
    // -------------------------
    low: {
        cpu: [
            { name: "Intel i3-12100F", price: 89 },
            { name: "Intel i3-10100F", price: 55 },
            { name: "AMD Ryzen 3 4100", price: 65 },
            { name: "AMD Ryzen 3 3200G", price: 70 },
            { name: "Intel Pentium G6400", price: 45 },
            { name: "AMD Athlon 3000G", price: 39 },
            { name: "Intel i5-10400F", price: 90 },
            { name: "AMD Ryzen 5 1600AF", price: 85 },
            { name: "Intel i3-9100F", price: 49 },
            { name: "AMD Ryzen 5 2600", price: 75 }
        ],

        gpu: [
            { name: "NVIDIA GTX 1650", price: 160 },
            { name: "AMD RX 6400", price: 130 },
            { name: "GTX 1050 Ti", price: 110 },
            { name: "RX 560 4GB", price: 85 },
            { name: "GTX 970", price: 95 },
            { name: "RX 570 4GB", price: 100 },
            { name: "GTX 1650 Super", price: 150 },
            { name: "GTX 1060 3GB", price: 120 },
            { name: "RX 550 4GB", price: 70 },
            { name: "GTX 750 Ti", price: 60 }
        ],

        ram: [
            { name: "16GB DDR4 3200MHz", price: 35 },
            { name: "8GB DDR4 2666MHz", price: 18 },
            { name: "16GB DDR4 2666MHz", price: 28 },
            { name: "8GB DDR4 3200MHz", price: 20 },
            { name: "16GB DDR4 3000MHz", price: 30 },
            { name: "8GB DDR4 3000MHz", price: 17 },
            { name: "16GB Crucial 3200MHz", price: 33 },
            { name: "TeamGroup 8GB 3000MHz", price: 19 },
            { name: "Patriot 16GB 3200MHz", price: 36 },
            { name: "Corsair Vengeance 16GB 3000MHz", price: 38 }
        ],

        storage: [
            { name: "500GB NVMe SSD", price: 30 },
            { name: "240GB SATA SSD", price: 18 },
            { name: "1TB HDD", price: 25 },
            { name: "256GB NVMe SSD", price: 22 },
            { name: "500GB SATA SSD", price: 27 },
            { name: "2TB HDD", price: 40 },
            { name: "128GB SSD", price: 12 },
            { name: "1TB NVMe (budget)", price: 40 },
            { name: "320GB HDD", price: 10 },
            { name: "512GB SSD", price: 25 }
        ],

        motherboard: [
            { name: "B450 Motherboard", price: 70 },
            { name: "A320 Motherboard", price: 45 },
            { name: "H510 Motherboard", price: 60 },
            { name: "H110 Motherboard", price: 35 },
            { name: "B365 Motherboard", price: 55 },
            { name: "A520 Motherboard", price: 65 },
            { name: "B250 Motherboard", price: 45 },
            { name: "X370 Motherboard", price: 70 },
            { name: "H81 Motherboard", price: 28 },
            { name: "B350 Motherboard", price: 40 }
        ],

        psu: [
            { name: "500W 80+ Bronze", price: 45 },
            { name: "400W 80+ White", price: 30 },
            { name: "550W EVGA Bronze", price: 40 },
            { name: "450W Thermaltake", price: 27 },
            { name: "500W CoolerMaster", price: 35 },
            { name: "430W Corsair", price: 32 },
            { name: "500W Apevia", price: 33 },
            { name: "600W 80+ White", price: 38 },
            { name: "450W BeQuiet", price: 45 },
            { name: "500W Rosewill", price: 29 }
        ],

        case: [
            { name: "Budget ATX Case", price: 40 },
            { name: "Micro ATX Case", price: 30 },
            { name: "No-Window ATX Case", price: 25 },
            { name: "Thermaltake Versa H18", price: 38 },
            { name: "Rosewill Challenger", price: 32 },
            { name: "Apevia Micro ATX", price: 29 },
            { name: "Cougar MX330", price: 35 },
            { name: "Corsair 110R", price: 45 },
            { name: "DIYPC MA01-G", price: 33 },
            { name: "Antec DP31", price: 30 }
        ]
    },

    // -------------------------
    // MID BUDGET ($800–$1500)
    // -------------------------
    mid: {
        cpu: [
            { name: "Intel i5-12400F", price: 150 },
            { name: "AMD Ryzen 5 5600", price: 135 },
            { name: "Intel i5-11400F", price: 120 },
            { name: "Ryzen 5 3600", price: 110 },
            { name: "Intel i5-12600K", price: 180 },
            { name: "Ryzen 5 5600X", price: 145 },
            { name: "Intel i7-10700F", price: 160 },
            { name: "Ryzen 7 3700X", price: 160 },
            { name: "Intel i5-10400F", price: 95 },
            { name: "Ryzen 5 4500", price: 89 }
        ],

        gpu: [
            { name: "NVIDIA RTX 3060", price: 280 },
            { name: "AMD RX 6700 XT", price: 310 },
            { name: "RTX 3060 Ti", price: 340 },
            { name: "RTX 2070 Super", price: 250 },
            { name: "RX 6600", price: 210 },
            { name: "RX 6650 XT", price: 240 },
            { name: "RTX 3050", price: 210 },
            { name: "GTX 1660 Super", price: 200 },
            { name: "RTX 2060", price: 200 },
            { name: "RX 5700 XT", price: 260 }
        ],

        ram: [
            { name: "16GB DDR4 3600MHz", price: 45 },
            { name: "32GB DDR4 3200MHz", price: 75 },
            { name: "16GB DDR4 RGB", price: 55 },
            { name: "32GB 3600MHz RGB", price: 90 },
            { name: "TeamGroup 32GB", price: 65 },
            { name: "Corsair Vengeance 16GB", price: 48 },
            { name: "G.Skill Ripjaws 16GB", price: 42 },
            { name: "Patriot Viper 16GB", price: 44 },
            { name: "OLOy 32GB", price: 70 },
            { name: "HyperX 16GB", price: 50 }
        ],

        storage: [
            { name: "1TB NVMe SSD", price: 60 },
            { name: "2TB HDD", price: 40 },
            { name: "500GB NVMe Gen4", price: 50 },
            { name: "1TB SATA SSD", price: 45 },
            { name: "2TB NVMe", price: 80 },
            { name: "1TB WD Black", price: 65 },
            { name: "1TB Samsung 970 EVO", price: 70 },
            { name: "2TB SSD", price: 95 },
            { name: "512GB Gen4", price: 45 },
            { name: "1TB PNY NVMe", price: 55 }
        ],

        motherboard: [
            { name: "B660 Motherboard", price: 120 },
            { name: "B550 Motherboard", price: 110 },
            { name: "X470 Motherboard", price: 100 },
            { name: "Z490 Motherboard", price: 140 },
            { name: "B560 Motherboard", price: 115 },
            { name: "Z390 Motherboard", price: 130 },
            { name: "X570 Motherboard", price: 150 },
            { name: "A520 Pro", price: 80 },
            { name: "Z370 Motherboard", price: 90 },
            { name: "B450 Pro", price: 85 }
        ],

        psu: [
            { name: "650W 80+ Gold", price: 85 },
            { name: "750W 80+ Bronze", price: 75 },
            { name: "600W 80+ Gold", price: 70 },
            { name: "700W EVGA Bronze", price: 68 },
            { name: "Corsair RM650", price: 95 },
            { name: "Thermaltake Smart 700W", price: 65 },
            { name: "CoolerMaster 650W", price: 80 },
            { name: "Seasonic 650W", price: 100 },
            { name: "BeQuiet 700W", price: 90 },
            { name: "750W Bronze RGB", price: 78 }
        ],

        case: [
            { name: "Mid-Tower Case w/ Glass", price: 70 },
            { name: "RGB Mid Tower", price: 80 },
            { name: "Corsair 275R", price: 85 },
            { name: "NZXT H510", price: 75 },
            { name: "Thermaltake S100", price: 65 },
            { name: "Phanteks P300A", price: 60 },
            { name: "CoolerMaster TD500", price: 95 },
            { name: "Lian Li 205", price: 80 },
            { name: "Cougar MX410", price: 55 },
            { name: "Fractal Design Focus G", price: 65 }
        ]
    },

    // -------------------------
    // HIGH BUDGET ($1600+)
    // -------------------------
    high: {
        cpu: [
            { name: "Intel i7-13700K", price: 380 },
            { name: "AMD Ryzen 7 7800X3D", price: 400 },
            { name: "Intel i9-12900K", price: 450 },
            { name: "Ryzen 9 5900X", price: 320 },
            { name: "Ryzen 9 7950X", price: 550 },
            { name: "Intel i9-13900K", price: 600 },
            { name: "Ryzen 7 7700X", price: 350 },
            { name: "Intel i7-12700K", price: 330 },
            { name: "Ryzen 9 7900", price: 420 },
            { name: "Intel i7-14700K", price: 480 }
        ],

        gpu: [
            { name: "NVIDIA RTX 4080", price: 1199 },
            { name: "AMD RX 7900 XTX", price: 999 },
            { name: "RTX 4090", price: 1599 },
            { name: "RTX 4070 Ti", price: 799 },
            { name: "RX 7900 XT", price: 849 },
            { name: "RTX 4080 Super", price: 1199 },
            { name: "RTX 3090", price: 999 },
            { name: "RTX 3080 Ti", price: 850 },
            { name: "RTX 3080 12GB", price: 780 },
            { name: "RX 6950 XT", price: 650 }
        ],

        ram: [
            { name: "32GB DDR5 6000MHz", price: 150 },
            { name: "64GB DDR5 5600MHz", price: 260 },
            { name: "32GB DDR5 RGB", price: 180 },
            { name: "32GB DDR5 Corsair", price: 170 },
            { name: "64GB DDR5 RGB", price: 290 },
            { name: "48GB DDR5 Kit", price: 200 },
            { name: "32GB DDR5 Kingston", price: 160 },
            { name: "32GB DDR5 G.Skill", price: 155 },
            { name: "64GB DDR5 Corsair", price: 275 },
            { name: "96GB DDR5 Kit", price: 310 }
        ],

        storage: [
            { name: "2TB NVMe Gen4 SSD", price: 130 },
            { name: "4TB NVMe SSD", price: 240 },
            { name: "1TB NVMe Gen5 SSD", price: 160 },
            { name: "2TB Samsung 990 Pro", price: 180 },
            { name: "4TB Samsung 970 EVO", price: 250 },
            { name: "8TB NVMe", price: 500 },
            { name: "3TB HDD", price: 60 },
            { name: "2TB WD Black SSD", price: 150 },
            { name: "1TB Corsair Gen4", price: 120 },
            { name: "2TB Sabrent Rocket", price: 145 }
        ],

        motherboard: [
            { name: "Z790 Motherboard", price: 240 },
            { name: "X670 Motherboard", price: 260 },
            { name: "Z690 High-End", price: 220 },
            { name: "X670E Motherboard", price: 300 },
            { name: "Z790 Aorus Elite", price: 260 },
            { name: "ASUS ROG Strix Z690", price: 280 },
            { name: "MSI X670 Pro", price: 250 },
            { name: "ASUS ProArt Z690", price: 300 },
            { name: "ASRock X670E Steel Legend", price: 290 },
            { name: "Gigabyte Z790 Aero", price: 310 }
        ],

        psu: [
            { name: "850W 80+ Platinum", price: 180 },
            { name: "1000W 80+ Gold", price: 160 },
            { name: "1200W 80+ Gold", price: 220 },
            { name: "1000W Corsair RMX", price: 200 },
            { name: "1500W 80+ Platinum", price: 280 },
            { name: "1300W Seasonic Prime", price: 260 },
            { name: "1000W EVGA Gold", price: 170 },
            { name: "1200W BeQuiet Platinum", price: 240 },
            { name: "1600W Thermaltake Titanium", price: 300 },
            { name: "1000W SuperFlower", price: 190 }
        ],

        case: [
            { name: "Premium ATX Case", price: 160 },
            { name: "Lian Li O11 Dynamic XL", price: 180 },
            { name: "Corsair 5000D", price: 170 },
            { name: "NZXT H7 Elite", price: 200 },
            { name: "Fractal Design Meshify 2", price: 180 },
            { name: "CoolerMaster H500P", price: 190 },
            { name: "Thermaltake View 71", price: 200 },
            { name: "BeQuiet Dark Base Pro 900", price: 250 },
            { name: "Corsair 7000D", price: 240 },
            { name: "Phanteks Enthoo Pro 2", price: 190 }
        ]
    }
};

// -------------------------
// UI and Build Logic
// -------------------------
const budgetSelect = document.getElementById("budgetSelect");
const categorySelect = document.getElementById("categorySelect");
const availableParts = document.getElementById("availableParts");
const selectedParts = document.getElementById("selectedParts");
const totalPriceDisplay = document.getElementById("totalPrice");

let build = [];

function loadParts() {
    const budget = budgetSelect.value;
    const category = categorySelect.value;
    const parts = partsDatabase[budget][category];

    availableParts.innerHTML = "";

    parts.forEach((p, index) => {
        const li = document.createElement("li");
        li.className = "part-item";
        li.innerHTML = `
            <span>${p.name} — $${p.price}</span>
            <button onclick="addPart('${category}', ${index})">Add</button>
        `;
        availableParts.appendChild(li);
    });
}

function addPart(category, index) {
    const budget = budgetSelect.value;
    const part = partsDatabase[budget][category][index];
    build.push(part);
    renderBuild();
}

function removePart(i) {
    build.splice(i, 1);
    renderBuild();
}

function renderBuild() {
    selectedParts.innerHTML = "";
    build.forEach((p, i) => {
        const li = document.createElement("li");
        li.className = "selected-item";
        li.innerHTML = `<span>${p.name} — $${p.price}</span>
                        <button class="remove-btn" onclick="removePart(${i})">Remove</button>`;
        selectedParts.appendChild(li);
    });

    const total = build.reduce((sum, p) => sum + p.price, 0);
    totalPriceDisplay.textContent = total.toFixed(2);
}

budgetSelect.addEventListener("change", loadParts);
categorySelect.addEventListener("change", loadParts);

loadParts();
