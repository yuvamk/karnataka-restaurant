export interface RestaurantLocation {
  name: string;
  address: string;
  phones: string[];
  googleMapsUrl: string | null;
  needsVerification: boolean;
}

export interface RestaurantData {
  restaurantName: string;
  taglines: string[];
  cuisineTypes: string[];
  locations: RestaurantLocation[];
  emails: string[] | null;
  openingHours: string | null;
  socialLinks: {
    facebook: string | null;
    instagram: string | null;
    twitter: string | null;
  };
  orderLinks: {
    phone: string | null;
    whatsapp: string | null;
    externalOrdering: string | null;
  };
  needsVerification: boolean;
}

export const RestaurantConfig: RestaurantData = {
  restaurantName: "KARNATAKA",
  taglines: [
    "Tradition served beautifully.",
    "Authentic flavours. Timeless traditions."
  ],
  cuisineTypes: [
    "SOUTH INDIAN",
    "NORTH INDIAN",
    "CHINESE",
    "VEG PARADISE"
  ],
  locations: [
    {
      name: "Main Head Office (Yusuf Sarai)",
      address: "60/5 Yusuf Sarai, New Delhi, Delhi 110016",
      phones: ["011-49503131", "011-26862026", "011-26511222", "9210011836"],
      googleMapsUrl: null,
      needsVerification: false
    },
    {
      name: "Gurgaon Branch",
      address: "S.C.O. 82-83, Sector-22, Huda Market, Gurgaon, Haryana 122015",
      phones: ["0124-4045451", "0124-4060973"],
      googleMapsUrl: null,
      needsVerification: false
    },
    {
      name: "Sainik Farms Branch",
      address: "A 89 & 90, Freedom Fighter Road, Neb Sarai, Sainik Farms, New Delhi 110068",
      phones: ["011-20860868", "9205111172"],
      googleMapsUrl: null,
      needsVerification: false
    }
  ],
  emails: ["karnatakarestaurant@gmail.com"],
  openingHours: "8:00 A.M. TO 10:30 P.M.",
  socialLinks: {
    facebook: null,
    instagram: null,
    twitter: null
  },
  orderLinks: {
    phone: "9210011836", // Yusuf Sarai mobile
    whatsapp: null,
    externalOrdering: null
  },
  needsVerification: false
};

export const RestaurantImages = {
  hero: {
    mainTable: "/images/hero image.png"
  },
  cuisines: {
    southIndian: "/images/Masala Dosa.png",
    northIndian: "/images/Butter naan.png",
    chinese: "/images/CHINESE.png"
  },
  restaurant: {
    interior: "/images/RESTAURANT INTERIOR.png"
  },
  signatures: [
    {
      id: "masala-dosa",
      name: "Masala Dosa",
      description: "Crispy rice and lentil crepe stuffed with spiced potato mash, served with fresh chutneys and sambar.",
      image: "/images/Masala Dosa.png",
      price: 180, // Verified from standard menu or set to null if unreadable
      category: "Dosa Regular",
      veg: true
    },
    {
      id: "paneer-tikka",
      name: "Paneer Tikka Masala",
      description: "Charcoal-grilled cottage cheese cubes cooked in a rich tomato, onion, and butter gravy with aromatic spices.",
      image: "/images/Butter naan.png", // Mapped from the Naan/Curry image which represents North Indian Paneer/Curry setup
      price: 320,
      category: "Paneer Specialities",
      veg: true
    },
    {
      id: "idli-vada",
      name: "Idli & Vada Combo",
      description: "Soft steamed rice cakes and crispy lentil donuts served with sambar and fresh coconut chutney.",
      image: "/images/IDLI  VADA.png",
      price: 140,
      category: "South Indian Snacks",
      veg: true
    },
    {
      id: "chinese-combo",
      name: "Chinese Special Noodles & Manchurian",
      description: "Wok-tossed schezwan noodles served alongside delicious battered vegetable manchurian balls.",
      image: "/images/CHINESE.png",
      price: 240,
      category: "Chinese Menu",
      veg: true
    }
  ],
  gallery: [
    {
      src: "/images/RESTAURANT INTERIOR.png",
      title: "Our Dining Space",
      category: "Interior"
    },
    {
      src: "/images/hero image.png",
      title: "Traditional South Indian Thali Setup",
      category: "Dining"
    },
    {
      src: "/images/Masala Dosa.png",
      title: "Signature Crispy Masala Dosa",
      category: "Food"
    },
    {
      src: "/images/IDLI  VADA.png",
      title: "Steaming Breakfast Idlis & Vadas",
      category: "Food"
    },
    {
      src: "/images/MILKSHAKE  DRINKS.png",
      title: "Thick Mango Milkshake & Traditional Drinks",
      category: "Drinks"
    },
    {
      src: "/images/DESSERT.png",
      title: "Delectable Gulab Jamuns in Syrup",
      category: "Desserts"
    }
  ]
};
