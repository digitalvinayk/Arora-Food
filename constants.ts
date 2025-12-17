import { MenuCategory, MenuItem } from './types';

// Updated App Details
export const APP_NAME = "Arora's";
export const WHATSAPP_NUMBER = "919216521039"; // Primary number from list
export const ADDRESS = "Shop No. 13, Sector 49-A, Chandigarh";
export const PHONE_NUMBERS = ["9216521039", "9216221039", "9217793448"];
export const OPENING_HOURS = "Mon - Sun: 10:00 AM - 11:00 PM";

export const OFFERS = [
  "Free Home Delivery on orders above ₹299/-",
  "Order above ₹299/- get Hot Gulab Jamun or Cold Drink Free"
];

// Hero Background Slides - Dynamic & Animated Style Prompts
export const HERO_SLIDES = [
  "macro extreme close-up of red chili powder explosion interacting with garlic cloves in mid-air, hyper-detailed particles, cinematic lighting, black background, 8k resolution, slow motion capture",
  "fresh basil leaves and red tomato slices splashing into crystal clear water, water droplets frozen in air, vibrant green and red colors, high speed photography, advertising quality",
  "chef tossing stir fry noodles in a wok with massive fire flame burst, flying vegetables, sparks and embers, dark kitchen background, dramatic rim lighting, action shot",
  "levitating indian spices turmeric powder coriander seeds and cumin exploding in air, macro detail of texture, dark luxury gold and black aesthetic, 8k"
];

// Updated Menu with Highly Distinct Image Prompts - Macro & Mouth Watering
export const MENU_ITEMS: MenuItem[] = [
  // Soups
  { 
    id: 's1', 
    name: 'Sweet Corn Soup', 
    price: 70, 
    category: MenuCategory.SOUP, 
    isVeg: true, 
    imagePrompt: 'macro food photography of sweet corn soup in white porcelain bowl, bright yellow corn kernels floating in glossy thick broth, garnished with fresh chopped green scallions, steam rising, soft studio lighting, 4k' 
  },
  { 
    id: 's2', 
    name: 'Manchow Soup', 
    price: 70, 
    category: MenuCategory.SOUP, 
    isVeg: true, 
    imagePrompt: 'close up shot of dark brown manchow soup, topped with generous pile of crispy fried noodles, chopped green chilies and ginger, steam swirling, asian spoon, dark moody background, appetizing' 
  },
  { 
    id: 's3', 
    name: 'Tomato Soup', 
    price: 70, 
    category: MenuCategory.SOUP, 
    isVeg: true, 
    imagePrompt: 'vibrant red tomato soup macro shot, artistic swirl of heavy white cream on surface, golden roasted bread croutons, fresh basil leaf garnish, condensation on spoon, rich texture' 
  },
  { 
    id: 's4', 
    name: 'Chicken Soup', 
    price: 90, 
    category: MenuCategory.SOUP, 
    isVeg: false, 
    imagePrompt: 'crystal clear chicken broth soup close up, shredded white chicken meat visible, diced orange carrots and green beans, healthy steam, glass bowl, bright natural lighting' 
  },
  { 
    id: 's5', 
    name: 'Hot & Sour Soup', 
    price: 70, 
    category: MenuCategory.SOUP, 
    isVeg: true, 
    imagePrompt: 'spicy hot and sour soup, dark soy broth, visible tofu cubes and wood ear mushrooms, glistening droplets of chili oil on surface, bamboo shoots, steam rising, macro detail' 
  },

  // Noodles
  { 
    id: 'n1', 
    name: 'Veg Chowmein', 
    price: 130, 
    category: MenuCategory.NOODLES, 
    isVeg: true, 
    imagePrompt: 'plate of veg chowmein noodles close up, glistening with soy sauce glaze, shredded cabbage carrots and capsicum, steam rising, wooden chopsticks holding noodles, depth of field' 
  },
  { 
    id: 'n2', 
    name: 'Paneer Chowmein', 
    price: 160, 
    category: MenuCategory.NOODLES, 
    isVeg: true, 
    imagePrompt: 'noodles stir fry with golden fried paneer cubes, green capsicum slices, onion petals, coated in dark soy sauce, black slate plate, dramatic lighting, delicious' 
  },
  { 
    id: 'n3', 
    name: 'Hakka Noodles', 
    price: 160, 
    category: MenuCategory.NOODLES, 
    isVeg: true, 
    imagePrompt: 'authentic veg hakka noodles, non-spicy, white noodles tossed with colorful red and yellow bell peppers, julienne carrots, cabbage, clean white plate, high key lighting, fresh look' 
  },
  { 
    id: 'n4', 
    name: 'Singapuri Noodles', 
    price: 160, 
    category: MenuCategory.NOODLES, 
    isVeg: true, 
    imagePrompt: 'singapore style vermicelli noodles, bright yellow turmeric color, tossed with curry leaves red chillies and cashew nuts, spicy and vibrant, macro shot' 
  },
  { 
    id: 'n5', 
    name: 'Chilly Garlic Chowmein', 
    price: 160, 
    category: MenuCategory.NOODLES, 
    isVeg: true, 
    imagePrompt: 'fiery red chilly garlic noodles, coated in red chilli paste, topped with burnt garlic bits and spring onions, smoke rising, spicy food photography, extreme close up' 
  },

  // Momos
  { 
    id: 'm1', 
    name: 'Steam Momos (8pcs)', 
    price: 100, 
    category: MenuCategory.MOMOS, 
    isVeg: true, 
    imagePrompt: 'steamed dumplings momos in bamboo basket, translucent white dough, glistening moisture, red spicy chutney dip on side, steam clouds, authentic tibetan street food style' 
  },
  { 
    id: 'm2', 
    name: 'Crunchy Momos', 
    price: 120, 
    category: MenuCategory.MOMOS, 
    isVeg: true, 
    imagePrompt: 'golden deep fried kurkure momos, crispy breadcrumb coating texture, mayonnaise dip swirl, dark slate platter, macro shot showing crunchiness' 
  },
  { 
    id: 'm3', 
    name: 'Tandoori Momos', 
    price: 120, 
    category: MenuCategory.MOMOS, 
    isVeg: true, 
    imagePrompt: 'tandoori momos marinated in red spices, charred black grill marks, tossed with onion rings and lemon juice, green mint chutney, smoky atmosphere, delicious' 
  },
  { 
    id: 'm4', 
    name: 'Gravy Momos', 
    price: 160, 
    category: MenuCategory.MOMOS, 
    isVeg: true, 
    imagePrompt: 'momos submerged in thick luscious red schezwan gravy, garnished with fresh chopped spring onion greens, deep black bowl, glossy sauce texture, mouth watering' 
  },

  // Rolls
  { 
    id: 'r1', 
    name: 'Paneer Kathi Roll', 
    price: 100, 
    category: MenuCategory.ROLLS, 
    isVeg: true, 
    imagePrompt: 'paneer kathi roll cut in half, cross section showing spiced paneer cubes and onions inside, flaky golden paratha wrap, mint chutney drip, close up food porn style' 
  },
  { 
    id: 'r2', 
    name: 'Mushroom Kathi Roll', 
    price: 120, 
    category: MenuCategory.ROLLS, 
    isVeg: true, 
    imagePrompt: 'mushroom kathi roll, golden brown paratha wrapped around sautéed mushroom and onion filling, held in hand with tissue, street food vibe, focus on filling' 
  },
  { 
    id: 'r3', 
    name: 'Chicken Kathi Roll', 
    price: 150, 
    category: MenuCategory.ROLLS, 
    isVeg: false, 
    imagePrompt: 'chicken kathi roll, flaky paratha, juicy roasted chicken chunks visible inside, sliced onions, lemon juice squeeze, vibrant colors, high resolution' 
  },
  { 
    id: 'r4', 
    name: 'Chicken Tikka Roll', 
    price: 150, 
    category: MenuCategory.ROLLS, 
    isVeg: false, 
    imagePrompt: 'open chicken tikka roll, bright red chicken tikka pieces, drizzle of white cream sauce, charred naan bread wrap, fresh cilantro, dramatic lighting' 
  },
  { 
    id: 'r5', 
    name: 'Chicken Seekh Kabab Roll', 
    price: 150, 
    category: MenuCategory.ROLLS, 
    isVeg: false, 
    imagePrompt: 'chicken seekh kabab roll, long cylindrical kebab wrapped in thin rumali roti, onion rings and green chutney, macro shot of juicy meat texture' 
  },

  // Chinese
  { 
    id: 'c1', 
    name: 'Veg Manchurian', 
    price: 160, 
    category: MenuCategory.CHINESE, 
    isVeg: true, 
    imagePrompt: 'veg manchurian dry balls, dark brown crispy coating, tossed in glossy soy garlic sauce, garnished with fresh coriander, macro shot of texture, appetizing' 
  },
  { 
    id: 'c2', 
    name: 'Cheese Chilly', 
    price: 200, 
    category: MenuCategory.CHINESE, 
    isVeg: true, 
    imagePrompt: 'chilly paneer dry, large square cottage cheese cubes, glossy red spicy sauce, diced onions and capsicum, steam rising, vibrant red and green colors, close up' 
  },
  { 
    id: 'c3', 
    name: 'Honey Chilly Potato', 
    price: 180, 
    category: MenuCategory.CHINESE, 
    isVeg: true, 
    imagePrompt: 'honey chilli potato fries, stacked potato strips, glossy honey glaze reflection, sprinkled with white sesame seeds, sticky and crispy texture, macro photography' 
  },
  { 
    id: 'c4', 
    name: 'Chilly Chicken', 
    price: 220, 
    category: MenuCategory.CHINESE, 
    isVeg: false, 
    imagePrompt: 'chilly chicken appetizer, fried chicken chunks tossed in dark red sauce with green slit chillies and capsicum, glossy finish, sesame seeds, dramatic food lighting' 
  },
  { 
    id: 'c5', 
    name: 'Golden Fried Chicken', 
    price: 240, 
    category: MenuCategory.CHINESE, 
    isVeg: false, 
    imagePrompt: 'plate of golden fried chicken wings, crispy batter coating, golden brown color, lemon wedges on side, tomato ketchup dip, pub style food photography' 
  },

  // Indian Veg
  { 
    id: 'iv1', 
    name: 'Dal Makhni', 
    price: 140, 
    category: MenuCategory.INDIAN_VEG, 
    isVeg: true, 
    imagePrompt: 'dal makhani top down shot, dark black lentils in rich gravy, artistic swirl of fresh white cream, dollop of yellow butter melting, copper bowl, naan bread background' 
  },
  { 
    id: 'iv2', 
    name: 'Channa Masala', 
    price: 150, 
    category: MenuCategory.INDIAN_VEG, 
    isVeg: true, 
    imagePrompt: 'channa masala curry, chickpeas in reddish brown thick masala, garnished with ginger julienne and fresh coriander, steam rising, stainless steel bowl, rustic' 
  },
  { 
    id: 'iv3', 
    name: 'Shahi Paneer', 
    price: 200, 
    category: MenuCategory.INDIAN_VEG, 
    isVeg: true, 
    imagePrompt: 'shahi paneer close up, soft paneer triangles in pale yellow rich creamy gravy, saffron strands, cashew nut paste texture, royal indian cuisine presentation' 
  },
  { 
    id: 'iv4', 
    name: 'Kadhai Paneer', 
    price: 200, 
    category: MenuCategory.INDIAN_VEG, 
    isVeg: true, 
    imagePrompt: 'kadhai paneer in traditional wok, spicy orange gravy, visible chunks of capsicum onion and whole spices, paneer cubes, coriander garnish, vibrant colors' 
  },
  { 
    id: 'iv5', 
    name: 'Malai Kofta', 
    price: 220, 
    category: MenuCategory.INDIAN_VEG, 
    isVeg: true, 
    imagePrompt: 'malai kofta macro shot, three golden fried kofta balls submerged in rich creamy white gravy, garnished with pomegranate seeds and pistachio slivers, luxury dining' 
  },

  // Indian Non Veg
  { 
    id: 'inv1', 
    name: 'Butter Chicken', 
    price: 280, 
    category: MenuCategory.INDIAN_NON_VEG, 
    isVeg: false, 
    imagePrompt: 'butter chicken macro, tender chicken piece in velvety orange tomato gravy, heavy cream swirl, sprinkle of kasuri methi, clay pot serving, mouth watering' 
  },
  { 
    id: 'inv2', 
    name: 'Kadhai Chicken', 
    price: 280, 
    category: MenuCategory.INDIAN_NON_VEG, 
    isVeg: false, 
    imagePrompt: 'kadhai chicken, chicken pieces coated in thick spicy masala with bell peppers, served in brass kadhai, steam rising, rustic north indian dhaba style' 
  },
  { 
    id: 'inv3', 
    name: 'Tawa Chicken', 
    price: 300, 
    category: MenuCategory.INDIAN_NON_VEG, 
    isVeg: false, 
    imagePrompt: 'tawa chicken cooked on flat griddle, dry masala coating chicken leg pieces, charred edges, lemon slices and green chillies on top, sizzling hot' 
  },
  { 
    id: 'inv4', 
    name: 'Chicken Seekh Kabab', 
    price: 280, 
    category: MenuCategory.INDIAN_NON_VEG, 
    isVeg: false, 
    imagePrompt: 'platter of chicken seekh kebabs, cylindrical grilled minced meat skewers, charred grill marks, onion ring salad, mint chutney, lemon wedge, appetizer' 
  },

  // Rice/Bread
  { 
    id: 'rb1', 
    name: 'Veg Fried Rice', 
    price: 150, 
    category: MenuCategory.RICE, 
    isVeg: true, 
    imagePrompt: 'bowl of veg fried rice close up, separate white rice grains, finely chopped orange carrots green beans and spring onions, steam, non-sticky texture' 
  },
  { 
    id: 'rb2', 
    name: 'Chicken Fried Rice', 
    price: 200, 
    category: MenuCategory.RICE, 
    isVeg: false, 
    imagePrompt: 'chicken fried rice macro, diced chicken pieces, scrambled egg bits, soy sauce colored rice, spring onion greens, indo-chinese street food style' 
  },
  { 
    id: 'rb3', 
    name: 'Egg Fried Rice', 
    price: 150, 
    category: MenuCategory.RICE, 
    isVeg: false, 
    imagePrompt: 'egg fried rice simple, yellow scrambled egg fluffy chunks mixed with white rice, scallion garnish, steam rising, comfort food' 
  },
  { 
    id: 'rb4', 
    name: 'Butter Naan', 
    price: 40, 
    category: MenuCategory.RICE, 
    isVeg: true, 
    imagePrompt: 'butter naan bread close up, teardrop shape, golden charred bubbles, generous amount of melting butter on surface, fresh from tandoor, texture detail' 
  },
];

export const PLACEHOLDER_IMG_BASE = "https://image.pollinations.ai/prompt";
