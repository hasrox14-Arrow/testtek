const defaultProducts = [
  {
    id: "sheet-1",
    name: "CBL NIPUDUN N-B14 V8",
    category: "Cables",
    price: 550,
    oldPrice: 649,
    description: "Code 4156 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-2",
    name: "CBL NP N-CB26 TC",
    category: "Cables",
    price: 750,
    oldPrice: 885,
    description: "Code 2711 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-3",
    name: "CBL NP N-CB26 IP",
    category: "Cables",
    price: 950,
    oldPrice: 1121,
    description: "Code 2712 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-4",
    name: "CBL NIPUDUN 3 IN 1 N-CB01",
    category: "Cables",
    price: 1550,
    oldPrice: 1829,
    description: "Code 4019 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-5",
    name: "CBL BOXU 3IN1 CA-034",
    category: "Cables",
    price: 1750,
    oldPrice: 2065,
    description: "Code 4203 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-6",
    name: "CBL TC-TC 65W CA-B014",
    category: "Cables",
    price: 1800,
    oldPrice: 2124,
    description: "Code 4176 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-7",
    name: "CBL TC-TC 65W CA-B016 2M",
    category: "Cables",
    price: 2250,
    oldPrice: 2655,
    description: "Code 4178 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-8",
    name: "CBL TC-IP 35W CA-B015",
    category: "Cables",
    price: 1550,
    oldPrice: 1829,
    description: "Code 4175 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-9",
    name: "CBL NP TC/IP CB11-27W",
    category: "Cables",
    price: 1950,
    oldPrice: 2301,
    description: "Code 4151 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-10",
    name: "CBL NPDN CB12 TC-TC",
    category: "Cables",
    price: 750,
    oldPrice: 885,
    description: "Code 4152 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-11",
    name: "CBL ASPOR TC-A165",
    category: "Cables",
    price: 590,
    oldPrice: 697,
    description: "Code 4184 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-12",
    name: "CBL ASPOR IP X-A163",
    category: "Cables",
    price: 640,
    oldPrice: 756,
    description: "Code 4022 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-13",
    name: "CBL MX-AX21 LIGHTNING TO AUX",
    category: "Cables",
    price: 550,
    oldPrice: 649,
    description: "Code 4198 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-14",
    name: "CHARGE OTG 3-1 TC MX-AX49",
    category: "Smart Gadgets",
    price: 1280,
    oldPrice: 1511,
    description: "Code 7251 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    badge: "Tech",
  },
  {
    id: "sheet-15",
    name: "HF COVERTER IP AUX 02",
    category: "Audio Gear",
    price: 550,
    oldPrice: 649,
    description: "Code 7258 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-16",
    name: "HF COVERTER TC AUX 01",
    category: "Audio Gear",
    price: 440,
    oldPrice: 520,
    description: "Code 7259 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-17",
    name: "CAR DOCK USB+PD BOXU 002",
    category: "Car Accessories",
    price: 390,
    oldPrice: 461,
    description: "Code 5042 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    badge: "Auto",
  },
  {
    id: "sheet-18",
    name: "CAR G7 BLUETOOTH",
    category: "Car Accessories",
    price: 840,
    oldPrice: 992,
    description: "Code 2430 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    badge: "Auto",
  },
  {
    id: "sheet-19",
    name: "CAR CHGR 30W ZD-010 TC",
    category: "Car Accessories",
    price: 630,
    oldPrice: 744,
    description: "Code 5037 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    badge: "Auto",
  },
  {
    id: "sheet-20",
    name: "CAR SUPER FAST CHARGER 4IN1 STAR LIGHT",
    category: "Car Accessories",
    price: 2900,
    oldPrice: 3422,
    description: "Code 5028 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    badge: "Auto",
  },
  {
    id: "sheet-21",
    name: "DOCK 2PIN BOXU CH-C001",
    category: "Chargers",
    price: 280,
    oldPrice: 331,
    description: "Code 4547 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-22",
    name: "DOCK SAM 45W AAA",
    category: "Chargers",
    price: 2150,
    oldPrice: 2537,
    description: "Code 4553 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-23",
    name: "DOCK 25W PD TC",
    category: "Chargers",
    price: 950,
    oldPrice: 1121,
    description: "Code 4552 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-24",
    name: "DOCK IP 5W-3PIN (AAA)",
    category: "Chargers",
    price: 900,
    oldPrice: 1062,
    description: "Code 2218 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-25",
    name: "DOCK 30W GOOGLE PD",
    category: "Chargers",
    price: 2250,
    oldPrice: 2655,
    description: "Code 4522 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-26",
    name: "CBL 30W GOOGLE TC-TC",
    category: "Cables",
    price: 440,
    oldPrice: 520,
    description: "Code 4197 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-27",
    name: "CHGR NIPUDUN CH50 TC",
    category: "Chargers",
    price: 850,
    oldPrice: 1003,
    description: "Code 2281 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-28",
    name: "CHGR 45W TC-TC N-CH04",
    category: "Chargers",
    price: 2100,
    oldPrice: 2478,
    description: "Code 3912 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-29",
    name: "CHGR 25W TC-TC- N-CH05",
    category: "Chargers",
    price: 1800,
    oldPrice: 2124,
    description: "Code 2298 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-30",
    name: "CAR MOUNT",
    category: "Car Accessories",
    price: 300,
    oldPrice: 354,
    description: "Code 4621 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    badge: "Auto",
  },
  {
    id: "sheet-31",
    name: "PHONE BRACKET K330",
    category: "Smart Gadgets",
    price: 300,
    oldPrice: 354,
    description: "Code 4631 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    badge: "Tech",
  },
  {
    id: "sheet-32",
    name: "AIRPODS PERO 2 SPIGEN 2-IN-1-2CLR",
    category: "Audio Gear",
    price: 550,
    oldPrice: 649,
    description: "Code 4368 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-33",
    name: "AIRPOD PRO2 PROTECTIVE",
    category: "Audio Gear",
    price: 300,
    oldPrice: 354,
    description: "Code 4377 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-34",
    name: "SIM PIN",
    category: "Phone Accessories",
    price: 15,
    oldPrice: 18,
    description: "Code 7070 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    badge: "Accessory",
  },
  {
    id: "sheet-35",
    name: "CBL PROTECTOR",
    category: "Cables",
    price: 50,
    oldPrice: 59,
    description: "Code 9252 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    badge: "Cable",
  },
  {
    id: "sheet-36",
    name: "SMART WACH 4 IN 1 TWS-55",
    category: "Wearables",
    price: 1950,
    oldPrice: 2301,
    description: "Code 9676 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80",
    badge: "Watch",
  },
  {
    id: "sheet-37",
    name: "MIC WIRELESS TC 2.4G",
    category: "Audio Gear",
    price: 2600,
    oldPrice: 3068,
    description: "Code 7012 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-38",
    name: "MIC WIRELESS F11-2 TC-IP",
    category: "Audio Gear",
    price: 2450,
    oldPrice: 2891,
    description: "Code 7013 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-39",
    name: "MIC BT K9 IP 30MM",
    category: "Audio Gear",
    price: 1550,
    oldPrice: 1829,
    description: "Code 7021 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-40",
    name: "MIC LAVALIER GL-121 TC",
    category: "Audio Gear",
    price: 490,
    oldPrice: 579,
    description: "Code 8411 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-41",
    name: "MIC LAVALIER GL-119",
    category: "Audio Gear",
    price: 440,
    oldPrice: 520,
    description: "Code 8410 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-42",
    name: "MIC LAVALIER IP/AUX JH-041",
    category: "Audio Gear",
    price: 630,
    oldPrice: 744,
    description: "Code 7254 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-43",
    name: "HF IP LIGHTNING ZM-826",
    category: "Audio Gear",
    price: 1650,
    oldPrice: 1947,
    description: "Code 3608 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-44",
    name: "HF PAPADA LF 200",
    category: "Audio Gear",
    price: 340,
    oldPrice: 402,
    description: "Code 2802 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-45",
    name: "HF CELEBRAT G37/38 TC",
    category: "Audio Gear",
    price: 490,
    oldPrice: 579,
    description: "Code 3755 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-46",
    name: "HF CELEBRAT TC D12/D13",
    category: "Audio Gear",
    price: 540,
    oldPrice: 638,
    description: "Code 3801 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-47",
    name: "HF CELEBRAT G27",
    category: "Audio Gear",
    price: 330,
    oldPrice: 390,
    description: "Code 3787 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-48",
    name: "DOCK PROTECTOR SET 5-1",
    category: "Chargers",
    price: 430,
    oldPrice: 508,
    description: "Code 4376 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    badge: "Charger",
  },
  {
    id: "sheet-49",
    name: "CAR HOLDER BOXU 01",
    category: "Car Accessories",
    price: 740,
    oldPrice: 874,
    description: "Code 4652 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    badge: "Auto",
  },
  {
    id: "sheet-50",
    name: "BIKE HOLDER BOXU HD-02",
    category: "Smart Gadgets",
    price: 740,
    oldPrice: 874,
    description: "Code 4653 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    badge: "Tech",
  },
  {
    id: "sheet-51",
    name: "BIKE HOLDER BOXU HD-03",
    category: "Smart Gadgets",
    price: 690,
    oldPrice: 815,
    description: "Code 4655 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    badge: "Tech",
  },
  {
    id: "sheet-52",
    name: "SMART WATCH WISME-X51 MINI",
    category: "Wearables",
    price: 2950,
    oldPrice: 3481,
    description: "Code 9675 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80",
    badge: "Watch",
  },
  {
    id: "sheet-53",
    name: "SMART WATCH MK 38 AMOLED",
    category: "Wearables",
    price: 3650,
    oldPrice: 4307,
    description: "Code 9677 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80",
    badge: "Watch",
  },
  {
    id: "sheet-54",
    name: "PB VENDNS 10000Mah PB058",
    category: "Power Banks",
    price: 2250,
    oldPrice: 2655,
    description: "Code 1742 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    badge: "Power",
  },
  {
    id: "sheet-55",
    name: "PB VEN-DENS-PB041 mAh 10000",
    category: "Power Banks",
    price: 1650,
    oldPrice: 1947,
    description: "Code 1797 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    badge: "Power",
  },
  {
    id: "sheet-56",
    name: "PB BOXU PB-01 10000mAh",
    category: "Power Banks",
    price: 1850,
    oldPrice: 2183,
    description: "Code 1788 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    badge: "Power",
  },
  {
    id: "sheet-57",
    name: "PB-02 BOXU 20000mAh",
    category: "Power Banks",
    price: 2750,
    oldPrice: 3245,
    description: "Code 1789 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    badge: "Power",
  },
  {
    id: "sheet-58",
    name: "PB-06 BOXU 20000mAh",
    category: "Power Banks",
    price: 3750,
    oldPrice: 4425,
    description: "Code 1708 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    badge: "Power",
  },
  {
    id: "sheet-59",
    name: "SOUNDCORE R50i ANKER 12M",
    category: "Audio Gear",
    price: 5950,
    oldPrice: 7021,
    description: "Code 2804 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-60",
    name: "AIRPODS PRO 2 ANC A6(W)",
    category: "Audio Gear",
    price: 2650,
    oldPrice: 3127,
    description: "Code 3605 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-61",
    name: "HF BT NECK BAND SOUNDCORE U2i",
    category: "Audio Gear",
    price: 4950,
    oldPrice: 5841,
    description: "Code 2880 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    badge: "Audio",
  },
  {
    id: "sheet-62",
    name: "TAB PEN YESIDO STO1",
    category: "Phone Accessories",
    price: 780,
    oldPrice: 921,
    description: "Code 5040 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    badge: "Accessory",
  },
  {
    id: "sheet-63",
    name: "DONGLE USB BT-5.0",
    category: "Phone Accessories",
    price: 290,
    oldPrice: 343,
    description: "Code 7225 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    badge: "Accessory",
  },
  {
    id: "sheet-64",
    name: "PB LITO LP11 10000mAh",
    category: "Power Banks",
    price: 2650,
    oldPrice: 3127,
    description: "Code 1725 | Supplier invoice item from TECH TOYS price sheet.",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    badge: "Power",
  },
];

const storageKey = "joytek-products-v3";
const authStorageKey = "joytek-admin-auth";
const adminCredentials = {
  username: "admin",
  password: "joytek123",
};
const imagePools = {
  cable: [
    "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
  ],
  charger: [
    "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1618577608401-58ee7d5f9d77?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  ],
  car: [
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  ],
  audio: [
    "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  ],
  watch: [
    "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=900&q=80",
  ],
  power: [
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1615526675051-a3a1f2b3b4cc?auto=format&fit=crop&w=900&q=80",
  ],
  accessory: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80",
  ],
  gadget: [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&w=900&q=80",
  ],
};
const cartCountElement = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const productGrid = document.getElementById("productGrid");
const resultsSummary = document.getElementById("resultsSummary");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const adminAuth = document.getElementById("adminAuth");
const adminPanel = document.getElementById("adminPanel");
const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");
const logoutButton = document.getElementById("logoutButton");
const productForm = document.getElementById("productForm");
const editingProductIdInput = document.getElementById("editingProductId");
const formStatus = document.getElementById("formStatus");
const clearFormButton = document.getElementById("clearFormButton");
const resetProductsButton = document.getElementById("resetProductsButton");
const inventoryTable = document.getElementById("inventoryTable");
const inventorySummary = document.getElementById("inventorySummary");
const metricProducts = document.getElementById("metricProducts");
const metricCategories = document.getElementById("metricCategories");
const metricStatus = document.getElementById("metricStatus");
const saveProductButton = document.getElementById("saveProductButton");

let cartCount = 0;
let currentQuery = "";

const formatPrice = (value) =>
  `Rs. ${new Intl.NumberFormat("en-LK", {
    maximumFractionDigits: 0,
  }).format(value)}`;

const pickImagePool = (product) => {
  const label = `${product.name} ${product.category}`.toLowerCase();

  if (label.includes("watch")) {
    return imagePools.watch;
  }

  if (label.includes("power bank") || label.includes("pb ")) {
    return imagePools.power;
  }

  if (
    label.includes("mic") ||
    label.includes("airpod") ||
    label.includes("soundcore") ||
    label.includes("hf ") ||
    label.includes("ear")
  ) {
    return imagePools.audio;
  }

  if (label.includes("car") || label.includes("bike mount") || label.includes("holder")) {
    return imagePools.car;
  }

  if (label.includes("dock") || label.includes("charger") || label.includes("chgr")) {
    return imagePools.charger;
  }

  if (label.includes("cbl") || label.includes("cable")) {
    return imagePools.cable;
  }

  if (label.includes("pen") || label.includes("dongle") || label.includes("sim") || label.includes("protector")) {
    return imagePools.accessory;
  }

  return imagePools.gadget;
};

const normalizeProducts = (products) =>
  products.map((product, index) => {
    const pool = pickImagePool(product);
    return {
      ...product,
      image: pool[index % pool.length],
    };
  });

const readProducts = () => {
  const saved = window.localStorage.getItem(storageKey);

  if (!saved) {
    const normalized = normalizeProducts(defaultProducts);
    window.localStorage.setItem(storageKey, JSON.stringify(normalized));
    return normalized;
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0
      ? normalizeProducts(parsed)
      : normalizeProducts(defaultProducts);
  } catch {
    return normalizeProducts(defaultProducts);
  }
};

const writeProducts = (products) => {
  window.localStorage.setItem(storageKey, JSON.stringify(normalizeProducts(products)));
};

const isAdminLoggedIn = () => window.localStorage.getItem(authStorageKey) === "true";

const setAdminSession = (value) => {
  window.localStorage.setItem(authStorageKey, value ? "true" : "false");
};

const updateCart = () => {
  cartCountElement.textContent = String(cartCount);
  cartButton.setAttribute("aria-label", `Cart contains ${cartCount} items`);
};

const createProductCard = (product) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.name = `${product.name} ${product.description}`.toLowerCase();
  card.dataset.category = product.category.toLowerCase();

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  imageWrap.appendChild(image);

  const header = document.createElement("div");
  header.className = "product-card-header";
  const tag = document.createElement("div");
  tag.className = "product-tag";
  tag.textContent = product.badge || product.category;
  const category = document.createElement("span");
  category.textContent = product.category;
  header.append(tag, category);

  const title = document.createElement("h3");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.textContent = product.description;

  const footer = document.createElement("div");
  footer.className = "product-card-footer";

  const priceRow = document.createElement("div");
  priceRow.className = "price-row";
  const price = document.createElement("strong");
  price.textContent = formatPrice(product.price);
  const oldPrice = document.createElement("span");
  oldPrice.textContent = product.oldPrice ? formatPrice(product.oldPrice) : "";
  priceRow.append(price, oldPrice);

  const button = document.createElement("button");
  button.className = "add-to-cart";
  button.type = "button";
  button.textContent = "Add to cart";
  button.addEventListener("click", () => {
    cartCount += 1;
    updateCart();
    button.textContent = "Added";
    button.disabled = true;
  });

  footer.append(priceRow, button);
  card.append(imageWrap, header, title, description, footer);

  return card;
};

const updateMetrics = (products) => {
  const categories = new Set(products.map((product) => product.category));
  metricProducts.textContent = String(products.length);
  metricCategories.textContent = String(categories.size);
  metricStatus.textContent = isAdminLoggedIn() ? "Unlocked" : "Locked";
};

const clearProductForm = () => {
  productForm.reset();
  editingProductIdInput.value = "";
  saveProductButton.textContent = "Save product";
};

const startEditingProduct = (productId) => {
  const product = readProducts().find((entry) => entry.id === productId);

  if (!product) {
    return;
  }

  editingProductIdInput.value = product.id;
  productForm.productName.value = product.name;
  productForm.productCategory.value = product.category;
  productForm.productPrice.value = product.price;
  productForm.productOldPrice.value = product.oldPrice || "";
  productForm.productDescription.value = product.description;
  productForm.productImage.value = product.image;
  productForm.productBadge.value = product.badge || "";
  saveProductButton.textContent = "Update product";
  formStatus.textContent = `Editing ${product.name}.`;
  window.location.hash = "admin";
};

const deleteProduct = (productId) => {
  const products = readProducts().filter((product) => product.id !== productId);
  writeProducts(products);
  formStatus.textContent = "Product deleted.";
  renderProducts();
};

const renderInventoryTable = () => {
  const products = readProducts();
  inventoryTable.innerHTML = "";
  inventorySummary.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;

  products.forEach((product) => {
    const row = document.createElement("div");
    row.className = "inventory-row";

    const details = document.createElement("div");
    details.className = "inventory-cell";
    const name = document.createElement("strong");
    name.textContent = product.name;
    const meta = document.createElement("span");
    meta.textContent = `${product.category} | ${formatPrice(product.price)}`;
    details.append(name, meta);

    const actions = document.createElement("div");
    actions.className = "inventory-actions";
    const editButton = document.createElement("button");
    editButton.className = "mini-btn";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      startEditingProduct(product.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "mini-btn danger";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      deleteProduct(product.id);
    });

    actions.append(editButton, deleteButton);
    row.append(details, actions);
    inventoryTable.appendChild(row);
  });
};

const syncAdminView = () => {
  const loggedIn = isAdminLoggedIn();
  adminAuth.classList.toggle("is-hidden", loggedIn);
  adminPanel.classList.toggle("is-hidden", !loggedIn);
  updateMetrics(readProducts());
};

const renderProducts = () => {
  const products = readProducts();
  productGrid.innerHTML = "";

  products.forEach((product) => {
    productGrid.appendChild(createProductCard(product));
  });

  updateMetrics(products);
  renderInventoryTable();
  filterProducts(currentQuery);
};

const filterProducts = (query) => {
  currentQuery = query.trim().toLowerCase();
  const productCards = Array.from(document.querySelectorAll(".product-card"));
  let visibleCount = 0;

  productCards.forEach((card) => {
    const name = card.dataset.name ?? "";
    const category = card.dataset.category ?? "";
    const matches = !currentQuery || name.includes(currentQuery) || category.includes(currentQuery);

    card.classList.toggle("is-hidden", !matches);

    if (matches) {
      visibleCount += 1;
    }
  });

  resultsSummary.textContent = currentQuery
    ? `Showing ${visibleCount} result${visibleCount === 1 ? "" : "s"} for "${query.trim()}"`
    : "Showing all JOYTEK products";
};

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (username === adminCredentials.username && password === adminCredentials.password) {
    setAdminSession(true);
    loginForm.reset();
    loginStatus.textContent = "Login successful. Admin backend unlocked.";
    syncAdminView();
    formStatus.textContent = "Welcome back. You can now manage products.";
    return;
  }

  loginStatus.textContent = "Invalid username or password.";
});

logoutButton.addEventListener("click", () => {
  setAdminSession(false);
  clearProductForm();
  syncAdminView();
  loginStatus.textContent = "You have been logged out.";
});

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!isAdminLoggedIn()) {
    formStatus.textContent = "Login required.";
    return;
  }

  const formData = new FormData(productForm);
  const products = readProducts();
  const editingId = String(formData.get("editingProductId") ?? "").trim();
  const product = {
    id: editingId || `joytek-${Date.now()}`,
    name: String(formData.get("productName") ?? "").trim(),
    category: String(formData.get("productCategory") ?? "").trim(),
    price: Number(formData.get("productPrice")),
    oldPrice: Number(formData.get("productOldPrice")) || 0,
    description: String(formData.get("productDescription") ?? "").trim(),
    image: String(formData.get("productImage") ?? "").trim(),
    badge: String(formData.get("productBadge") ?? "").trim() || "New",
  };

  const nextProducts = editingId
    ? products.map((entry) => (entry.id === editingId ? product : entry))
    : [product, ...products];

  writeProducts(nextProducts);
  clearProductForm();
  formStatus.textContent = editingId
    ? `${product.name} was updated.`
    : `${product.name} was added to JOYTEK.`;
  renderProducts();
});

clearFormButton.addEventListener("click", () => {
  clearProductForm();
  formStatus.textContent = "Form cleared.";
});

resetProductsButton.addEventListener("click", () => {
  writeProducts(defaultProducts);
  clearProductForm();
  formStatus.textContent = "Demo products restored.";
  renderProducts();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts(searchInput.value);
});

searchInput.addEventListener("input", () => {
  filterProducts(searchInput.value);
});

updateCart();
syncAdminView();
renderProducts();
