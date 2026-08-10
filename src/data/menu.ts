export interface MenuItem {
  name: string;
  description: string;
  price: number;
  vegetarian: boolean;
  needsVerification: boolean;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export const MenuData: MenuCategory[] = [
  {
    category: "South Indian Snacks",
    items: [
      {
        name: "Rasam with Papad",
        description: "Warm, spicy, and tangy rasam soup served with crispy papad.",
        price: 90,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Idli",
        description: "Soft steamed savory rice cakes, a South Indian staple.",
        price: 133,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Sambar Idli (Dip)",
        description: "Soft steamed idlis immersed in hot, flavor-packed lentil sambar.",
        price: 152,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Rava Idli",
        description: "Steamed semolina cakes spiced with mustard seeds, curry leaves, and nuts.",
        price: 165,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Vada",
        description: "Crispy deep-fried savory lentil donuts served with chutney.",
        price: 150,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Sambar Vada (Dip)",
        description: "Savory fried lentil vadas soaked in piping hot sambar.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Rasam Vada",
        description: "Savory fried vadas dipped in sour and spicy traditional rasam.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chow Chow Bath",
        description: "A combination of sweet rava kesari and savory khara bhath.",
        price: 142,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Idli Vada",
        description: "Combo platter containing one idli and one crispy vada.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dahivada",
        description: "Lentil dumplings soaked in creamy seasoned yogurt.",
        price: 115,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dahi Idli",
        description: "Soft steamed idli chunks topped with chilled seasoned yogurt.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Tawa Idli",
        description: "Idli cubes tossed on a griddle with spices, onions, and tomatoes.",
        price: 175,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dahi Vada",
        description: "Traditional savory lentil donuts soaked in seasoned dahi.",
        price: 175,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dahivada (2 Pcs)",
        description: "Double serving of soft lentil dumplings in sweet and savory yogurt.",
        price: 155,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Dosa Regular",
    items: [
      {
        name: "Plain Dosa",
        description: "Thin crispy golden crepe made from fermented rice-lentil batter.",
        price: 145,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Masala Dosa",
        description: "Crispy crepe filled with traditional tempered potato-onion mash.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Butter Plain Dosa",
        description: "Crispy plain dosa prepared with fresh butter.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Butter Masala Dosa",
        description: "Crispy golden crepe with potato filling cooked in rich butter.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Masala Dosa",
        description: "Savory crepe stuffed with spiced potato and chopped raw onions.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paper Plain Dosa",
        description: "Extra-long and thin paper-crisp plain crepe.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paper Masala Dosa",
        description: "Extra-thin crispy dosa loaded with spiced potatoes.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Dosa",
        description: "Crispy crepe stuffed with spiced grated paneer (cottage cheese).",
        price: 250,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mysore Plain Dosa",
        description: "Dosa spread internally with a special fiery garlic red chutney.",
        price: 270,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mysore Masala Dosa",
        description: "Spicy Mysore dosa loaded with seasoned potato mash.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mysore Paneer Dosa",
        description: "Spicy Mysore dosa filled with grated cottage cheese.",
        price: 290,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Rava Dosa",
    items: [
      {
        name: "Rava Plain Dosa",
        description: "Lacy, crispy crepe made from semolina batter.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Rava Masala Dosa",
        description: "Lacy semolina crepe stuffed with spiced potato mash.",
        price: 190,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Rava Dosa",
        description: "Crispy lacy semolina crepe studded with chopped green chillies and onions.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Rava Masala Dosa",
        description: "Onion rava dosa stuffed with seasoned potato filling.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Coconut Rava Dosa",
        description: "Semolina crepe prepared with fresh grated coconut shavings.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Coconut Rava Masala Dosa",
        description: "Coconut semolina crepe stuffed with savory spiced potato.",
        price: 270,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Coconut Rava Paneer Dosa",
        description: "Coconut semolina crepe stuffed with seasoned paneer.",
        price: 290,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Ghee Delicacies",
    items: [
      {
        name: "Ghee Roast Plain Dosa",
        description: "Super crispy golden crepe roasted with premium desi ghee.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Ghee Roast Masala Dosa",
        description: "Desi ghee roasted crepe filled with tempered potatoes.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Ghee Roast Rava Plain",
        description: "Lacy semolina crepe roasted in desi ghee.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Ghee Roast Rava Masala",
        description: "Desi ghee roasted lacy semolina crepe stuffed with potatoes.",
        price: 255,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Ghee Roast Paneer Dosa",
        description: "Desi ghee roasted crepe filled with spiced paneer mash.",
        price: 285,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Speciality Dosas",
    items: [
      {
        name: "Andhrapesarattu",
        description: "Traditional green gram (mung dal) crepe from Andhra Pradesh.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Set Dosa",
        description: "Soft, spongy, and thick crepes served in a set of three.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Spring Roll Dosa",
        description: "Crispy dosa rolled and stuffed with Indo-Chinese seasoned stir-fry vegetables.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Palak Plain Dosa",
        description: "Crispy crepe coated internally with fresh spinach puree.",
        price: 250,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Palak Masala Dosa",
        description: "Spinach puree coated crepe filled with potato mash.",
        price: 280,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Uthappam",
    items: [
      {
        name: "Plain Uthappam",
        description: "Thick savory rice and lentil pancake.",
        price: 150,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Uthappam",
        description: "Thick pancake topped with caramelized chopped onions.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Tomato Uthappam",
        description: "Thick pancake loaded with chopped onions and fresh tomatoes.",
        price: 190,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Capsicum Uthappam",
        description: "Thick pancake topped with green capsicums and onions.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mushroom Capsicum Uthappam",
        description: "Thick pancake loaded with fresh mushrooms and green capsicum.",
        price: 240,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "South Indian Rice",
    items: [
      {
        name: "Curd Rice",
        description: "Chilled rice mixed with seasoned curd and tempered with mustard seeds.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Lemon Rice",
        description: "Tangy rice tempered with lemon juice, curry leaves, and peanuts.",
        price: 190,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Tomato Rice",
        description: "Savory rice cooked with tomatoes, spices, and curry leaves.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Tamarind Rice",
        description: "Tangy rice cooked with a spiced traditional tamarind paste.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Special Platters",
    items: [
      {
        name: "South Indian Fixed Thali",
        description: "4 Pooris, Rice, Vegetables, Sambar, Rasam, Papad, Pickle, Dessert, and Curd.",
        price: 240,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Karnataka South Indian Platter",
        description: "Combination of Idli, Vada, Upma, Mini Masala Dosa or Uthapam, and sweet Rava Kesari.",
        price: 290,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Paneer Specialities",
    items: [
      {
        name: "Paneer Pasanda",
        description: "Paneer sandwiches stuffed with green chutney and nuts, cooked in rich gravy.",
        price: 250,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Lababdar",
        description: "Cottage cheese cubes cooked in a sweet-spicy tomato onion gravy with cream.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Makhani",
        description: "Paneer cubes cooked in smooth tomato, butter, and cashew cream sauce.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Tikka Masala",
        description: "Tandoor grilled paneer tikka cubes cooked in a rich spiced gravy.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Butter Masala",
        description: "Classic cottage cheese curry cooked in tomato and butter gravy.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Khoya Paneer Masala",
        description: "Rich curry made with paneer and milk solids (khoya) in a creamy base.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Shahi Paneer",
        description: "Royal cottage cheese curry cooked in white cashew nut gravy.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Vegetable Curries",
    items: [
      {
        name: "Veg. Peshawari",
        description: "Rich, aromatic vegetable curry cooked in Peshawari style spices.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Methi Matar Malai",
        description: "Fenugreek leaves and green peas in a sweet, rich cream-based gravy.",
        price: 250,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Khoya Kaju Matar Makhana",
        description: "Peas, cashew nuts, and lotus seeds in a rich milk solid gravy.",
        price: 270,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Matar Mushroom",
        description: "Green peas and fresh mushrooms in a spiced onion-tomato curry.",
        price: 290,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mushroom Masala",
        description: "Button mushrooms simmered in a thick onion, ginger, and garlic paste.",
        price: 285,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Channa Masala",
        description: "Spicy chickpeas simmered in tomato-onion gravy with masala.",
        price: 305,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Navratna Korma",
        description: "Classic mild curry featuring nine different fruits, nuts, and vegetables.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Aloo Gobhi",
        description: "Dry potato and cauliflower chunks tossed with ginger and spices.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Jeera Aloo",
        description: "Boiled potato cubes tossed with cumin seeds, turmeric, and dry mango powder.",
        price: 250,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Kashmiri Aloo",
        description: "Baby potatoes cooked in a tangy and spicy Kashmiri red chilli gravy.",
        price: 280,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Aloo Matar",
        description: "Classic home-style potato and green peas curry.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Methi Aloo",
        description: "Sautéed fresh fenugreek leaves and potato cubes with mild spices.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mix. Vegetable",
        description: "Assorted seasonal vegetables cooked in a dry spiced masala.",
        price: 250,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Handi",
        description: "Vegetables cooked in a handi clay pot with a spicy gravy.",
        price: 280,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Gobhi Masala",
        description: "Cauliflower chunks cooked in a thick spiced curry sauce.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg Makhanwala",
        description: "Seasonal vegetables in a rich, buttery, and sweetish tomato gravy.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Daal Makhni",
        description: "Creamy, slow-cooked whole black lentils with butter and cream.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Daal Fry",
        description: "Yellow dal cooked and tempered with butter, onions, tomatoes, and garlic.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Daal Tadka",
        description: "Yellow lentils cooked with spices and finished with a hot ghee temper.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dum Aloo",
        description: "Fried potatoes cooked slowly under pressure in a rich curry.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Breads",
    items: [
      {
        name: "Tandoori Roti",
        description: "Whole wheat flatbread baked in a clay oven.",
        price: 30,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Missi Roti",
        description: "Spiced chickpea flour flatbread baked in tandoor.",
        price: 75,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Butter Roti",
        description: "Whole wheat flatbread with a spread of fresh butter.",
        price: 45,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Tandoori Naan",
        description: "Leavened flatbread baked in tandoor.",
        price: 50,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Butter Naan",
        description: "Tandoori naan glazed with fresh butter.",
        price: 70,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Aloo Naan",
        description: "Leavened flatbread stuffed with spiced mashed potatoes.",
        price: 90,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Garlic Naan",
        description: "Leavened tandoori flatbread topped with minced garlic and butter.",
        price: 90,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Naan",
        description: "Flatbread stuffed with spiced cottage cheese.",
        price: 75,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Tandoori Paratha",
        description: "Flaky layered whole wheat flatbread.",
        price: 70,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Aloo Paratha",
        description: "Flaky whole wheat bread stuffed with seasoned potatoes.",
        price: 80,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Lachha Paratha",
        description: "Crispy multi-layered wheat flatbread.",
        price: 80,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Paratha",
        description: "Whole wheat flatbread stuffed with spiced paneer.",
        price: 90,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Pudina Paratha",
        description: "Wheat flatbread topped with dry mint powder and butter.",
        price: 80,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Aloo Kulcha",
        description: "Soft tandoori flatbread filled with spiced potato mash.",
        price: 70,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Onion Kulcha",
        description: "Soft flatbread stuffed with seasoned chopped onions.",
        price: 80,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Paneer Kulcha",
        description: "Soft tandoori flatbread stuffed with spiced paneer.",
        price: 95,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "North Indian Rice",
    items: [
      {
        name: "Steamed Rice",
        description: "Steamed premium basmati rice grains.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Jeera Rice",
        description: "Basmati rice tossed with roasted cumin seeds and ghee.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Kashmiri Pulao",
        description: "Basmati rice cooked with saffron, dry fruits, and fruits.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Biryani",
        description: "Aromatic slow-cooked basmati rice layered with spiced vegetables, served with raita.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Pulao",
        description: "Basmati rice cooked with fresh seasonal vegetables and spices.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dal Khichdi",
        description: "Healthy comfort food made of yellow lentils and rice cooked together.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "North Indian Fixed Thali",
        description: "Dal Paneer, Sabzi, Vegetable, Raita, Salad, Roti/Naan/Paratha, and Sweet.",
        price: 310,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Chinese Soups",
    items: [
      {
        name: "Cream of Tomato Soup",
        description: "Creamy rich tomato soup garnished with bread croutons.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Hot & Sour Veg. Soup",
        description: "Spicy and sour vegetable soup with mushrooms and soy sauce.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Sweet Corn Soup",
        description: "Mild, creamy soup with crushed sweet corn kernels and vegetables.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mushroom Soup",
        description: "Clear vegetable broth loaded with sliced button mushrooms.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Manchow Soup",
        description: "Spicy garlic-soy soup served with crispy dry noodles.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Clear Soup",
        description: "Light clear broth with finely chopped seasonal vegetables.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Spinach Soup",
        description: "Healthy and vibrant soup cooked with fresh spinach puree.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Chinese Main Course",
    items: [
      {
        name: "Chilli Paneer (Dry/Gravy)",
        description: "Paneer cubes tossed with capsicum, onion, and soy chilli sauce.",
        price: 290,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chilli Mushroom (Dry/Gravy)",
        description: "Fresh mushrooms tossed in a spicy, savory garlic and chilli soy glaze.",
        price: 290,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Manchurian (Dry/Gravy)",
        description: "Deep fried vegetable balls tossed in soy-ginger-garlic Manchurian sauce.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Vegetables Crispy (Dry)",
        description: "Battered and deep fried assorted vegetables tossed in spices.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Baby Corn Pepper Dry",
        description: "Crispy fried tender baby corn tossed with crushed black pepper and onions.",
        price: 280,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Hot Garlic Vegetables (Gravy)",
        description: "Assorted vegetables cooked in a spicy, fiery hot garlic soy sauce.",
        price: 280,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Baby Corn Mushroom in Hot Garlic",
        description: "Baby corn and button mushrooms cooked together in hot garlic sauce.",
        price: 280,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Sweet & Sour Vegetables",
        description: "Mixed vegetables cooked in a tangy pineapple-infused sweet and sour sauce.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chilli Potato",
        description: "Crispy fried potato wedges coated in sweet-spicy chilli sauce.",
        price: 240,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Gobi Manchurian (Dry/Gravy)",
        description: "Battered cauliflower florets cooked in a savory Manchurian sauce.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Chowmein",
        description: "Stir-fried noodles loaded with vegetables and soy seasoning.",
        price: 230,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chilli Garlic Chowmein",
        description: "Spicy noodles cooked with minced garlic and dry red chillies.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Singapore Chowmein",
        description: "Spicy curry-flavored noodles tossed with cabbage, carrots, and peppers.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Chopsuey",
        description: "Crispy fried noodles topped with a sweet-sour vegetable gravy.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Spring Roll",
        description: "Crispy thin sheets rolled with seasoned stir-fried vegetables.",
        price: 260,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Veg. Fried Rice",
        description: "Wok-tossed basmati rice cooked with carrots, beans, and soy sauce.",
        price: 220,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chilli Garlic Rice",
        description: "Wok-tossed rice flavored with burnt garlic and spicy chilli sauce.",
        price: 240,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Schezwan Fried Rice",
        description: "Fiery fried rice cooked with a strong kick of Schezwan peppercorn paste.",
        price: 240,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mixed Fried Rice",
        description: "Wok-tossed rice with mushrooms, baby corn, paneer, and vegetables.",
        price: 240,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Beverages Cold",
    items: [
      {
        name: "Badam Milk",
        description: "Sweet, chilled milk infused with saffron, cardamom, and almond chunks.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Masala Butter Milk",
        description: "Spiced churned buttermilk tempered with ginger, coriander, and curry leaves.",
        price: 95,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Lassi",
        description: "Thick sweet yogurt drink topped with a dollop of cream.",
        price: 110,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Cold Coffee",
        description: "Rich, chilled espresso blended with milk and sugar.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Cold Coffee with Ice Cream",
        description: "Cold coffee topped with a creamy scoop of vanilla ice cream.",
        price: 190,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Fresh Lime Soda",
        description: "Soda served with fresh lime juice, sugar syrup, and salt.",
        price: 110,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Soft Drinks",
        description: "Carbonated beverages served in a chilled glass.",
        price: 30,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Fresh Fruit Juices",
    items: [
      {
        name: "Fresh Lime Juice",
        description: "Freshly squeezed lime juice with ice water and sugar.",
        price: 110,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Water Melon Juice",
        description: "Refreshing juice squeezed from fresh watermelons.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mosambi Juice",
        description: "Freshly squeezed sweet lime juice.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Orange Juice",
        description: "Freshly squeezed juice of sweet oranges.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Pineapple Juice",
        description: "Freshly squeezed sweet and tangy pineapple chunks.",
        price: 170,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Grape Juice",
        description: "Freshly squeezed dark grape juice.",
        price: 200,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Milkshakes",
    items: [
      {
        name: "Vanilla Milkshake",
        description: "Thick, creamy milkshake made with pure vanilla essence.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Banana Milkshake",
        description: "Creamy milkshake blended with fresh ripe bananas.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Strawberry Milkshake",
        description: "Pink creamy milkshake blended with sweet strawberries.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chocolate Milkshake",
        description: "Rich, decadent milkshake made with dark cocoa syrup.",
        price: 190,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chikoo Milkshake",
        description: "Traditional milkshake made with fresh sapodilla (chikoo) fruit.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Mango Milkshake",
        description: "Thick, luscious milkshake made with ripe alphanso mango pulp.",
        price: 180,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Dry Fruit Milkshake",
        description: "Heavy rich milkshake blended with almonds, cashews, raisins, and figs.",
        price: 250,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Hot Beverages",
    items: [
      {
        name: "South Indian Filter Coffee",
        description: "Authentic strong decoction coffee brewed in a brass filter, frothed with hot milk.",
        price: 60,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Nescafe",
        description: "Chilled or hot instant coffee Nescafe style.",
        price: 75,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Chai / Tea",
        description: "Indian milk tea brewed with ginger and spices.",
        price: 55,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Bournvita",
        description: "Hot sweetened milk blended with Bournvita chocolate mix.",
        price: 110,
        vegetarian: true,
        needsVerification: false
      }
    ]
  },
  {
    category: "Sweets",
    items: [
      {
        name: "Rava Kesari",
        description: "Sweet semolina pudding made with pure ghee, sugar, and roasted cashews.",
        price: 160,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Payasam",
        description: "Traditional milk pudding cooked with rice or vermicelli and dry fruits.",
        price: 150,
        vegetarian: true,
        needsVerification: false
      },
      {
        name: "Gulab Jamun",
        description: "Soft sweet milk dumplings soaked in a warm sugar syrup.",
        price: 95,
        vegetarian: true,
        needsVerification: false
      }
    ]
  }
];
