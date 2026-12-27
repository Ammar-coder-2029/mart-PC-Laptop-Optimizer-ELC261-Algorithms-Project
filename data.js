// Scaling unit used by the DP table to reduce memory and time (1 unit = 500 EGP)
const PRICE_UNIT = 500;

// Supported user categories / fields (keys match item score keys)
const FIELDS = {
    engineering: "Engineering",
    design: "Graphic Design",
    programming: "Programming",
    gaming: "Gaming",
    teaching: "Teaching & Meetings"
};

// 1. PC Build Categories (Used by Group Knapsack DP)
// Full build range spans 15,000 EGP (entry) up to 115,000 EGP (flagship workstation)
const PC_CATEGORIES = [
    {
        key: "cpu",
        title: "CPU / Processor",
        shortLabel: "CPU",
        items: [
            {
                id: "cpu1",
                name: "Intel Core i3-12100F",
                specs: "4 Cores / 8 Threads • 4.3 GHz Turbo • 12MB Cache",
                price: 4000,
                scores: { engineering: 45, design: 40, programming: 52, gaming: 58, teaching: 55 }
            },
            {
                id: "cpu2",
                name: "AMD Ryzen 5 5600",
                specs: "6 Cores / 12 Threads • 4.4 GHz Boost • 32MB Cache",
                price: 6500,
                scores: { engineering: 65, design: 62, programming: 70, gaming: 82, teaching: 74 }
            },
            {
                id: "cpu3",
                name: "Intel Core i5-13400F",
                specs: "10 Cores (6P+4E) • 4.6 GHz Max Turbo • 20MB Cache",
                price: 9500,
                scores: { engineering: 80, design: 78, programming: 84, gaming: 88, teaching: 88 }
            },
            {
                id: "cpu4",
                name: "AMD Ryzen 7 5700X",
                specs: "8 Cores / 16 Threads • 4.6 GHz Boost • 32MB Cache",
                price: 11000,
                scores: { engineering: 86, design: 88, programming: 91, gaming: 86, teaching: 91 }
            },
            {
                id: "cpu5",
                name: "Intel Core i5-14600K",
                specs: "14 Cores (6P+8E) • 5.3 GHz Turbo • High IPC",
                price: 15500,
                scores: { engineering: 92, design: 91, programming: 95, gaming: 94, teaching: 97 }
            },
            {
                id: "cpu6",
                name: "AMD Ryzen 7 7800X3D",
                specs: "8 Cores / 16 Threads • 96MB 3D V-Cache • Gaming King",
                price: 21000,
                scores: { engineering: 88, design: 86, programming: 90, gaming: 100, teaching: 88 }
            },
            {
                id: "cpu7",
                name: "Intel Core i7-14700K",
                specs: "20 Cores (8P+12E) • 5.6 GHz Turbo • Workstation Power",
                price: 23000,
                scores: { engineering: 99, design: 96, programming: 100, gaming: 96, teaching: 98 }
            }
        ]
    },
    {
        key: "gpu",
        title: "GPU / Graphics Card",
        shortLabel: "GPU",
        items: [
            {
                id: "gpu1",
                name: "NVIDIA GT 1030 2GB",
                specs: "2GB GDDR5 • Quiet display output for coding & meetings",
                price: 3500,
                scores: { engineering: 30, design: 25, programming: 84, gaming: 15, teaching: 82 }
            },
            {
                id: "gpu2",
                name: "GTX 1650 4GB",
                specs: "4GB GDDR6 • Efficient dual-display & NVENC encoding",
                price: 6000,
                scores: { engineering: 48, design: 42, programming: 90, gaming: 42, teaching: 88 }
            },
            {
                id: "gpu3",
                name: "AMD Radeon RX 6600 8GB",
                specs: "8GB GDDR6 • Strong 1080p gaming value • RDNA 2",
                price: 11500,
                scores: { engineering: 62, design: 60, programming: 90, gaming: 80, teaching: 84 }
            },
            {
                id: "gpu4",
                name: "NVIDIA RTX 3060 12GB",
                specs: "12GB GDDR6 • 3584 CUDA Cores • CAD, 3D & NVIDIA Broadcast",
                price: 14500,
                scores: { engineering: 84, design: 90, programming: 92, gaming: 78, teaching: 98 }
            },
            {
                id: "gpu5",
                name: "AMD Radeon RX 7700 XT 12GB",
                specs: "12GB GDDR6 • 1440p High-FPS Gaming • RDNA 3",
                price: 21000,
                scores: { engineering: 74, design: 72, programming: 92, gaming: 95, teaching: 86 }
            },
            {
                id: "gpu6",
                name: "NVIDIA RTX 4070 Super 12GB",
                specs: "12GB GDDR6X • DLSS 3 • High-end CAD, AI & 1440p",
                price: 29000,
                scores: { engineering: 95, design: 97, programming: 94, gaming: 96, teaching: 98 }
            },
            {
                id: "gpu7",
                name: "NVIDIA RTX 4080 Super 16GB",
                specs: "16GB GDDR6X • Flagship 4K Rendering, AI & Ultra Gaming",
                price: 45000,
                scores: { engineering: 100, design: 100, programming: 95, gaming: 100, teaching: 98 }
            }
        ]
    },
    {
        key: "ram",
        title: "Memory / RAM",
        shortLabel: "RAM",
        items: [
            {
                id: "ram1",
                name: "8GB DDR4 3200MHz",
                specs: "Single Channel • CL16 • Basic multitasking",
                price: 1500,
                scores: { engineering: 35, design: 25, programming: 40, gaming: 45, teaching: 50 }
            },
            {
                id: "ram2",
                name: "16GB DDR4 3200MHz",
                specs: "2x8GB Dual-Channel • 3200 MHz • Solid gaming baseline",
                price: 3000,
                scores: { engineering: 70, design: 62, programming: 72, gaming: 90, teaching: 82 }
            },
            {
                id: "ram3",
                name: "32GB DDR4 3600MHz",
                specs: "2x16GB Dual-Channel • 3600 MHz • Smooth heavy workload",
                price: 5500,
                scores: { engineering: 88, design: 86, programming: 92, gaming: 94, teaching: 93 }
            },
            {
                id: "ram4",
                name: "32GB DDR5 5600MHz",
                specs: "2x16GB Dual-Channel • High-bandwidth DDR5 • CL36",
                price: 7500,
                scores: { engineering: 95, design: 93, programming: 96, gaming: 96, teaching: 97 }
            },
            {
                id: "ram5",
                name: "64GB DDR5 5600MHz",
                specs: "2x32GB Dual-Channel • Heavy VMs, Docker, 4K Video & CAD",
                price: 13500,
                scores: { engineering: 99, design: 100, programming: 100, gaming: 97, teaching: 98 }
            }
        ]
    },
    {
        key: "storage",
        title: "Storage / SSD",
        shortLabel: "Storage",
        items: [
            {
                id: "st1",
                name: "256GB NVMe SSD",
                specs: "PCIe 3.0 x4 • Fast OS boot & core tools",
                price: 1500,
                scores: { engineering: 40, design: 30, programming: 55, gaming: 35, teaching: 52 }
            },
            {
                id: "st2",
                name: "512GB NVMe Gen4 SSD",
                specs: "PCIe 4.0 x4 • Up to 3500 MB/s Read Speed",
                price: 2500,
                scores: { engineering: 72, design: 58, programming: 84, gaming: 68, teaching: 78 }
            },
            {
                id: "st3",
                name: "1TB NVMe Gen4 SSD",
                specs: "PCIe 4.0 x4 • Up to 5000 MB/s Read Speed",
                price: 4500,
                scores: { engineering: 91, design: 84, programming: 95, gaming: 92, teaching: 90 }
            },
            {
                id: "st4",
                name: "2TB NVMe Gen4 Pro SSD",
                specs: "PCIe 4.0 x4 • 7000 MB/s • Large datasets & recordings",
                price: 8000,
                scores: { engineering: 95, design: 97, programming: 97, gaming: 97, teaching: 96 }
            },
            {
                id: "st5",
                name: "4TB NVMe Creator SSD",
                specs: "PCIe 4.0 x4 • 7300 MB/s • Massive 4K media & lecture archives",
                price: 12500,
                scores: { engineering: 97, design: 100, programming: 98, gaming: 98, teaching: 100 }
            }
        ]
    },
    {
        key: "motherboard",
        title: "Motherboard",
        shortLabel: "MOBO",
        items: [
            {
                id: "mobo1",
                name: "MSI PRO H610M-E",
                specs: "Micro-ATX • DDR4 • PCIe 4.0 • Reliable entry board",
                price: 3500,
                scores: { engineering: 48, design: 42, programming: 62, gaming: 50, teaching: 64 }
            },
            {
                id: "mobo2",
                name: "ASUS TUF Gaming B660M-PLUS",
                specs: "Micro-ATX • Dual M.2 • 2.5G LAN • Solid VRM & PCIe 4.0",
                price: 6500,
                scores: { engineering: 84, design: 84, programming: 92, gaming: 92, teaching: 91 }
            },
            {
                id: "mobo3",
                name: "MSI MAG B760 Tomahawk WiFi",
                specs: "ATX • DDR5 • Wi-Fi 6E • 3x M.2 Slots • Enhanced VRM & Audio",
                price: 10000,
                scores: { engineering: 95, design: 92, programming: 95, gaming: 94, teaching: 97 }
            },
            {
                id: "mobo4",
                name: "ASUS ROG Strix Z790-A Gaming",
                specs: "ATX • Flagship 16+1 VRM • PCIe 5.0 • 4x M.2 & USB 3.2 Gen 2x2",
                price: 14000,
                scores: { engineering: 99, design: 98, programming: 97, gaming: 97, teaching: 98 }
            }
        ]
    },
    {
        key: "cooling",
        title: "Cooling System",
        shortLabel: "COOLING",
        items: [
            {
                id: "cool1",
                name: "DeepCool AG400 Air Cooler",
                specs: "120mm PWM Fan • 4 Copper Heatpipes • Quiet entry cooling",
                price: 1000,
                scores: { engineering: 54, design: 50, programming: 72, gaming: 52, teaching: 74 }
            },
            {
                id: "cool2",
                name: "Thermalright Peerless Assassin 120",
                specs: "Dual-Tower Air • 6 Heatpipes • Quiet high-airflow cooling",
                price: 2500,
                scores: { engineering: 88, design: 88, programming: 94, gaming: 92, teaching: 95 }
            },
            {
                id: "cool3",
                name: "Arctic Liquid Freezer II 240mm",
                specs: "240mm AIO Liquid • Dual P12 Fans • Ultra-quiet VRM & CPU",
                price: 4500,
                scores: { engineering: 96, design: 94, programming: 96, gaming: 95, teaching: 98 }
            },
            {
                id: "cool4",
                name: "NZXT Kraken 360mm AIO Liquid",
                specs: "360mm Triple-Fan Radiator • Peak sustained workstation thermals",
                price: 7000,
                scores: { engineering: 99, design: 98, programming: 97, gaming: 97, teaching: 99 }
            }
        ]
    }
];

// 2. Laptops Catalog (Used by Binary Search + Merge Sort)
const LAPTOPS = [
    {
        id: "lap1",
        name: "Lenovo IdeaPad 3",
        specs: "Core i3-1215U • 8GB RAM • 256GB SSD • Entry portable",
        price: 14500,
        scores: { engineering: 38, design: 28, programming: 52, gaming: 22, teaching: 50 }
    },
    {
        id: "lap2",
        name: "Acer Aspire 5 (Meeting Edition)",
        specs: "Core i5-1335U • 16GB RAM • 1080p TNR Webcam • Dual AI Noise-Reduction Mics",
        price: 18500,
        scores: { engineering: 54, design: 38, programming: 68, gaming: 30, teaching: 90 }
    },
    {
        id: "lap3",
        name: "ASUS Vivobook 15",
        specs: "Ryzen 5 7530U • 16GB RAM • 512GB SSD • Thin dev ultrabook",
        price: 21000,
        scores: { engineering: 62, design: 46, programming: 90, gaming: 38, teaching: 78 }
    },
    {
        id: "lap4",
        name: "HP Victus 15",
        specs: "Core i5-12450H • 16GB RAM • RTX 2050 • 144Hz Display",
        price: 26500,
        scores: { engineering: 86, design: 58, programming: 80, gaming: 72, teaching: 70 }
    },
    {
        id: "lap5",
        name: "Lenovo ThinkPad E14 Gen 5",
        specs: "Core i7-1355U • 16GB RAM • 512GB SSD • Top keyboard & Linux support",
        price: 31000,
        scores: { engineering: 82, design: 64, programming: 95, gaming: 42, teaching: 84 }
    },
    {
        id: "lap6",
        name: "Lenovo LOQ 15",
        specs: "Core i5-13420H • 16GB RAM • RTX 3050 6GB • 512GB SSD",
        price: 33500,
        scores: { engineering: 88, design: 74, programming: 86, gaming: 95, teaching: 76 }
    },
    {
        id: "lap7",
        name: "HP EliteBook 840 G10",
        specs: "Core i7-1365U • 16GB RAM • 5MP IR Auto-Frame Camera • B&O Studio Mics",
        price: 36000,
        scores: { engineering: 80, design: 72, programming: 88, gaming: 40, teaching: 96 }
    },
    {
        id: "lap8",
        name: "ASUS Zenbook 14 OLED",
        specs: "Core Ultra 7 • 16GB LPDDR5X • 1TB SSD • 100% DCI-P3 OLED",
        price: 42000,
        scores: { engineering: 84, design: 99, programming: 95, gaming: 52, teaching: 88 }
    },
    {
        id: "lap9",
        name: "MacBook Air 13\" M2",
        specs: "Apple M2 • 16GB Unified • 1080p FaceTime HD Cam • Studio-Quality 3-Mic Array",
        price: 43000,
        scores: { engineering: 82, design: 94, programming: 94, gaming: 35, teaching: 99 }
    },
    {
        id: "lap10",
        name: "ASUS TUF Gaming A15",
        specs: "Ryzen 7 7735HS • 16GB RAM • RTX 4060 8GB • 1TB SSD",
        price: 46000,
        scores: { engineering: 95, design: 92, programming: 93, gaming: 98, teaching: 82 }
    },
    {
        id: "lap11",
        name: "Lenovo Legion Pro 5",
        specs: "Core i7-14700HX • 32GB DDR5 • RTX 4070 • 1TB SSD • QHD 240Hz",
        price: 62000,
        scores: { engineering: 100, design: 99, programming: 99, gaming: 100, teaching: 90 }
    }
];

// 3. Accessories Catalog (Used by Classic 0/1 Knapsack on remaining budget)
const ACCESSORIES = [
    {
        id: "acc1",
        name: "Wireless Ergonomic Mouse",
        specs: "2.4GHz Wireless • Silent clicks • All-day comfort",
        price: 500,
        scores: { engineering: 78, design: 75, programming: 82, gaming: 45, teaching: 76 }
    },
    {
        id: "acc2",
        name: "Shockproof Laptop Backpack",
        specs: "Water-resistant • Fits up to 16-inch laptops",
        price: 1000,
        scores: { engineering: 82, design: 72, programming: 76, gaming: 65, teaching: 80 }
    },
    {
        id: "acc3",
        name: "LED Desk Ring Light (10-inch)",
        specs: "3 Color Temps • Dimmable studio key light for video lectures",
        price: 1000,
        scores: { engineering: 30, design: 78, programming: 35, gaming: 40, teaching: 96 }
    },
    {
        id: "acc4",
        name: "High-DPI Esports Gaming Mouse",
        specs: "26,000 DPI Optical Sensor • Lightweight 58g • RGB",
        price: 1500,
        scores: { engineering: 65, design: 70, programming: 62, gaming: 96, teaching: 45 }
    },
    {
        id: "acc5",
        name: "Laptop Cooling Pad",
        specs: "5 Quiet Fans • Adjustable metal stand for heavy loads",
        price: 1500,
        scores: { engineering: 80, design: 72, programming: 55, gaming: 92, teaching: 68 }
    },
    {
        id: "acc6",
        name: "Mechanical Keyboard (75%)",
        specs: "Tactile brown switches • Hot-swappable • Great for coding",
        price: 2000,
        scores: { engineering: 80, design: 65, programming: 96, gaming: 90, teaching: 74 }
    },
    {
        id: "acc7",
        name: "Noise-Canceling Headset",
        specs: "Active ANC • Clear boom mic for calls, lectures & gaming",
        price: 2500,
        scores: { engineering: 82, design: 74, programming: 85, gaming: 94, teaching: 96 }
    },
    {
        id: "acc8",
        name: "USB Condenser Studio Microphone",
        specs: "Cardioid pickup • Pop filter • Broadcast-grade voice clarity",
        price: 2500,
        scores: { engineering: 45, design: 62, programming: 55, gaming: 78, teaching: 99 }
    },
    {
        id: "acc9",
        name: "Graphics Pen Tablet (Wacom)",
        specs: "4096 Pressure Levels • Ideal for design & live digital whiteboards",
        price: 3000,
        scores: { engineering: 58, design: 99, programming: 32, gaming: 15, teaching: 95 }
    },
    {
        id: "acc10",
        name: "Logitech C922 Pro 1080p Webcam",
        specs: "Full HD 1080p • Dual stereo mics • Low-light correction",
        price: 3500,
        scores: { engineering: 52, design: 60, programming: 60, gaming: 75, teaching: 99 }
    },
    {
        id: "acc11",
        name: "External 1TB NVMe SSD",
        specs: "USB-C 3.2 Gen 2 • 1050 MB/s portable backup",
        price: 3500,
        scores: { engineering: 88, design: 95, programming: 88, gaming: 78, teaching: 86 }
    },
    {
        id: "acc12",
        name: "24-inch 165Hz Gaming Monitor",
        specs: "FHD Fast IPS • 1ms Response • FreeSync & G-Sync",
        price: 6000,
        scores: { engineering: 86, design: 82, programming: 90, gaming: 99, teaching: 78 }
    },
    {
        id: "acc13",
        name: "27-inch 4K IPS Creator Monitor",
        specs: "4K UHD • 99% sRGB Factory Calibrated • USB-C Hub",
        price: 8500,
        scores: { engineering: 96, design: 100, programming: 98, gaming: 80, teaching: 92 }
    }
];

// 4. Project Team Members (Team: الخوارزميون)
const TEAM_MEMBERS = [
    {
        name: "Ammar Yasser Abdelmoneim",
        id: "2024035793",
        photo: "",
        icon: "code"
    },
    {
        name: "Omar Abdelhamid El-Oufi",
        id: "2024034205",
        photo: "",
        icon: "database"
    },
    {
        name: "Omar Mohamed Shalaby",
        id: "2024019299",
        photo: "",
        icon: "chart"
    },
    {
        name: "Ahmed Mohamed Darwish",
        id: "2024003029",
        photo: "",
        icon: "docs"
    },
    {
        name: "Badr Esmat El-Shazly",
        id: "2024022059",
        photo: "",
        icon: "code"
    }
];