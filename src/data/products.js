// Product list data for Gadget World e-commerce platform
// Contains 40+ products across 10 categories: 
// Smartphones, Laptops, Tablets, Smart Watches, Headphones, Earbuds, Cameras, Gaming, Accessories, Smart Home

export const products = [
  // 1. Smartphones
  {
    id: 1,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 129999,
    originalPrice: 139999,
    discount: 7,
    rating: 4.8,
    reviews: 1420,
    stock: 12,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    description: "The ultimate Android experience with Galaxy AI, a titanium body, built-in S Pen, and an industry-leading 200MP camera system.",
    features: [
      "Galaxy AI capabilities (Live Translate, Circle to Search)",
      "Titanium framing and Corning Gorilla Armor",
      "Dynamic AMOLED 2X, 120Hz display",
      "Built-in S Pen with lower latency"
    ],
    specifications: {
      display: "6.8-inch QHD+ Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Gen 4 for Galaxy",
      ram: "12GB LPDDR5X",
      storage: "256GB UFS 4.0",
      battery: "5000 mAh with 45W charging"
    }
  },
  {
    id: 2,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "Smartphones",
    price: 144900,
    originalPrice: 149900,
    discount: 3,
    rating: 4.9,
    reviews: 950,
    stock: 8,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    description: "A titanium design, a massive screen size increase, the A18 Pro chip, and the brand-new dedicated Camera Control slider.",
    features: [
      "Grade 5 Titanium finish",
      "Super Retina XDR OLED Display with ProMotion",
      "Apple Intelligence support out-of-the-box",
      "New Camera Control button"
    ],
    specifications: {
      display: "6.9-inch Super Retina XDR OLED",
      processor: "Apple A18 Pro (3nm)",
      ram: "8GB LPDDR5X",
      storage: "256GB",
      battery: "4676 mAh with 30W MagSafe charging"
    }
  },
  {
    id: 3,
    name: "OnePlus 13",
    brand: "OnePlus",
    category: "Smartphones",
    price: 69999,
    originalPrice: 74999,
    discount: 6,
    rating: 4.7,
    reviews: 820,
    stock: 15,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    description: "Packed with the newest Snapdragon 8 Gen 4 processor, an upgraded Hasselblad camera system, and a blistering 100W SUPERVOOC charging technology.",
    features: [
      "Hasselblad Camera for Mobile (50MP + 50MP + 50MP)",
      "100W Wired and 50W Wireless Charging",
      "IP68/IP69 dust and water resistance rating",
      "X-axis linear motor for haptic feedback"
    ],
    specifications: {
      display: "6.82-inch 2K Oriental AMOLED 120Hz",
      processor: "Snapdragon 8 Gen 4",
      ram: "16GB LPDDR5X",
      storage: "512GB UFS 4.0",
      battery: "6000 mAh Silicon-Carbon"
    }
  },
  {
    id: 4,
    name: "Google Pixel 9 Pro",
    brand: "Google",
    category: "Smartphones",
    price: 109999,
    originalPrice: 119999,
    discount: 8,
    rating: 4.6,
    reviews: 340,
    stock: 6,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    description: "The cleanest Android software combined with Google's advanced Tensor G4 processor and unrivaled computational photography wizardry.",
    features: [
      "Gemini Nano AI assistants",
      "Magic Editor, Best Take, and Zoom Enhance",
      "7 Years of OS & Security updates",
      "Thermometer sensor built-in"
    ],
    specifications: {
      display: "6.3-inch Super Actua LTPO OLED 120Hz",
      processor: "Google Tensor G4",
      ram: "16GB",
      storage: "256GB",
      battery: "4700 mAh with 27W charging"
    }
  },
  {
    id: 5,
    name: "Nothing Phone (3)",
    brand: "Nothing",
    category: "Smartphones",
    price: 42999,
    originalPrice: 47999,
    discount: 10,
    rating: 4.5,
    reviews: 620,
    stock: 20,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600&auto=format&fit=crop&q=80",
    description: "The unique transparent back glass combined with glyph notifications, a clean Nothing OS layout, and dynamic custom widgets.",
    features: [
      "Glyph Interface for silent timers and ringtones",
      "Nothing OS 3.0 based on Android 15",
      "Symmetrical bezel design",
      "Eco-friendly build materials"
    ],
    specifications: {
      display: "6.7-inch Flexible AMOLED LTPO 120Hz",
      processor: "Snapdragon 8s Gen 3",
      ram: "12GB",
      storage: "256GB",
      battery: "5000 mAh with 45W charging"
    }
  },

  // 2. Laptops
  {
    id: 6,
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    price: 114900,
    originalPrice: 124900,
    discount: 8,
    rating: 4.8,
    reviews: 1100,
    stock: 14,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80",
    description: "Unbelievably thin and light, this fanless powerhouse delivers extreme battery efficiency and up to 18 hours of productivity.",
    features: [
      "Apple Silicon M3 Chip with 8-Core CPU",
      "Liquid Retina Display with 500 nits brightness",
      "Completely silent, fanless design",
      "Supports up to two external displays when closed"
    ],
    specifications: {
      display: "13.6-inch Liquid Retina Display",
      processor: "Apple M3 (8-core CPU, 10-core GPU)",
      ram: "8GB Unified Memory",
      storage: "256GB SSD",
      battery: "Up to 18 hours wireless web"
    }
  },
  {
    id: 7,
    name: "Dell XPS 13 OLED",
    brand: "Dell",
    category: "Laptops",
    price: 139999,
    originalPrice: 154999,
    discount: 9,
    rating: 4.6,
    reviews: 410,
    stock: 5,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    description: "A premium notebook featuring a borderless InfinityEdge OLED touchscreen, seamless capacitive touch keys, and an invisible glass haptic touchpad.",
    features: [
      "InfinityEdge 3K+ Touch OLED Panel",
      "Capacitive Touch Function Row",
      "Seamless Glass Haptic Touchpad",
      "Intel Evo Platform certification"
    ],
    specifications: {
      display: "13.4-inch 3K+ (2880 x 1800) OLED Touch",
      processor: "Intel Core Ultra 7 155H",
      ram: "16GB LPDDR5X",
      storage: "512GB PCIe Gen4 SSD",
      battery: "55 Whr with 60W USB-C adapter"
    }
  },
  {
    id: 8,
    name: "Lenovo Legion 7i Pro",
    brand: "Lenovo",
    category: "Laptops",
    price: 189999,
    originalPrice: 209999,
    discount: 9,
    rating: 4.7,
    reviews: 290,
    stock: 7,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80",
    description: "A high-performance gaming beast equipped with the RTX 4080 GPU, liquid metal cooling, and a 240Hz ultra-smooth display panel.",
    features: [
      "NVIDIA GeForce RTX 4080 12GB GPU",
      "Legion Coldfront 5.0 Thermal System",
      "Per-key RGB keyboard with customizable mappings",
      "AI Engine+ for dynamic power allocation"
    ],
    specifications: {
      display: "16-inch WQXGA IPS 240Hz",
      processor: "Intel Core i9-14900HX",
      ram: "32GB DDR5 Dual Channel",
      storage: "1TB M.2 PCIe Gen 4 SSD",
      battery: "99.9 Whr with 330W Adapter"
    }
  },
  {
    id: 9,
    name: "ASUS Vivobook S 15 OLED",
    brand: "ASUS",
    category: "Laptops",
    price: 79999,
    originalPrice: 89999,
    discount: 11,
    rating: 4.5,
    reviews: 580,
    stock: 18,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80",
    description: "Powered by the brand new Snapdragon X Elite processor, bringing Copilot+ PC features and outstanding multi-day battery life to Windows.",
    features: [
      "Snapdragon X Elite ARM Processor",
      "Qualcomm Hexagon NPU for offline AI apps",
      "Stunning 3K 120Hz Lumina OLED display",
      "Extremely long battery life (up to 22 hours)"
    ],
    specifications: {
      display: "15.6-inch 3K (2880 x 1620) 120Hz OLED",
      processor: "Qualcomm Snapdragon X Elite X1E-78-100",
      ram: "16GB LPDDR5X",
      storage: "1TB PCIe Gen4 SSD",
      battery: "70 Whr with 90W fast charging"
    }
  },

  // 3. Tablets
  {
    id: 10,
    name: "iPad Air 11-inch (M2)",
    brand: "Apple",
    category: "Tablets",
    price: 59900,
    originalPrice: 64900,
    discount: 7,
    rating: 4.7,
    reviews: 740,
    stock: 12,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    description: "The M2 chip brings incredible performance to iPad Air, with a landscape front camera, fast Wi-Fi 6E, and Apple Pencil Pro support.",
    features: [
      "Apple M2 Chip with 8-core CPU & 9-core GPU",
      "Liquid Retina display with anti-reflective coating",
      "Landscape 12MP Ultra Wide front camera",
      "Compatible with Apple Pencil Pro and Magic Keyboard"
    ],
    specifications: {
      display: "11-inch Liquid Retina Display",
      processor: "Apple M2 Chip",
      ram: "8GB",
      storage: "128GB",
      battery: "Up to 10 hours of browsing over Wi-Fi"
    }
  },
  {
    id: 11,
    name: "Samsung Galaxy Tab S9 Ultra",
    brand: "Samsung",
    category: "Tablets",
    price: 104999,
    originalPrice: 115999,
    discount: 9,
    rating: 4.8,
    reviews: 430,
    stock: 9,
    image: "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&auto=format&fit=crop&q=80",
    description: "A gigantic, gorgeous tablet that can replace your laptop. Features IP68 dust and water resistance and comes with an S Pen in the box.",
    features: [
      "Dynamic AMOLED 2X Display with HDR10+",
      "IP68 dust/water resistant tablet AND S Pen",
      "Quad speakers tuned by AKG",
      "Samsung DeX mode for desktop experience"
    ],
    specifications: {
      display: "14.6-inch Dynamic AMOLED 2X (120Hz)",
      processor: "Snapdragon 8 Gen 2 for Galaxy",
      ram: "12GB",
      storage: "256GB (Expandable up to 1TB)",
      battery: "11,200 mAh with 45W Fast Charging"
    }
  },
  {
    id: 12,
    name: "OnePlus Pad 2",
    brand: "OnePlus",
    category: "Tablets",
    price: 39999,
    originalPrice: 44999,
    discount: 11,
    rating: 4.6,
    reviews: 310,
    stock: 15,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&auto=format&fit=crop&q=80",
    description: "Features a unique 7:5 aspect ratio ReadFit screen, a fast Snapdragon 8 Gen 3 chipset, and six spatial audio speakers.",
    features: [
      "7:5 aspect ratio ideal for reading and editing",
      "144Hz ultra-fluid refresh rate",
      "67W SUPERVOOC fast charging",
      "Metal unibody lightweight design"
    ],
    specifications: {
      display: "12.1-inch 3K (3000 x 2120) LCD 144Hz",
      processor: "Snapdragon 8 Gen 3",
      ram: "8GB LPDDR5X",
      storage: "128GB",
      battery: "9510 mAh with 67W charging"
    }
  },

  // 4. Smart Watches
  {
    id: 13,
    name: "Apple Watch Series 10",
    brand: "Apple",
    category: "Smart Watches",
    price: 46900,
    originalPrice: 48900,
    discount: 4,
    rating: 4.8,
    reviews: 580,
    stock: 10,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    description: "The thinnest Apple Watch ever, featuring the largest display size, sleep apnea notifications, and faster charging capability.",
    features: [
      "Always-On Retina display with wide-angle OLED",
      "ECG and blood oxygen monitoring apps",
      "Sleep Apnea notifications and tracking",
      "WR50 water resistance and depth gauge"
    ],
    specifications: {
      display: "46mm LTPO OLED Always-On",
      processor: "Apple S10 SiP",
      ram: "64GB Internal Storage",
      storage: "N/A",
      battery: "Up to 18 hours normal, 36 hours low power"
    }
  },
  {
    id: 14,
    name: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    category: "Smart Watches",
    price: 32999,
    originalPrice: 35999,
    discount: 8,
    rating: 4.6,
    reviews: 420,
    stock: 11,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80",
    description: "Advanced daily health tracking powered by BioActive sensor and Galaxy AI. Features AGEs index, sleep analysis, and dual-frequency GPS.",
    features: [
      "BioActive sensor tracking heart rate, ECG, BIA",
      "Dual-frequency GPS for precision location",
      "Energy Score powered by Galaxy AI",
      "Wear OS 5 by Google for top watch apps"
    ],
    specifications: {
      display: "44mm Super AMOLED Always-On",
      processor: "Exynos W1000 (3nm)",
      ram: "2GB",
      storage: "32GB",
      battery: "425 mAh battery"
    }
  },
  {
    id: 15,
    name: "Noise ColorFit Pro 5",
    brand: "Noise",
    category: "Smart Watches",
    price: 3999,
    originalPrice: 7999,
    discount: 50,
    rating: 4.2,
    reviews: 2450,
    stock: 50,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=80",
    description: "Affordable smartwatch featuring a crisp AMOLED screen, functional crown, single-chip Bluetooth calling, and multiple fitness trackers.",
    features: [
      "TruSync TM Bluetooth Calling with SOS function",
      "100+ Sports modes with auto detection",
      "Mute calls, quick replies directly from wrist",
      "SpO2, heart rate, and stress tracking"
    ],
    specifications: {
      display: "1.96-inch AMOLED Display (60Hz)",
      processor: "Noise proprietary chipset",
      ram: "128MB",
      storage: "N/A",
      battery: "Up to 7 days battery, 2 hours charge time"
    }
  },

  // 5. Headphones
  {
    id: 16,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    rating: 4.9,
    reviews: 1890,
    stock: 12,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    description: "Industry-leading active noise cancellation with 8 microphones, Auto NC Optimizer, and exceptional hands-free calling quality.",
    features: [
      "Dual processors controlling 8 microphones",
      "Specially designed 30mm driver unit",
      "Ultra-comfortable lightweight leather fit",
      "Speak-to-Chat pauses playback when you talk"
    ],
    specifications: {
      display: "N/A",
      processor: "Integrated Processor V1 & HD Noise Cancelling Processor QN1",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 30 hours with ANC on, 38 hours with ANC off"
    }
  },
  {
    id: 17,
    name: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Headphones",
    price: 35900,
    originalPrice: 39900,
    discount: 10,
    rating: 4.8,
    reviews: 980,
    stock: 9,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
    description: "Premium over-ear headphones with advanced spatial audio, CustomTune acoustic calibrator, and three immersive listening modes.",
    features: [
      "Immersive Audio virtualizes spatial soundstage",
      "CustomTune technology tailors sound to your ears",
      "Quiet Mode, Aware Mode, and Immersion Mode",
      "Luxurious leather cushions and robust steel headband"
    ],
    specifications: {
      display: "N/A",
      processor: "Bose Proprietary DSP",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 24 hours of battery life (18 hours with Spatial Audio)"
    }
  },
  {
    id: 18,
    name: "boAt Rockerz 450",
    brand: "boAt",
    category: "Headphones",
    price: 1499,
    originalPrice: 3990,
    discount: 62,
    rating: 4.1,
    reviews: 12450,
    stock: 100,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80",
    description: "Massively popular wireless headphones delivering signature boAt Super Extra Bass, comfortable ear cups, and dual mode capability.",
    features: [
      "40mm dynamic drivers for extra punchy bass",
      "Dual mode: Bluetooth wireless and Aux wired",
      "Easy integrated controls and microphone",
      "Soft matte finish and foldable design"
    ],
    specifications: {
      display: "N/A",
      processor: "Bluetooth 5.0 chipset",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 15 hours of continuous playback"
    }
  },

  // 6. Earbuds
  {
    id: 19,
    name: "Apple AirPods Pro (2nd Gen)",
    brand: "Apple",
    category: "Earbuds",
    price: 24900,
    originalPrice: 26900,
    discount: 7,
    rating: 4.9,
    reviews: 3120,
    stock: 16,
    image: "https://images.unsplash.com/photo-1588449668338-d1517824e482?w=600&auto=format&fit=crop&q=80",
    description: "Powered by the advanced H2 chip, bringing twice the Active Noise Cancellation, Adaptive Audio, and an upgraded USB-C MagSafe case.",
    features: [
      "Apple-designed H2 headphone processor",
      "Adaptive Audio dynamically adjusts noise control",
      "Spatial Audio with dynamic head tracking",
      "Find My case with built-in speaker chime"
    ],
    specifications: {
      display: "N/A",
      processor: "Apple H2 Chip (earbuds), Apple U1 Chip (charging case)",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 6 hours ANC (up to 30 hours total with charging case)"
    }
  },
  {
    id: 20,
    name: "Sony WF-1000XM5 Earbuds",
    brand: "Sony",
    category: "Earbuds",
    price: 19990,
    originalPrice: 24990,
    discount: 20,
    rating: 4.7,
    reviews: 1430,
    stock: 11,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
    description: "Compact earbuds containing the new Dynamic Driver X for wide frequency reproduction, active noise reduction, and AI crystal-clear calling.",
    features: [
      "Noise Isolation Earbud Tips (4 sizes included)",
      "High-Resolution Audio Wireless & LDAC support",
      "Multipoint connection: pair two devices simultaneously",
      "IPX4 splash and sweat resistance"
    ],
    specifications: {
      display: "N/A",
      processor: "Sony Integrated Processor V2 & QN2e Chip",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 8 hours (24 hours total with case), quick charge 3 min = 1 hr"
    }
  },
  {
    id: 21,
    name: "OnePlus Buds 3",
    brand: "OnePlus",
    category: "Earbuds",
    price: 5499,
    originalPrice: 6499,
    discount: 15,
    rating: 4.5,
    reviews: 980,
    stock: 25,
    image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80",
    description: "Features custom dual drivers, 49dB of Smart Active Noise Cancellation, and sliding volume controls on the stems.",
    features: [
      "Dual Dynamic Drivers (10.4mm woofer + 6mm tweeter)",
      "LHDC 5.0 Hi-Res Audio certification",
      "Fast charging: 10 mins charge gives 7 hours music",
      "94ms ultra-low latency mode for gaming"
    ],
    specifications: {
      display: "N/A",
      processor: "BES2600 chipset",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 10 hours ANC off (44 hours total with charging case)"
    }
  },

  // 7. Cameras
  {
    id: 22,
    name: "Sony Alpha 7 IV Mirrorless",
    brand: "Sony",
    category: "Cameras",
    price: 219990,
    originalPrice: 242490,
    discount: 9,
    rating: 4.9,
    reviews: 450,
    stock: 4,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
    description: "The ultimate hybrid mirrorless camera, featuring a 33MP Exmor R sensor, BIONZ XR engine, and advanced real-time autofocus tracking.",
    features: [
      "33 Megapixel Back-Illuminated CMOS Sensor",
      "4K 60p video recording with 10-bit 4:2:2 sampling",
      "5.5-axis in-body image stabilization",
      "Real-time eye autofocus for human, animals, and birds"
    ],
    specifications: {
      display: "3.0-inch vari-angle touchscreen LCD",
      processor: "BIONZ XR image processor",
      ram: "N/A",
      storage: "Dual Slots (CFexpress Type A / SD UHS-II)",
      battery: "NP-FZ100 Rechargeable battery (Approx. 520 shots)"
    }
  },
  {
    id: 23,
    name: "GoPro HERO13 Black",
    brand: "GoPro",
    category: "Cameras",
    price: 39990,
    originalPrice: 44990,
    discount: 11,
    rating: 4.6,
    reviews: 670,
    stock: 14,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80",
    description: "Features outstanding 5.3K video, HyperSmooth 6.0 stabilization, redesigned HB-series magnetic mounts, and a larger Enduro battery.",
    features: [
      "Stunning 5.3K60, 4K120, and 2.7K240 video output",
      "Emmy-award winning HyperSmooth 6.0 video stabilization",
      "Waterproof depth rating up to 33 feet (10m) without housing",
      "10-bit color log and GP-Log support"
    ],
    specifications: {
      display: "Dual screens (2.27\" rear touch screen, 1.4\" front status screen)",
      processor: "GP2 Processor",
      ram: "N/A",
      storage: "MicroSD (Requires Class 10 or UHS-1 rating)",
      battery: "1900 mAh Enduro Battery"
    }
  },
  {
    id: 24,
    name: "Canon EOS R50",
    brand: "Canon",
    category: "Cameras",
    price: 69999,
    originalPrice: 75999,
    discount: 8,
    rating: 4.4,
    reviews: 320,
    stock: 6,
    image: "https://images.unsplash.com/photo-1510127852285-5b8d720a4e9f?w=600&auto=format&fit=crop&q=80",
    description: "Compact vlogging camera with 24.2MP APS-C sensor, deep learning Dual Pixel CMOS AF II, and uncropped 4K video capturing.",
    features: [
      "24.2 Megapixel APS-C CMOS Sensor",
      "Dual Pixel CMOS AF II with human/animal tracking",
      "Close-up demo mode for video reviews",
      "Built-in pop-up flash and digital hot shoe"
    ],
    specifications: {
      display: "3.0-inch 1.04m-dot articulating touchscreen",
      processor: "DIGIC X image processor",
      ram: "N/A",
      storage: "SD/SDHC/SDXC (UHS-I compliant)",
      battery: "LP-E17 Lithium-ion battery"
    }
  },

  // 8. Gaming
  {
    id: 25,
    name: "Razer DeathAdder V3 Pro",
    brand: "Razer",
    category: "Gaming",
    price: 13999,
    originalPrice: 15999,
    discount: 12,
    rating: 4.8,
    reviews: 1420,
    stock: 18,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80",
    description: "Ultra-lightweight wireless gaming mouse weighing only 63g. Features Razer Focus Pro 30K Optical Sensor and 90-million click lifespan.",
    features: [
      "Zero-latency Razer HyperSpeed Wireless connection",
      "Focus Pro 30K Optical Sensor (accurate on glass)",
      "Optical Mouse Switches Gen-3 (no double-clicking)",
      "Asymmetric Cut-off customization features"
    ],
    specifications: {
      display: "N/A",
      processor: "Razer HyperPolling Wireless ready",
      ram: "N/A",
      storage: "On-board memory profiles (up to 5)",
      battery: "Up to 90 hours at 1000Hz, USB-C rechargeable"
    }
  },
  {
    id: 26,
    name: "Logitech G Pro X Superlight 2",
    brand: "Logitech",
    category: "Gaming",
    price: 15995,
    originalPrice: 17995,
    discount: 11,
    rating: 4.9,
    reviews: 790,
    stock: 15,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    description: "Trusted by esports pros, this lightweight mouse features LIGHTFORCE hybrid switches, the HERO 2 sensor, and 2000Hz polling rate.",
    features: [
      "LIGHTFORCE optical-mechanical hybrid buttons",
      "HERO 2 sensor with up to 32,000 DPI",
      "Ultra-low 60g construction",
      "USB-C interface charging and data connection"
    ],
    specifications: {
      display: "N/A",
      processor: "32-bit ARM microprocessor",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 95 hours of constant motion"
    }
  },
  {
    id: 27,
    name: "SteelSeries Apex Pro TKL Keyboard",
    brand: "SteelSeries",
    category: "Gaming",
    price: 18999,
    originalPrice: 21999,
    discount: 13,
    rating: 4.7,
    reviews: 310,
    stock: 8,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
    description: "The world's fastest mechanical keyboard, featuring OmniPoint 2.0 adjustable switches, an OLED smart display, and a premium metal frame.",
    features: [
      "OmniPoint 2.0 switches with 0.1mm actuation",
      "OLED Smart Display delivers info from games/apps",
      "Aircraft-grade aluminum alloy top plate",
      "Magnetic wrist rest included"
    ],
    specifications: {
      display: "OLED Monochrome Panel",
      processor: "32-bit ARM processor",
      ram: "N/A",
      storage: "5 On-board storage profiles",
      battery: "N/A (Wired USB passthrough)"
    }
  },
  {
    id: 28,
    name: "Sony PlayStation DualSense Controller",
    brand: "Sony",
    category: "Gaming",
    price: 5999,
    originalPrice: 6399,
    discount: 6,
    rating: 4.6,
    reviews: 8430,
    stock: 30,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&auto=format&fit=crop&q=80",
    description: "Immersive wireless gaming controller for PS5 and PC. Features haptic feedback, dynamic adaptive triggers, and built-in microphone.",
    features: [
      "Haptic feedback replaces traditional rumble motors",
      "Adaptive triggers simulate mechanical tension",
      "Built-in mic and headset jack",
      "Create button to capture and broadcast gameplay"
    ],
    specifications: {
      display: "N/A",
      processor: "N/A",
      ram: "N/A",
      storage: "N/A",
      battery: "1560 mAh rechargeable lithium-ion"
    }
  },

  // 9. Accessories
  {
    id: 29,
    name: "Anker PowerCore 24K Power Bank",
    brand: "Anker",
    category: "Accessories",
    price: 9999,
    originalPrice: 12999,
    discount: 23,
    rating: 4.8,
    reviews: 1450,
    stock: 22,
    image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=600&auto=format&fit=crop&q=80",
    description: "Super high-capacity power bank featuring 140W fast charging speed, smart digital screen, and a total of three output ports.",
    features: [
      "140W two-way rapid charging speed",
      "Integrated smart digital display shows status",
      "Huge 24,000mAh battery capacity",
      "ActiveShield 2.0 temperature defense system"
    ],
    specifications: {
      display: "Color Digital LCD readout Screen",
      processor: "Proprietary power delivery management",
      ram: "N/A",
      storage: "N/A",
      battery: "24,000 mAh Li-ion cells"
    }
  },
  {
    id: 30,
    name: "Spigen 65W GaN Fast Charger",
    brand: "Spigen",
    category: "Accessories",
    price: 2499,
    originalPrice: 3999,
    discount: 37,
    rating: 4.5,
    reviews: 1220,
    stock: 45,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
    description: "Compact wall adapter utilizing Gallium Nitride (GaN) tech to safely distribute 65W of power across 2 USB-C and 1 USB-A ports.",
    features: [
      "Gallium Nitride technology (runs cooler, smaller build)",
      "Triple port design charges laptop, phone, and watch simultaneously",
      "Intelligent power allocation safety chip",
      "Foldable wall plug pins"
    ],
    specifications: {
      display: "N/A",
      processor: "GaNFast power management",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A"
    }
  },
  {
    id: 31,
    name: "Belkin 3-in-1 Wireless Charger Stand",
    brand: "Belkin",
    category: "Accessories",
    price: 13999,
    originalPrice: 14999,
    discount: 7,
    rating: 4.7,
    reviews: 580,
    stock: 12,
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?w=600&auto=format&fit=crop&q=80",
    description: "Premium charging dock with official MagSafe integration, delivering fast 15W wireless charging to iPhone, Apple Watch, and AirPods.",
    features: [
      "Official MagSafe connection provides 15W charge speed",
      "Charges three Apple devices concurrently",
      "Architectural floating metal design",
      "Compatible with official MagSafe cases"
    ],
    specifications: {
      display: "LED charging indicator light status",
      processor: "N/A",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A"
    }
  },
  {
    id: 32,
    name: "Verilux Aluminium Laptop Stand",
    brand: "Verilux",
    category: "Accessories",
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    rating: 4.4,
    reviews: 2890,
    stock: 60,
    image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=600&auto=format&fit=crop&q=80",
    description: "Ergonomic foldable laptop riser, constructed of durable aluminum alloy. Highly adjustable angle and height for desk productivity.",
    features: [
      "6 levels of height/angle adjustment",
      "Fully anti-slip silicone cushions",
      "Hollow structure allows air cooling flow",
      "Includes cloth bag for portable travel"
    ],
    specifications: {
      display: "N/A",
      processor: "N/A",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A"
    }
  },

  // 10. Smart Home
  {
    id: 33,
    name: "Amazon Echo Dot (5th Gen)",
    brand: "Amazon",
    category: "Smart Home",
    price: 4999,
    originalPrice: 5499,
    discount: 9,
    rating: 4.6,
    reviews: 3250,
    stock: 35,
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&auto=format&fit=crop&q=80",
    description: "The best-sounding Echo Dot yet. Enjoy clearer vocals, deeper bass, and vibrant sound in any room. Powered by Alexa.",
    features: [
      "Voice control smart home devices with Alexa",
      "In-built temperature sensor trigger routines",
      "Eero Built-in extends existing Wi-Fi networks",
      "Privacy safeguard: mic mute control button"
    ],
    specifications: {
      display: "LED dot matrix display (optional model)",
      processor: "Amazon AZ2 Neural Edge processor",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A (Requires wall outlet plug)"
    }
  },
  {
    id: 34,
    name: "Philips Hue Smart Bulb Starter Kit",
    brand: "Philips Hue",
    category: "Smart Home",
    price: 11999,
    originalPrice: 13999,
    discount: 14,
    rating: 4.7,
    reviews: 840,
    stock: 15,
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=80",
    description: "Get started with smart lighting. Includes three RGB multi-color bulbs and the Hue Bridge hub for robust remote customization.",
    features: [
      "16 million colors and shades of white",
      "Syncs lighting with movies, games, or music",
      "Works with Alexa, Google Home, and Apple Home",
      "Schedule automations for smart home presence"
    ],
    specifications: {
      display: "N/A",
      processor: "Zigbee wireless protocol controller",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A (Bulbs consume 9.5W each)"
    }
  },
  {
    id: 35,
    name: "Google Nest Cam (Battery)",
    brand: "Google",
    category: "Smart Home",
    price: 16999,
    originalPrice: 18999,
    discount: 11,
    rating: 4.5,
    reviews: 430,
    stock: 8,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=80",
    description: "Smart wireless security camera for indoor or outdoor use. Features HDR video, local storage backup, and intelligent alerts.",
    features: [
      "Distinguishes between humans, animals, and cars",
      "Battery powered with easy magnetic mount setup",
      "HDR video output and night vision capability",
      "Safe storage: record up to 1 hr offline clips"
    ],
    specifications: {
      display: "N/A",
      processor: "Google Security cryptochip",
      ram: "N/A",
      storage: "On-device flash storage",
      battery: "6000 mAh rechargeable battery pack"
    }
  },

  // Additional products to cross the 40+ requirement:
  // Accessories & Gaming
  {
    id: 36,
    name: "ASUS ROG Swift Gaming Monitor",
    brand: "ASUS",
    category: "Gaming",
    price: 34999,
    originalPrice: 39999,
    discount: 13,
    rating: 4.8,
    reviews: 180,
    stock: 5,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    description: "Super fast 180Hz gaming monitor featuring Fast IPS panel, G-SYNC compatible support, and high dynamic range color performance.",
    features: [
      "Fast IPS panel with 1ms grey-to-grey response",
      "Adaptive-Sync/G-SYNC compatible ready",
      "ASUS Extreme Low Motion Blur (ELMB) technology",
      "Shadow Boost clarifies details in dark areas"
    ],
    specifications: {
      display: "27-inch WQHD (2560 x 1440) Fast IPS",
      processor: "N/A",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A"
    }
  },
  {
    id: 37,
    name: "Xiaomi Pad 6",
    brand: "Xiaomi",
    category: "Tablets",
    price: 26999,
    originalPrice: 39999,
    discount: 33,
    rating: 4.6,
    reviews: 1850,
    stock: 22,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    description: "Unbeatable value tablet containing a 144Hz high-res screen, metal body shell, and powerful Snapdragon 870 processing.",
    features: [
      "144Hz 7-stage variable refresh rate panel",
      "Quad-speakers for immersive Dolby Atmos sound",
      "Sturdy metal unibody chassis",
      "Large battery with 33W fast charging support"
    ],
    specifications: {
      display: "11-inch WQHD+ (2880 x 1800) IPS",
      processor: "Snapdragon 870",
      ram: "8GB LPDDR5",
      storage: "256GB UFS 3.1",
      battery: "8840 mAh battery capacity"
    }
  },
  {
    id: 38,
    name: "DJI Osmo Action 4",
    brand: "DJI",
    category: "Cameras",
    price: 29999,
    originalPrice: 34999,
    discount: 14,
    rating: 4.7,
    reviews: 210,
    stock: 12,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80",
    description: "Action camera with a large 1/1.3-inch sensor, deep-water proofing, dual touchscreens, and RockSteady 3.0 stabilization.",
    features: [
      "Superb low-light capability from larger sensor size",
      "Waterproof to a depth of 18m without case",
      "Dual responsive touchscreens (front & back)",
      "4K/120fps recording capabilities with 155 degree field of view"
    ],
    specifications: {
      display: "Dual displays (1.4\" front screen, 2.25\" rear touchscreen)",
      processor: "DJI Action DSP",
      ram: "N/A",
      storage: "MicroSD up to 512GB",
      battery: "1770 mAh Extreme Battery (up to 160 min run)"
    }
  },
  {
    id: 39,
    name: "boAt Wave Call Smartwatch",
    brand: "boAt",
    category: "Smart Watches",
    price: 1299,
    originalPrice: 7990,
    discount: 83,
    rating: 4.0,
    reviews: 8790,
    stock: 65,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=80",
    description: "Budget bluetooth calling smartwatch featuring curved HD display, multiple sports configurations, and customizable faces.",
    features: [
      "Clear Bluetooth calling with dial pad storage",
      "1.69 inch HD curve display screen panel",
      "IP68 dust and water resistance certification",
      "Guided breathing and heart rate/SpO2 monitors"
    ],
    specifications: {
      display: "1.69-inch HD (240 x 280) TFT screen",
      processor: "Realtek chipset",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 7 days standby, 2 days calling"
    }
  },
  {
    id: 40,
    name: "TP-Link Tapo Smart Plug",
    brand: "TP-Link",
    category: "Smart Home",
    price: 999,
    originalPrice: 1999,
    discount: 50,
    rating: 4.5,
    reviews: 4120,
    stock: 80,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=80",
    description: "Compact smart plug connecting household appliances to Wi-Fi. Features voice commands, custom timers, and an away mode.",
    features: [
      "No hub required; connects straight to Wi-Fi router",
      "Voice command compatible with Alexa & Google Assistant",
      "Schedule timers to auto power off chargers/appliances",
      "Mini size design avoids blocking adjacent outlets"
    ],
    specifications: {
      display: "LED status light indicator",
      processor: "N/A",
      ram: "N/A",
      storage: "N/A",
      battery: "N/A (Plugs into 230V AC socket)"
    }
  },
  {
    id: 41,
    name: "OnePlus Buds Pro 3",
    brand: "OnePlus",
    category: "Earbuds",
    price: 11999,
    originalPrice: 13999,
    discount: 14,
    rating: 4.8,
    reviews: 430,
    stock: 12,
    image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80",
    description: "Premium co-created Dynaudio buds with dual-transducers, high-def spatial audio, and personalized noise canceling.",
    features: [
      "Dual Transducers (11mm woofer + 6mm tweeter)",
      "Adaptive ANC up to 50dB",
      "Spatial audio with real-time head-tracking",
      "Ultra-low latency for competitive gaming"
    ],
    specifications: {
      display: "N/A",
      processor: "BES2700 processor",
      ram: "N/A",
      storage: "N/A",
      battery: "Up to 43 hours of total battery life"
    }
  }
];
