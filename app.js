/**
 * CRAVECRAFT ARTISAN EATERY - CORE APPLICATION JAVASCRIPT
 * Handles Menu rendering, Live search & filter, Customization modal,
 * Reactive Cart state, Checkout flow, Live Order simulation & tracking,
 * and Order history.
 */

// ==========================================
// 1. MENU DATA STORE
// ==========================================
const MENU_DATA = [
  // Signature Burgers
  {
    id: "burger-truffle",
    name: "Truffle Smashed Double",
    category: "burgers",
    price: 16.50,
    prepTime: "15-20 min",
    calories: "780 kcal",
    rating: 4.95,
    reviewsCount: 382,
    isChefSpecial: true,
    isSpicy: false,
    dietary: ["halal"],
    image: "assets/images/truffle_burger.jpg",
    description: "Two prime smashed beef patties, melted aged cheddar, crispy smoked bacon, caramelized bourbon onions, and house black truffle aioli on a toasted butter brioche bun.",
    options: {
      sizes: [
        { label: "Double Patty (Standard)", priceOffset: 0 },
        { label: "Triple Patty Feast", priceOffset: 4.50 },
        { label: "Single Light", priceOffset: -2.50 }
      ],
      addOns: [
        { id: "extra-truffle", label: "Extra Truffle Aioli Dip", price: 1.50 },
        { id: "crispy-bacon", label: "Extra Smoked Bacon", price: 2.25 },
        { id: "avocado-slice", label: "Fresh Sliced Avocado", price: 2.00 },
        { id: "pickled-jalapeno", label: "Pickled Jalapeños", price: 1.00 },
        { id: "fried-egg", label: "Sunny-Side Fried Egg", price: 1.75 }
      ],
      spiceLevels: ["Not Spicy", "Mild", "Spicy 🔥"]
    }
  },
  {
    id: "burger-smoky-bbq",
    name: "Smoked Texas BBQ Stack",
    category: "burgers",
    price: 15.75,
    prepTime: "15-18 min",
    calories: "820 kcal",
    rating: 4.88,
    reviewsCount: 245,
    isChefSpecial: false,
    isSpicy: false,
    dietary: ["halal"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    description: "Slow-smoked beef patty, hickory brown sugar BBQ glaze, beer-battered onion rings, pepper jack cheese, and tangy slaw.",
    options: {
      sizes: [
        { label: "Standard 8oz", priceOffset: 0 },
        { label: "Double Stack 16oz", priceOffset: 4.95 }
      ],
      addOns: [
        { id: "extra-onion-rings", label: "Extra Onion Rings", price: 2.00 },
        { id: "extra-cheese", label: "Extra Pepper Jack Cheese", price: 1.50 },
        { id: "bbq-dip", label: "Smoky BBQ Sauce Pot", price: 1.00 }
      ],
      spiceLevels: ["Mild Sweet", "Medium Smoky", "Extra Kick 🔥"]
    }
  },
  {
    id: "burger-crispy-chicken",
    name: "Buttermilk Nashville Hot Chicken",
    category: "burgers",
    price: 14.95,
    prepTime: "12-15 min",
    calories: "710 kcal",
    rating: 4.92,
    reviewsCount: 419,
    isChefSpecial: true,
    isSpicy: true,
    dietary: ["halal", "spicy"],
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80",
    description: "24-hour buttermilk soaked crispy chicken breast dredged in fiery cayenne oil, dill pickles, and creamy garlic herb ranch on brioche.",
    options: {
      sizes: [
        { label: "Crispy Sandwich", priceOffset: 0 },
        { label: "Jumbo Deluxe + Fries", priceOffset: 3.50 }
      ],
      addOns: [
        { id: "extra-ranch", label: "Homemade Garlic Ranch", price: 1.25 },
        { id: "honey-drizzle", label: "Hot Honey Drizzle", price: 1.50 },
        { id: "colesslaw", label: "Extra Creamy Slaw", price: 1.50 }
      ],
      spiceLevels: ["Mild Tingle", "Medium Nashville 🔥", "Cluckin' Hot 🔥🔥", "Reaper Challenge 🔥🔥🔥"]
    }
  },

  // Wood-Fired Pizzas
  {
    id: "pizza-margherita",
    name: "Artisan Margherita D.O.P.",
    category: "pizzas",
    price: 17.50,
    prepTime: "12-15 min",
    calories: "850 kcal",
    rating: 4.97,
    reviewsCount: 520,
    isChefSpecial: true,
    isSpicy: false,
    dietary: ["vegetarian"],
    image: "assets/images/margherita_pizza.jpg",
    description: "San Marzano Italian plum tomatoes, creamy buffalo mozzarella di Campania, fresh sweet basil leaves, and 100% cold-pressed EVOO on 48-hr fermented leopard crust.",
    options: {
      sizes: [
        { label: 'Medium 12"', priceOffset: 0 },
        { label: 'Large 16" (Family)', priceOffset: 5.50 }
      ],
      addOns: [
        { id: "burrata-crown", label: "Fresh Whole Burrata Top", price: 4.50 },
        { id: "truffle-oil", label: "Black Truffle Oil Drizzle", price: 2.00 },
        { id: "garlic-crust", label: "Garlic Herb Butter Crust", price: 1.50 },
        { id: "chili-flakes", label: "Calabrian Chili Oil", price: 1.00 }
      ],
      spiceLevels: ["Classic Non-Spicy", "Calabrian Spicy 🔥"]
    }
  },
  {
    id: "pizza-spicy-diavola",
    name: "Spicy Pepperoni & Hot Honey",
    category: "pizzas",
    price: 19.25,
    prepTime: "12-15 min",
    calories: "960 kcal",
    rating: 4.93,
    reviewsCount: 312,
    isChefSpecial: false,
    isSpicy: true,
    dietary: ["spicy"],
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80",
    description: "Crispy cup-and-char artisan pepperoni, spicy nduja, crushed tomato sauce, fresh mozzarella, finished with chili-infused wildflower honey.",
    options: {
      sizes: [
        { label: '12" Neapolitan', priceOffset: 0 },
        { label: '16" Sharing Size', priceOffset: 5.50 }
      ],
      addOns: [
        { id: "extra-pepperoni", label: "Double Cup Pepperoni", price: 3.00 },
        { id: "hot-honey-pot", label: "Extra Hot Honey Dipper", price: 1.50 },
        { id: "ricotta-dollops", label: "Whipped Ricotta Dollops", price: 2.50 }
      ],
      spiceLevels: ["Medium Spicy 🔥", "Fiery Diavola 🔥🔥"]
    }
  },

  // Fresh Bowls
  {
    id: "bowl-salmon-poke",
    name: "Signature Pacific Salmon Poke Bowl",
    category: "bowls",
    price: 16.95,
    prepTime: "10-12 min",
    calories: "540 kcal",
    rating: 4.96,
    reviewsCount: 460,
    isChefSpecial: true,
    isSpicy: false,
    dietary: ["gluten-free"],
    image: "assets/images/salmon_poke_bowl.jpg",
    description: "Sashimi-grade Norwegian salmon, Hass avocado, steamed edamame, crisp Japanese cucumber, ripe mango cubes, seaweed salad, and toasted sesame on warm jasmine sushi rice.",
    options: {
      sizes: [
        { label: "Regular Bowl", priceOffset: 0 },
        { label: "Protein Power Bowl (+50% Salmon)", priceOffset: 4.50 }
      ],
      addOns: [
        { id: "extra-avocado", label: "Extra Half Avocado", price: 2.00 },
        { id: "tamago-egg", label: "Japanese Sweet Tamago", price: 1.50 },
        { id: "spicy-mayo", label: "Spicy Sriracha Aioli", price: 1.00 },
        { id: "crispy-onions", label: "Crispy Fried Shallots", price: 0.75 }
      ],
      spiceLevels: ["Mild Sesame Soy", "Spicy Ponzu 🔥", "Wasabi Kick 🔥🔥"]
    }
  },
  {
    id: "bowl-mediterranean-falafel",
    name: "Green Goddess Falafel Harvest Bowl",
    category: "bowls",
    price: 14.50,
    prepTime: "10-12 min",
    calories: "490 kcal",
    rating: 4.87,
    reviewsCount: 198,
    isChefSpecial: false,
    isSpicy: false,
    dietary: ["vegan", "vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    description: "Crispy herb-packed golden falafels, roasted sweet potatoes, organic quinoa, cherry tomatoes, kalamata olives, house hummus, and lemon tahini dressing.",
    options: {
      sizes: [
        { label: "Standard Harvest Bowl", priceOffset: 0 },
        { label: "Mega Grain Feast", priceOffset: 3.00 }
      ],
      addOns: [
        { id: "extra-falafel", label: "3x Extra Falafel Balls", price: 2.50 },
        { id: "extra-hummus", label: "Garlic Hummus Scoop", price: 1.75 },
        { id: "warm-pita", label: "Toasted Garlic Pita", price: 1.50 }
      ],
      spiceLevels: ["Gentle Herb", "Harissa Spiced 🔥"]
    }
  },

  // Artisan Pasta
  {
    id: "pasta-truffle-mushroom",
    name: "Handmade Black Truffle Fettuccine",
    category: "pasta",
    price: 18.50,
    prepTime: "15-18 min",
    calories: "690 kcal",
    rating: 4.98,
    reviewsCount: 630,
    isChefSpecial: true,
    isSpicy: false,
    dietary: ["vegetarian"],
    image: "assets/images/truffle_pasta.jpg",
    description: "Hand-rolled egg fettuccine tossed in rich European butter, sautéed wild chanterelles and portobellos, shaved black truffles, 24-month Parmigiano-Reggiano, and cracked tellicherry pepper.",
    options: {
      sizes: [
        { label: "Classic Portion", priceOffset: 0 },
        { label: "Gourmet Grande (+40%)", priceOffset: 4.00 }
      ],
      addOns: [
        { id: "grilled-chicken", label: "Add Grilled Herb Chicken", price: 4.00 },
        { id: "jumbo-prawns", label: "Add 3x Pan-Seared Prawns", price: 5.50 },
        { id: "extra-parm", label: "Extra Shaved Parmigiano", price: 1.75 },
        { id: "garlic-bread", label: "Crispy Garlic Baguette", price: 2.50 }
      ],
      spiceLevels: ["Mild & Creamy", "Cracked Black Pepper Kick"]
    }
  },
  {
    id: "pasta-bolognese",
    name: "Slow-Braised Wagyu Bolognese",
    category: "pasta",
    price: 17.75,
    prepTime: "14-16 min",
    calories: "740 kcal",
    rating: 4.90,
    reviewsCount: 340,
    isChefSpecial: false,
    isSpicy: false,
    dietary: ["halal"],
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
    description: "8-hour slow simmered Wagyu beef ragù with San Marzano tomatoes, red wine reduction, fresh thyme, and wide pappardelle ribbons topped with aged ricotta salata.",
    options: {
      sizes: [
        { label: "Standard Bowl", priceOffset: 0 },
        { label: "Hearty Portion", priceOffset: 3.75 }
      ],
      addOns: [
        { id: "burrata-top", label: "Melt-in-mouth Burrata Cap", price: 4.50 },
        { id: "extra-meat-sauce", label: "Extra Wagyu Ragù Sauce", price: 3.00 },
        { id: "focaccia", label: "Rosemary Sea Salt Focaccia", price: 2.50 }
      ],
      spiceLevels: ["Classic Rich", "Arrabbiata Touch 🔥"]
    }
  },

  // Tacos & Sides
  {
    id: "tacos-crispy-chicken",
    name: "Baja Buttermilk Chicken Tacos (3 pcs)",
    category: "tacos",
    price: 13.95,
    prepTime: "10-14 min",
    calories: "590 kcal",
    rating: 4.89,
    reviewsCount: 280,
    isChefSpecial: false,
    isSpicy: true,
    dietary: ["halal", "spicy"],
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    description: "Three warm handmade corn tortillas filled with crispy spiced chicken, crunchy purple lime slaw, chipotle avocado crema, fresh cotija, and cilantro.",
    options: {
      sizes: [
        { label: "Trio (3 Tacos)", priceOffset: 0 },
        { label: "Fiesta Box (5 Tacos)", priceOffset: 5.50 }
      ],
      addOns: [
        { id: "guacamole-side", label: "House Guacamole & Chips", price: 3.50 },
        { id: "extra-salsa", label: "Charred Tomato Salsa", price: 1.25 },
        { id: "cheesy-queso", label: "Warm Queso Dip", price: 2.50 }
      ],
      spiceLevels: ["Mild Crema", "Medium Chipotle 🔥", "Fiery Habanero 🔥🔥"]
    }
  },
  {
    id: "side-truffle-fries",
    name: "Parmesan Truffle Shoestring Fries",
    category: "tacos",
    price: 7.50,
    prepTime: "8-10 min",
    calories: "420 kcal",
    rating: 4.94,
    reviewsCount: 510,
    isChefSpecial: false,
    isSpicy: false,
    dietary: ["vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    description: "Golden crispy potatoes tossed in white truffle oil, grated aged parmesan cheese, rosemary flakes, and sea salt with a side of garlic mayo.",
    options: {
      sizes: [
        { label: "Regular Basket", priceOffset: 0 },
        { label: "Large Sharing Bowl", priceOffset: 3.00 }
      ],
      addOns: [
        { id: "extra-truffle-dip", label: "Truffle Aioli Dip", price: 1.50 },
        { id: "bacon-crumbles", label: "Crispy Bacon Crumbles", price: 1.75 }
      ],
      spiceLevels: ["Classic Herb Salt", "Spicy Paprika Dust 🔥"]
    }
  },

  // Sweet Treats & Desserts
  {
    id: "dessert-cheesecake",
    name: "Basque Burnt Berry Cheesecake",
    category: "desserts",
    price: 9.50,
    prepTime: "Ready to Serve",
    calories: "460 kcal",
    rating: 4.98,
    reviewsCount: 380,
    isChefSpecial: true,
    isSpicy: false,
    dietary: ["vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    description: "Rich, caramelized crust with an ultra-creamy molten vanilla cream center, drizzled with wild blackberry reduction and fresh mint.",
    options: {
      sizes: [
        { label: "Generous Slice", priceOffset: 0 },
        { label: "Double Slice (2x)", priceOffset: 7.50 }
      ],
      addOns: [
        { id: "vanilla-gelato", label: "Madagascar Vanilla Gelato Scoop", price: 2.75 },
        { id: "pistachio-dust", label: "Toasted Pistachio Crumbs", price: 1.00 }
      ],
      spiceLevels: ["Sweet Delight"]
    }
  },
  {
    id: "dessert-tiramisu",
    name: "Artisan Espresso Tiramisù Jar",
    category: "desserts",
    price: 8.75,
    prepTime: "Ready to Serve",
    calories: "410 kcal",
    rating: 4.93,
    reviewsCount: 290,
    isChefSpecial: false,
    isSpicy: false,
    dietary: ["vegetarian"],
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    description: "Savoiardi ladyfingers soaked in single-origin cold brew espresso, layered with silky mascarpone zabaglione and dusted with Valrhona dark cocoa.",
    options: {
      sizes: [
        { label: "Mason Jar (Individual)", priceOffset: 0 },
        { label: "Twin Mason Jars (2x)", priceOffset: 7.00 }
      ],
      addOns: [
        { id: "extra-espresso-shot", label: "Cold Brew Espresso Shot", price: 1.50 }
      ],
      spiceLevels: ["Decadent Sweet"]
    }
  },

  // Craft Beverages
  {
    id: "drink-citrus-iced-tea",
    name: "Blood Orange & Mint Sparkling Tea",
    category: "drinks",
    price: 5.50,
    prepTime: "3-5 min",
    calories: "95 kcal",
    rating: 4.91,
    reviewsCount: 215,
    isChefSpecial: true,
    isSpicy: false,
    dietary: ["vegan", "vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    description: "Cold-steeped Darjeeling black tea infused with cold-pressed blood orange juice, crushed fresh garden mint, and effervescent sparkling soda.",
    options: {
      sizes: [
        { label: "Regular 16oz", priceOffset: 0 },
        { label: "Large 24oz", priceOffset: 1.50 }
      ],
      addOns: [
        { id: "chia-seeds", label: "Organic Chia Seeds", price: 0.75 },
        { id: "boba-pearls", label: "Honey Tapioca Pearls", price: 1.00 }
      ],
      spiceLevels: ["Standard Sweet (100%)", "Less Sweet (50%)", "Unsweetened (0%)"]
    }
  },
  {
    id: "drink-yuzu-lemonade",
    name: "Japanese Yuzu Lavender Lemonade",
    category: "drinks",
    price: 5.75,
    prepTime: "3-5 min",
    calories: "110 kcal",
    rating: 4.95,
    reviewsCount: 310,
    isChefSpecial: false,
    isSpicy: false,
    dietary: ["vegan", "vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
    description: "Tart Japanese yuzu citrus juice, French organic lavender syrup, fresh Meyer lemon, and crushed ice.",
    options: {
      sizes: [
        { label: "16oz Iced Cup", priceOffset: 0 },
        { label: "24oz Large Iced", priceOffset: 1.50 }
      ],
      addOns: [
        { id: "extra-lemon", label: "Fresh Lemon Wheel", price: 0.50 }
      ],
      spiceLevels: ["Refreshing Sweet", "Low Sugar"]
    }
  }
];

// Available Promo Codes
const PROMO_CODES = {
  "WELCOME20": { type: "percent", value: 20, minSubtotal: 0, desc: "20% off your entire order" },
  "FREESHIP": { type: "shipping", value: 3.99, minSubtotal: 0, desc: "Free delivery fee" },
  "TASTY10": { type: "fixed", value: 10.00, minSubtotal: 40.00, desc: "$10 off orders over $40" },
  "CRAVE5": { type: "fixed", value: 5.00, minSubtotal: 25.00, desc: "$5 off orders over $25" }
};

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
class Store {
  constructor() {
    this.cart = this.loadCart();
    this.appliedPromo = null;
    this.fulfillmentMode = "delivery"; // 'delivery' or 'pickup'
    this.tipPercent = 15;
    this.deliveryFee = 3.99;
    this.freeDeliveryThreshold = 35.00;
    this.taxRate = 0.0825; // 8.25%
    this.currentCategory = "all";
    this.searchQuery = "";
    this.dietaryFilters = new Set();
    this.sortBy = "popular";
    this.activeOrder = this.loadActiveOrder();
    this.orderHistory = this.loadOrderHistory();
  }

  loadCart() {
    try {
      const saved = localStorage.getItem("cravecraft_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem("cravecraft_cart", JSON.stringify(this.cart));
    } catch (e) {
      console.warn("Storage error:", e);
    }
  }

  loadActiveOrder() {
    try {
      const saved = localStorage.getItem("cravecraft_active_order");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  saveActiveOrder(order) {
    this.activeOrder = order;
    try {
      localStorage.setItem("cravecraft_active_order", JSON.stringify(order));
    } catch (e) {
      console.warn("Storage error:", e);
    }
  }

  loadOrderHistory() {
    try {
      const saved = localStorage.getItem("cravecraft_order_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  saveOrderHistory(order) {
    this.orderHistory.unshift(order);
    try {
      localStorage.setItem("cravecraft_order_history", JSON.stringify(this.orderHistory));
    } catch (e) {
      console.warn("Storage error:", e);
    }
  }

  // Cart Actions
  addToCart(item) {
    // Check if duplicate item with same options exists
    const existingIndex = this.cart.findIndex(cartItem => {
      return cartItem.dishId === item.dishId &&
        cartItem.sizeLabel === item.sizeLabel &&
        cartItem.spiceLevel === item.spiceLevel &&
        JSON.stringify(cartItem.addOns.map(a => a.id).sort()) === JSON.stringify(item.addOns.map(a => a.id).sort()) &&
        cartItem.specialNotes === item.specialNotes;
    });

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += item.quantity;
    } else {
      this.cart.push({
        id: "cart-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5),
        ...item
      });
    }

    this.saveCart();
    this.render();
  }

  updateQuantity(cartId, delta) {
    const item = this.cart.find(i => i.id === cartId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      this.cart = this.cart.filter(i => i.id !== cartId);
    }
    this.saveCart();
    this.render();
  }

  removeFromCart(cartId) {
    this.cart = this.cart.filter(i => i.id !== cartId);
    this.saveCart();
    this.render();
  }

  clearCart() {
    this.cart = [];
    this.appliedPromo = null;
    this.saveCart();
    this.render();
  }

  // Calculation Helpers
  getSubtotal() {
    return this.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  }

  getDiscountAmount() {
    if (!this.appliedPromo) return 0;
    const subtotal = this.getSubtotal();
    const promo = PROMO_CODES[this.appliedPromo];
    if (!promo || subtotal < (promo.minSubtotal || 0)) return 0;

    if (promo.type === "percent") {
      return (subtotal * promo.value) / 100;
    } else if (promo.type === "fixed") {
      return Math.min(promo.value, subtotal);
    } else if (promo.type === "shipping") {
      return this.fulfillmentMode === "delivery" ? this.deliveryFee : 0;
    }
    return 0;
  }

  getEffectiveDeliveryFee() {
    if (this.fulfillmentMode === "pickup") return 0;
    const subtotal = this.getSubtotal();
    if (subtotal >= this.freeDeliveryThreshold) return 0;
    if (this.appliedPromo === "FREESHIP") return 0;
    return this.deliveryFee;
  }

  getTaxAmount() {
    const discountedSubtotal = Math.max(0, this.getSubtotal() - this.getDiscountAmount());
    return discountedSubtotal * this.taxRate;
  }

  getTipAmount() {
    if (this.fulfillmentMode === "pickup") return 0;
    const subtotal = this.getSubtotal();
    return (subtotal * this.tipPercent) / 100;
  }

  getGrandTotal() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    const discount = this.getDiscountAmount();
    const delivery = this.getEffectiveDeliveryFee();
    const tax = this.getTaxAmount();
    const tip = this.getTipAmount();
    return Math.max(0, subtotal - discount + delivery + tax + tip);
  }

  getTotalItemsCount() {
    return this.cart.reduce((sum, i) => sum + i.quantity, 0);
  }

  render() {
    renderCart();
    renderHeaderBadges();
  }
}

const store = new Store();

// ==========================================
// 3. UI RENDERING & COMPONENT BUILDERS
// ==========================================

// Render Menu Cards
function renderMenu() {
  const grid = document.getElementById("dishesGrid");
  const countEl = document.getElementById("itemsCount");
  if (!grid) return;

  // Filter items
  let items = MENU_DATA.filter(item => {
    // Category match
    if (store.currentCategory !== "all" && item.category !== store.currentCategory) {
      return false;
    }
    // Search query match
    if (store.searchQuery) {
      const q = store.searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    // Dietary filter match
    if (store.dietaryFilters.size > 0) {
      for (const filter of store.dietaryFilters) {
        if (filter === "chef" && !item.isChefSpecial) return false;
        if (filter === "spicy" && !item.isSpicy) return false;
        if (["vegan", "vegetarian", "gluten-free"].includes(filter)) {
          if (!item.dietary.includes(filter)) return false;
        }
      }
    }
    return true;
  });

  // Sort items
  if (store.sortBy === "price-asc") {
    items.sort((a, b) => a.price - b.price);
  } else if (store.sortBy === "price-desc") {
    items.sort((a, b) => b.price - a.price);
  } else if (store.sortBy === "rating") {
    items.sort((a, b) => b.rating - a.rating);
  } else {
    // Popular / default
    items.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }

  if (countEl) {
    countEl.textContent = `${items.length} ${items.length === 1 ? "dish" : "dishes"} available`;
  }

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🍽️</div>
        <h3 class="empty-title">No culinary matches found</h3>
        <p class="empty-desc">Try loosening your dietary filters or searching for something else like burgers, pizza, or pasta.</p>
        <button class="btn-primary" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(dish => {
    const dietaryIcons = dish.dietary.map(d => {
      if (d === "vegan") return `<span class="dietary-icon-badge">🥑 Vegan</span>`;
      if (d === "vegetarian") return `<span class="dietary-icon-badge">🌱 Veg</span>`;
      if (d === "gluten-free") return `<span class="dietary-icon-badge">🌾 Gluten-Free</span>`;
      if (d === "spicy") return `<span class="dietary-icon-badge">🔥 Spicy</span>`;
      return "";
    }).join("");

    return `
      <article class="dish-card" data-dish-id="${dish.id}">
        <div class="dish-image-wrap" onclick="openDishCustomizer('${dish.id}')">
          <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
          <div class="dish-badges-overlay">
            <span class="prep-time-badge">⏱️ ${dish.prepTime}</span>
            <div style="display:flex; gap:0.25rem;">
              ${dish.isChefSpecial ? '<span class="badge badge-accent" style="background:#FFEAA7; color:#D35400;">★ Chef Pick</span>' : ''}
              ${dietaryIcons}
            </div>
          </div>
        </div>
        <div class="dish-body">
          <div class="dish-meta-row">
            <div class="dish-rating">
              <span>★</span>
              <span>${dish.rating}</span>
              <span style="color:var(--text-subtle); font-weight:normal;">(${dish.reviewsCount})</span>
            </div>
            <span class="dish-calories">${dish.calories}</span>
          </div>
          <h3 class="dish-title" onclick="openDishCustomizer('${dish.id}')">${dish.name}</h3>
          <p class="dish-desc">${dish.description}</p>
          <div class="dish-footer">
            <div class="dish-price">$${dish.price.toFixed(2)}</div>
            <div class="dish-actions">
              <button class="btn-customize" onclick="openDishCustomizer('${dish.id}')">
                Customize
              </button>
              <button class="btn-add-quick" onclick="quickAddToCart('${dish.id}')" title="Quick Add to Cart">
                +
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Render Cart Drawer
function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const subtotalEl = document.getElementById("cartSubtotal");
  const deliveryEl = document.getElementById("cartDeliveryFee");
  const discountRow = document.getElementById("cartDiscountRow");
  const discountEl = document.getElementById("cartDiscount");
  const taxEl = document.getElementById("cartTax");
  const totalEl = document.getElementById("cartTotal");
  const meterFill = document.getElementById("shippingMeterFill");
  const meterText = document.getElementById("shippingMeterText");
  const checkoutBtn = document.getElementById("cartCheckoutBtn");
  const promoTagBox = document.getElementById("promoAppliedTag");

  if (!container) return;

  const subtotal = store.getSubtotal();
  const discount = store.getDiscountAmount();
  const delivery = store.getEffectiveDeliveryFee();
  const tax = store.getTaxAmount();
  const tip = store.getTipAmount();
  const grandTotal = store.getGrandTotal();
  const itemsCount = store.getTotalItemsCount();

  // Free shipping meter
  if (meterFill && meterText) {
    if (store.fulfillmentMode === "pickup") {
      meterText.innerHTML = `<span>Pickup Order</span> <span>Free</span>`;
      meterFill.style.width = "100%";
    } else if (subtotal >= store.freeDeliveryThreshold) {
      meterText.innerHTML = `<span>🎉 Free Delivery Unlocked!</span> <span>$0.00</span>`;
      meterFill.style.width = "100%";
    } else {
      const remaining = store.freeDeliveryThreshold - subtotal;
      const pct = Math.min(100, (subtotal / store.freeDeliveryThreshold) * 100);
      meterText.innerHTML = `<span>Add <strong>$${remaining.toFixed(2)}</strong> for Free Delivery</span> <span>$${subtotal.toFixed(2)} / $${store.freeDeliveryThreshold}</span>`;
      meterFill.style.width = `${pct}%`;
    }
  }

  // Render Cart Items
  if (store.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-view">
        <div class="cart-empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Explore our handcrafted menu and add delicious food to get started!</p>
        <button class="btn-primary" onclick="closeCartDrawer()">Browse Menu</button>
      </div>
    `;
    if (checkoutBtn) {
      checkoutBtn.disabled = true;
      checkoutBtn.innerHTML = `<span>Cart is Empty</span> <span>$0.00</span>`;
    }
  } else {
    container.innerHTML = store.cart.map(item => {
      const addOnsText = item.addOns.length > 0
        ? `+ ` + item.addOns.map(a => a.label).join(", ")
        : "";

      return `
        <div class="cart-item">
          <div class="cart-item-thumb">
            <img src="${item.image}" alt="${item.name}" />
          </div>
          <div class="cart-item-details">
            <div class="cart-item-name-row">
              <span class="cart-item-title">${item.name}</span>
              <button class="cart-item-delete-btn" onclick="store.removeFromCart('${item.id}')" title="Remove item">✕</button>
            </div>
            <div class="cart-item-modifiers">
              <div><strong>${item.sizeLabel}</strong> ${item.spiceLevel ? `• ${item.spiceLevel}` : ''}</div>
              ${addOnsText ? `<div style="color:var(--text-muted);">${addOnsText}</div>` : ''}
              ${item.specialNotes ? `<div style="font-style:italic; color:var(--text-subtle);">Note: "${item.specialNotes}"</div>` : ''}
            </div>
            <div class="cart-item-bottom">
              <span class="cart-item-price">$${(item.unitPrice * item.quantity).toFixed(2)}</span>
              <div class="qty-stepper">
                <button class="qty-btn" onclick="store.updateQuantity('${item.id}', -1)">-</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn" onclick="store.updateQuantity('${item.id}', 1)">+</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.innerHTML = `<span>Proceed to Checkout (${itemsCount})</span> <span>$${grandTotal.toFixed(2)}</span>`;
    }
  }

  // Promo Box
  if (promoTagBox) {
    if (store.appliedPromo) {
      const promo = PROMO_CODES[store.appliedPromo];
      promoTagBox.style.display = "flex";
      promoTagBox.innerHTML = `
        <span>🏷️ <strong>${store.appliedPromo}</strong> (${promo.desc})</span>
        <span class="promo-remove-btn" onclick="removePromoCode()">Remove</span>
      `;
    } else {
      promoTagBox.style.display = "none";
    }
  }

  // Update Bill Numbers
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (deliveryEl) {
    deliveryEl.textContent = delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`;
    if (delivery === 0) deliveryEl.style.color = "var(--secondary)";
    else deliveryEl.style.color = "inherit";
  }

  if (discountRow && discountEl) {
    if (discount > 0) {
      discountRow.style.display = "flex";
      discountEl.textContent = `-$${discount.toFixed(2)}`;
    } else {
      discountRow.style.display = "none";
    }
  }

  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${grandTotal.toFixed(2)}`;
}

// Render Header Cart Count Badge
function renderHeaderBadges() {
  const badge = document.getElementById("headerCartCount");
  const totalItems = store.getTotalItemsCount();
  if (badge) {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? "inline-block" : "none";
  }

  const fulfillmentPills = document.querySelectorAll(".fulfillment-btn");
  fulfillmentPills.forEach(pill => {
    if (pill.dataset.mode === store.fulfillmentMode) {
      pill.classList.add("active");
    } else {
      pill.classList.remove("active");
    }
  });
}

// ==========================================
// 4. DISH CUSTOMIZATION MODAL
// ==========================================
let currentCustomizingDish = null;
let currentCustomizingState = {
  sizeIndex: 0,
  selectedAddOns: new Set(),
  spiceLevel: "",
  specialNotes: "",
  quantity: 1
};

function openDishCustomizer(dishId) {
  const dish = MENU_DATA.find(d => d.id === dishId);
  if (!dish) return;

  currentCustomizingDish = dish;
  currentCustomizingState = {
    sizeIndex: 0,
    selectedAddOns: new Set(),
    spiceLevel: dish.options?.spiceLevels ? dish.options.spiceLevels[0] : "",
    specialNotes: "",
    quantity: 1
  };

  const modal = document.getElementById("customizerModal");
  const content = document.getElementById("customizerModalContent");
  if (!modal || !content) return;

  renderCustomizerModal();
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function renderCustomizerModal() {
  const dish = currentCustomizingDish;
  const state = currentCustomizingState;
  const content = document.getElementById("customizerModalContent");
  if (!dish || !content) return;

  // Calculate current unit price
  const basePrice = dish.price;
  const sizeOffset = dish.options?.sizes ? dish.options.sizes[state.sizeIndex].priceOffset : 0;
  let addOnsTotal = 0;
  if (dish.options?.addOns) {
    dish.options.addOns.forEach(addon => {
      if (state.selectedAddOns.has(addon.id)) {
        addOnsTotal += addon.price;
      }
    });
  }
  const unitPrice = basePrice + sizeOffset + addOnsTotal;
  const grandTotal = unitPrice * state.quantity;

  content.innerHTML = `
    <div class="custom-modal-hero">
      <img src="${dish.image}" alt="${dish.name}" />
    </div>
    <div class="modal-scroll-body">
      <div style="display:flex; justify-content:space-between; align-items:flex-start;">
        <div>
          <h2 style="font-family:var(--font-heading); font-size:1.5rem; font-weight:800;">${dish.name}</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-top:0.3rem;">${dish.description}</p>
        </div>
      </div>

      <div style="display:flex; gap:0.5rem; margin-top:0.75rem; flex-wrap:wrap;">
        <span class="badge badge-primary">⏱️ ${dish.prepTime}</span>
        <span class="badge badge-dark">🔥 ${dish.calories}</span>
        <span class="badge badge-accent">⭐ ${dish.rating} (${dish.reviewsCount} reviews)</span>
      </div>

      <!-- Size Options -->
      ${dish.options?.sizes ? `
        <div class="custom-option-group">
          <div class="option-group-title">
            <span>Choose Portion Size</span>
            <span class="option-required-tag">Required</span>
          </div>
          ${dish.options.sizes.map((s, idx) => `
            <div class="option-row ${state.sizeIndex === idx ? 'selected' : ''}" onclick="selectCustomSize(${idx})">
              <div class="option-label">
                <input type="radio" name="dishSize" ${state.sizeIndex === idx ? 'checked' : ''} />
                <span>${s.label}</span>
              </div>
              <div class="option-price">${s.priceOffset === 0 ? 'Standard' : (s.priceOffset > 0 ? `+$${s.priceOffset.toFixed(2)}` : `-$${Math.abs(s.priceOffset).toFixed(2)}`)}</div>
            </div>
          `).join("")}
        </div>
      ` : ''}

      <!-- Add-ons Selection -->
      ${dish.options?.addOns && dish.options.addOns.length > 0 ? `
        <div class="custom-option-group">
          <div class="option-group-title">
            <span>Add Extra Toppings & Sides</span>
            <span style="font-size:0.78rem; color:var(--text-muted);">Optional</span>
          </div>
          ${dish.options.addOns.map(addon => {
            const isSelected = state.selectedAddOns.has(addon.id);
            return `
              <div class="option-row ${isSelected ? 'selected' : ''}" onclick="toggleCustomAddOn('${addon.id}')">
                <div class="option-label">
                  <input type="checkbox" ${isSelected ? 'checked' : ''} />
                  <span>${addon.label}</span>
                </div>
                <div class="option-price">+$${addon.price.toFixed(2)}</div>
              </div>
            `;
          }).join("")}
        </div>
      ` : ''}

      <!-- Spice Level -->
      ${dish.options?.spiceLevels && dish.options.spiceLevels.length > 0 ? `
        <div class="custom-option-group">
          <div class="option-group-title">
            <span>Spice / Sweetness Preference</span>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            ${dish.options.spiceLevels.map(lvl => `
              <button class="dietary-checkbox-label ${state.spiceLevel === lvl ? 'selected' : ''}" onclick="selectSpiceLevel('${lvl}')" type="button">
                ${lvl}
              </button>
            `).join("")}
          </div>
        </div>
      ` : ''}

      <!-- Special Cooking Notes -->
      <div class="custom-option-group">
        <div class="option-group-title">
          <span>Special Instructions / Allergen Notes</span>
        </div>
        <textarea 
          id="customNotesInput" 
          placeholder="E.g., Sauce on the side, please remove onions, dressing separate..." 
          style="width:100%; padding:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); font-size:0.88rem; min-height:70px; outline:none;"
          oninput="currentCustomizingState.specialNotes = this.value"
        >${state.specialNotes}</textarea>
      </div>
    </div>

    <!-- Modal Footer Actions -->
    <div class="modal-footer-actions">
      <div class="qty-stepper" style="padding:0.35rem 0.5rem;">
        <button class="qty-btn" onclick="updateCustomQty(-1)">-</button>
        <span class="qty-value" style="font-size:1rem; min-width:30px;">${state.quantity}</span>
        <button class="qty-btn" onclick="updateCustomQty(1)">+</button>
      </div>
      <button class="btn-primary" style="flex-grow:1; justify-content:center;" onclick="confirmCustomDish()">
        <span>Add to Cart</span>
        <span>•</span>
        <span>$${grandTotal.toFixed(2)}</span>
      </button>
    </div>
  `;
}

function selectCustomSize(idx) {
  currentCustomizingState.sizeIndex = idx;
  renderCustomizerModal();
}

function toggleCustomAddOn(addonId) {
  if (currentCustomizingState.selectedAddOns.has(addonId)) {
    currentCustomizingState.selectedAddOns.delete(addonId);
  } else {
    currentCustomizingState.selectedAddOns.add(addonId);
  }
  renderCustomizerModal();
}

function selectSpiceLevel(lvl) {
  currentCustomizingState.spiceLevel = lvl;
  renderCustomizerModal();
}

function updateCustomQty(delta) {
  currentCustomizingState.quantity = Math.max(1, currentCustomizingState.quantity + delta);
  renderCustomizerModal();
}

function confirmCustomDish() {
  const dish = currentCustomizingDish;
  const state = currentCustomizingState;
  if (!dish) return;

  const size = dish.options?.sizes ? dish.options.sizes[state.sizeIndex] : { label: "Standard", priceOffset: 0 };
  const addOns = dish.options?.addOns
    ? dish.options.addOns.filter(a => state.selectedAddOns.has(a.id))
    : [];

  const unitPrice = dish.price + size.priceOffset + addOns.reduce((s, a) => s + a.price, 0);

  store.addToCart({
    dishId: dish.id,
    name: dish.name,
    image: dish.image,
    sizeLabel: size.label,
    addOns: addOns,
    spiceLevel: state.spiceLevel,
    specialNotes: state.specialNotes.trim(),
    unitPrice: unitPrice,
    quantity: state.quantity
  });

  closeDishCustomizer();
  showToast(`Added ${state.quantity}x ${dish.name} to cart! 🍽️`);
  openCartDrawer();
}

function quickAddToCart(dishId) {
  const dish = MENU_DATA.find(d => d.id === dishId);
  if (!dish) return;

  const size = dish.options?.sizes ? dish.options.sizes[0] : { label: "Standard", priceOffset: 0 };
  const spice = dish.options?.spiceLevels ? dish.options.spiceLevels[0] : "";

  store.addToCart({
    dishId: dish.id,
    name: dish.name,
    image: dish.image,
    sizeLabel: size.label,
    addOns: [],
    spiceLevel: spice,
    specialNotes: "",
    unitPrice: dish.price,
    quantity: 1
  });

  showToast(`Added ${dish.name} to cart! 🛒`);
}

function closeDishCustomizer() {
  const modal = document.getElementById("customizerModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

// ==========================================
// 5. CART & PROMO CONTROLS
// ==========================================
function openCartDrawer() {
  const drawer = document.getElementById("cartDrawerOverlay");
  if (drawer) {
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawerOverlay");
  if (drawer) {
    drawer.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function applyPromoCode() {
  const input = document.getElementById("promoInput");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (!code) return;

  if (PROMO_CODES[code]) {
    const promo = PROMO_CODES[code];
    const subtotal = store.getSubtotal();
    if (subtotal < promo.minSubtotal) {
      showToast(`Minimum order of $${promo.minSubtotal.toFixed(2)} required for ${code}`, "warning");
      return;
    }
    store.appliedPromo = code;
    input.value = "";
    store.render();
    showToast(`Promo code ${code} applied successfully! 🎉`, "success");
  } else {
    showToast("Invalid promo code. Try WELCOME20 or FREESHIP!", "error");
  }
}

function removePromoCode() {
  store.appliedPromo = null;
  store.render();
  showToast("Promo code removed.");
}

function setFulfillmentMode(mode) {
  store.fulfillmentMode = mode;
  store.render();
  showToast(`Switched to ${mode.toUpperCase()} mode 🛵`);
}

// ==========================================
// 6. CHECKOUT FLOW & SIMULATION
// ==========================================
let checkoutSelectedPayment = "card";
let checkoutScheduledTime = "asap";

function openCheckoutModal() {
  if (store.cart.length === 0) {
    showToast("Your cart is empty!", "warning");
    return;
  }
  closeCartDrawer();
  const modal = document.getElementById("checkoutModal");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    renderCheckoutSummary();
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function renderCheckoutSummary() {
  const summaryEl = document.getElementById("checkoutOrderReview");
  const checkoutSubmitBtn = document.getElementById("checkoutSubmitBtn");
  if (!summaryEl) return;

  const subtotal = store.getSubtotal();
  const discount = store.getDiscountAmount();
  const delivery = store.getEffectiveDeliveryFee();
  const tax = store.getTaxAmount();
  const tip = store.getTipAmount();
  const total = store.getGrandTotal();

  summaryEl.innerHTML = `
    <div style="background:var(--bg-alt); padding:1rem; border-radius:var(--radius-md); font-size:0.88rem;">
      <div style="font-weight:700; margin-bottom:0.5rem; color:var(--text-main);">Order Items (${store.getTotalItemsCount()} items)</div>
      ${store.cart.map(i => `
        <div style="display:flex; justify-content:space-between; margin-bottom:0.25rem; color:var(--text-muted);">
          <span>${i.quantity}x ${i.name} (${i.sizeLabel})</span>
          <span>$${(i.unitPrice * i.quantity).toFixed(2)}</span>
        </div>
      `).join("")}
      <hr style="border:none; border-top:1px dashed var(--border-light); margin:0.75rem 0;" />
      <div style="display:flex; justify-content:space-between; color:var(--text-muted);">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      ${discount > 0 ? `
        <div style="display:flex; justify-content:space-between; color:var(--secondary); font-weight:600;">
          <span>Discount (${store.appliedPromo})</span>
          <span>-$${discount.toFixed(2)}</span>
        </div>
      ` : ''}
      <div style="display:flex; justify-content:space-between; color:var(--text-muted);">
        <span>${store.fulfillmentMode === 'delivery' ? 'Delivery Fee' : 'Pickup'}</span>
        <span>${delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`}</span>
      </div>
      <div style="display:flex; justify-content:space-between; color:var(--text-muted);">
        <span>Estimated Tax (8.25%)</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div style="display:flex; justify-content:space-between; color:var(--text-muted);">
        <span>Driver Tip (${store.tipPercent}%)</span>
        <span>$${tip.toFixed(2)}</span>
      </div>
      <div style="display:flex; justify-content:space-between; font-weight:800; font-size:1.15rem; color:var(--text-main); margin-top:0.5rem; padding-top:0.5rem; border-top:1px solid var(--border-light);">
        <span>Total to Pay</span>
        <span style="color:var(--primary);">$${total.toFixed(2)}</span>
      </div>
    </div>
  `;

  if (checkoutSubmitBtn) {
    checkoutSubmitBtn.innerHTML = `<span>Place Order & Pay</span> <span>$${total.toFixed(2)}</span>`;
  }
}

function selectPaymentMethod(method) {
  checkoutSelectedPayment = method;
  const cards = document.querySelectorAll(".payment-method-card");
  cards.forEach(c => {
    if (c.dataset.payment === method) {
      c.classList.add("selected");
    } else {
      c.classList.remove("selected");
    }
  });

  const cardFields = document.getElementById("cardPaymentFields");
  if (cardFields) {
    cardFields.style.display = method === "card" ? "block" : "none";
  }
}

function selectTipPercent(pct) {
  store.tipPercent = pct;
  const btns = document.querySelectorAll(".tip-btn");
  btns.forEach(b => {
    if (parseInt(b.dataset.tip) === pct) {
      b.classList.add("selected");
    } else {
      b.classList.remove("selected");
    }
  });
  renderCheckoutSummary();
  store.render();
}

function submitCheckout(e) {
  e.preventDefault();

  const name = document.getElementById("checkoutName")?.value || "Valued Customer";
  const phone = document.getElementById("checkoutPhone")?.value || "+1 (555) 019-2834";
  const address = document.getElementById("checkoutAddress")?.value || "742 Evergreen Terrace";
  const apt = document.getElementById("checkoutApt")?.value || "";
  const instructions = document.getElementById("checkoutNotes")?.value || "";

  const submitBtn = document.getElementById("checkoutSubmitBtn");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Processing Order... ⏳</span>`;
  }

  setTimeout(() => {
    // Generate Order
    const orderId = "CC-" + Math.floor(100000 + Math.random() * 900000);
    const orderData = {
      orderId: orderId,
      timestamp: new Date().toISOString(),
      fulfillmentMode: store.fulfillmentMode,
      customer: { name, phone, address, apt, instructions },
      items: [...store.cart],
      pricing: {
        subtotal: store.getSubtotal(),
        discount: store.getDiscountAmount(),
        delivery: store.getEffectiveDeliveryFee(),
        tax: store.getTaxAmount(),
        tip: store.getTipAmount(),
        total: store.getGrandTotal(),
        promoCode: store.appliedPromo
      },
      paymentMethod: checkoutSelectedPayment,
      statusStep: 1, // 1: Confirmed, 2: Preparing, 3: On The Way, 4: Delivered
      statusText: "Order Confirmed & Received",
      etaMinutes: 28,
      driver: {
        name: "Alex Martinez",
        vehicle: "Silver Prius • CA #8CRAVE9",
        phone: "+1 (555) 234-5678"
      }
    };

    // Save Active Order & Order History
    store.saveActiveOrder(orderData);
    store.saveOrderHistory(orderData);
    store.clearCart();

    if (submitBtn) {
      submitBtn.disabled = false;
    }

    closeCheckoutModal();
    openTrackerModal(orderData);
    startOrderLiveSimulation();
    showToast(`Order #${orderId} confirmed! Tracking is live 🚀`, "success");
  }, 1200);
}

// ==========================================
// 7. REAL-TIME LIVE ORDER TRACKING
// ==========================================
let orderSimulationInterval = null;

function openTrackerModal(order = null) {
  const currentOrder = order || store.activeOrder;
  if (!currentOrder) {
    showToast("No active orders found.", "warning");
    return;
  }

  const modal = document.getElementById("trackerModal");
  if (!modal) return;

  renderTrackerView(currentOrder);
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeTrackerModal() {
  const modal = document.getElementById("trackerModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function renderTrackerView(order) {
  const container = document.getElementById("trackerModalBody");
  if (!container) return;

  const step = order.statusStep || 1;
  const isDelivery = order.fulfillmentMode === "delivery";

  const stepTitles = [
    { num: 1, title: "Order Confirmed", desc: "Your order has been sent to our kitchen head chef." },
    { num: 2, title: "Kitchen Prep in Progress", desc: "Fresh ingredients are sizzling on the grill & wood-fired oven." },
    { num: 3, title: isDelivery ? "Out for Delivery" : "Ready for Pickup", desc: isDelivery ? "Driver is en route with your insulated hot bag." : "Your meal is packaged warm at the front counter." },
    { num: 4, title: isDelivery ? "Delivered & Enjoy!" : "Order Picked Up", desc: "Bon appétit! We hope you love every bite." }
  ];

  let etaDisplay = `${order.etaMinutes} mins`;
  if (step === 4) etaDisplay = "Completed 🎉";
  else if (step === 3) etaDisplay = "8-12 mins";
  else if (step === 2) etaDisplay = "18-22 mins";

  container.innerHTML = `
    <div class="tracker-eta-card">
      <div class="eta-main">
        <p style="font-weight:600; text-transform:uppercase; letter-spacing:0.05em; font-size:0.75rem;">Estimated Arrival</p>
        <h2>${etaDisplay}</h2>
        <p>${stepTitles[step - 1].title}</p>
      </div>
      <div style="font-size:2.8rem;">
        ${step === 1 ? '📋' : (step === 2 ? '🍳' : (step === 3 ? (isDelivery ? '🛵' : '🛍️') : '🎉'))}
      </div>
    </div>

    <!-- Stepper List -->
    <div class="tracker-timeline">
      ${stepTitles.map(st => {
        const isCompleted = step > st.num;
        const isActive = step === st.num;
        const statusClass = isCompleted ? 'completed' : (isActive ? 'active' : '');
        return `
          <div class="timeline-step ${statusClass}">
            <div class="step-marker">
              ${isCompleted ? '✓' : st.num}
            </div>
            <div class="step-details">
              <h4>${st.title}</h4>
              <p>${st.desc}</p>
            </div>
          </div>
        `;
      }).join("")}
    </div>

    <!-- Driver or Location Card -->
    ${isDelivery ? `
      <div class="driver-card">
        <div class="driver-info-left">
          <div class="driver-avatar">🛵</div>
          <div>
            <div class="driver-name">${order.driver.name}</div>
            <div class="driver-vehicle">${order.driver.vehicle}</div>
          </div>
        </div>
        <button class="nav-icon-btn" onclick="alert('Calling courier: ${order.driver.phone}')" style="font-size:0.8rem; padding:0.4rem 0.85rem;">
          📞 Contact Driver
        </button>
      </div>
    ` : `
      <div class="driver-card">
        <div class="driver-info-left">
          <div class="driver-avatar">📍</div>
          <div>
            <div class="driver-name">CraveCraft Pickup Counter</div>
            <div class="driver-vehicle">854 Gourmet Blvd, Suite 100</div>
          </div>
        </div>
        <button class="nav-icon-btn" onclick="alert('Opening map directions to restaurant...')" style="font-size:0.8rem; padding:0.4rem 0.85rem;">
          🗺️ Directions
        </button>
      </div>
    `}

    <!-- Itemized Receipt Accordion -->
    <div style="background:var(--bg-alt); padding:1rem; border-radius:var(--radius-md); font-size:0.85rem; margin-bottom:1rem;">
      <div style="font-weight:700; margin-bottom:0.5rem; display:flex; justify-content:space-between;">
        <span>Order Summary (#${order.orderId})</span>
        <span style="color:var(--primary);">$${order.pricing.total.toFixed(2)}</span>
      </div>
      ${order.items.map(i => `
        <div style="display:flex; justify-content:space-between; margin-bottom:0.2rem; color:var(--text-muted);">
          <span>${i.quantity}x ${i.name}</span>
          <span>$${(i.unitPrice * i.quantity).toFixed(2)}</span>
        </div>
      `).join("")}
      <div style="margin-top:0.5rem; font-size:0.8rem; color:var(--text-subtle);">
        Delivering to: ${order.customer.address} ${order.customer.apt ? `(${order.customer.apt})` : ''}
      </div>
    </div>

    <!-- Live Simulation Controls -->
    <div class="sim-controls-card">
      <div style="font-size:0.82rem; color:var(--text-muted);">
        <strong>Demo Simulator:</strong> Status updates automatically
      </div>
      <button class="sim-btn" onclick="advanceOrderStep()">
        ⏩ Step ${step < 4 ? step + 1 : 'Reset'}
      </button>
    </div>
  `;
}

function startOrderLiveSimulation() {
  if (orderSimulationInterval) clearInterval(orderSimulationInterval);

  orderSimulationInterval = setInterval(() => {
    if (!store.activeOrder) return;
    if (store.activeOrder.statusStep < 4) {
      store.activeOrder.statusStep += 1;
      if (store.activeOrder.statusStep === 2) store.activeOrder.etaMinutes = 20;
      if (store.activeOrder.statusStep === 3) store.activeOrder.etaMinutes = 8;
      if (store.activeOrder.statusStep === 4) store.activeOrder.etaMinutes = 0;
      store.saveActiveOrder(store.activeOrder);
      renderTrackerView(store.activeOrder);
      showToast(`Order status updated: Step ${store.activeOrder.statusStep}/4`);
    } else {
      clearInterval(orderSimulationInterval);
    }
  }, 12000); // Progress every 12 seconds in demo
}

function advanceOrderStep() {
  if (!store.activeOrder) return;
  if (store.activeOrder.statusStep >= 4) {
    store.activeOrder.statusStep = 1;
    store.activeOrder.etaMinutes = 28;
  } else {
    store.activeOrder.statusStep += 1;
    if (store.activeOrder.statusStep === 2) store.activeOrder.etaMinutes = 20;
    if (store.activeOrder.statusStep === 3) store.activeOrder.etaMinutes = 8;
    if (store.activeOrder.statusStep === 4) store.activeOrder.etaMinutes = 0;
  }
  store.saveActiveOrder(store.activeOrder);
  renderTrackerView(store.activeOrder);
  showToast(`Advanced to step ${store.activeOrder.statusStep}!`);
}

// ==========================================
// 8. ORDER HISTORY MODAL
// ==========================================
function openOrderHistoryModal() {
  const modal = document.getElementById("orderHistoryModal");
  const body = document.getElementById("orderHistoryBody");
  if (!modal || !body) return;

  const orders = store.orderHistory;
  if (orders.length === 0) {
    body.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem;">
        <div style="font-size:3rem; margin-bottom:0.75rem;">📦</div>
        <h3 style="font-family:var(--font-heading); font-size:1.2rem; font-weight:700;">No previous orders</h3>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-top:0.3rem;">Place your first order to view receipt history and enjoy 1-click reordering.</p>
      </div>
    `;
  } else {
    body.innerHTML = orders.map(ord => {
      const dateStr = new Date(ord.timestamp).toLocaleDateString("en-US", {
        month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
      });
      return `
        <div style="background:var(--bg-alt); border:1px solid var(--border-light); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <div>
              <span style="font-weight:800; font-family:monospace;">#${ord.orderId}</span>
              <span style="font-size:0.78rem; color:var(--text-muted); margin-left:0.5rem;">${dateStr}</span>
            </div>
            <span class="badge ${ord.statusStep === 4 ? 'badge-secondary' : 'badge-primary'}">
              ${ord.statusStep === 4 ? 'Delivered' : 'Active Order'}
            </span>
          </div>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.75rem;">
            ${ord.items.map(i => `${i.quantity}x ${i.name}`).join(", ")}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px dashed var(--border-light); padding-top:0.75rem;">
            <span style="font-weight:800; font-size:1.05rem;">$${ord.pricing.total.toFixed(2)}</span>
            <div style="display:flex; gap:0.5rem;">
              <button class="nav-icon-btn" onclick="openTrackerModal(${JSON.stringify(ord).replace(/"/g, '&quot;')})" style="font-size:0.8rem; padding:0.35rem 0.75rem;">
                Track / Receipt
              </button>
              <button class="btn-primary" onclick="reorderItems(${JSON.stringify(ord.items).replace(/"/g, '&quot;')})" style="font-size:0.8rem; padding:0.35rem 0.85rem;">
                Reorder ↺
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeOrderHistoryModal() {
  const modal = document.getElementById("orderHistoryModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function reorderItems(items) {
  items.forEach(item => {
    store.addToCart({ ...item, id: undefined });
  });
  closeOrderHistoryModal();
  openCartDrawer();
  showToast("Reordered items added to your cart! 🛒", "success");
}

// ==========================================
// 9. REVIEW SUBMISSION MODAL
// ==========================================
function openReviewModal() {
  const modal = document.getElementById("reviewModal");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeReviewModal() {
  const modal = document.getElementById("reviewModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function submitReview(e) {
  e.preventDefault();
  const name = document.getElementById("reviewerName")?.value || "Satisfied Foodie";
  const dish = document.getElementById("reviewerDish")?.value || "Truffle Smashed Double";
  const comment = document.getElementById("reviewerComment")?.value || "Incredible culinary experience!";
  
  const reviewsContainer = document.getElementById("reviewsGridContainer");
  if (reviewsContainer) {
    const card = document.createElement("div");
    card.className = "review-card";
    card.style.animation = "fadeIn 0.5s ease";
    card.innerHTML = `
      <div>
        <div class="review-stars">★★★★★</div>
        <p class="review-quote">"${comment}"</p>
      </div>
      <div class="reviewer-meta">
        <div class="reviewer-avatar">${name.charAt(0).toUpperCase()}</div>
        <div>
          <div class="reviewer-name">${name}</div>
          <div class="reviewer-tag">Verified Order • ${dish}</div>
        </div>
      </div>
    `;
    reviewsContainer.prepend(card);
  }

  closeReviewModal();
  showToast("Thank you for your 5-star review! ⭐", "success");
}

// ==========================================
// 10. FILTER & SEARCH CONTROLS
// ==========================================
function setCategory(category) {
  store.currentCategory = category;
  const pills = document.querySelectorAll(".category-pill");
  pills.forEach(p => {
    if (p.dataset.category === category) {
      p.classList.add("active");
    } else {
      p.classList.remove("active");
    }
  });
  renderMenu();
}

function toggleDietaryFilter(filter) {
  if (store.dietaryFilters.has(filter)) {
    store.dietaryFilters.delete(filter);
  } else {
    store.dietaryFilters.add(filter);
  }

  const labels = document.querySelectorAll(".dietary-checkbox-label");
  labels.forEach(l => {
    if (l.dataset.filter === filter) {
      if (store.dietaryFilters.has(filter)) {
        l.classList.add("selected");
      } else {
        l.classList.remove("selected");
      }
    }
  });

  renderMenu();
}

function handleSearchInput(query) {
  store.searchQuery = query.trim();
  const clearBtns = document.querySelectorAll(".search-clear-btn");
  clearBtns.forEach(btn => {
    if (store.searchQuery.length > 0) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });
  renderMenu();
}

function clearSearch() {
  store.searchQuery = "";
  const inputs = document.querySelectorAll(".header-search-input, #mainSearchInput");
  inputs.forEach(i => i.value = "");
  const clearBtns = document.querySelectorAll(".search-clear-btn");
  clearBtns.forEach(btn => btn.classList.remove("visible"));
  renderMenu();
}

function handleSortChange(sortVal) {
  store.sortBy = sortVal;
  renderMenu();
}

function resetFilters() {
  store.currentCategory = "all";
  store.searchQuery = "";
  store.dietaryFilters.clear();
  store.sortBy = "popular";

  document.querySelectorAll(".category-pill").forEach(p => {
    if (p.dataset.category === "all") p.classList.add("active");
    else p.classList.remove("active");
  });

  document.querySelectorAll(".dietary-checkbox-label").forEach(l => {
    l.classList.remove("selected");
  });

  const searchInput = document.getElementById("headerSearchInput");
  if (searchInput) searchInput.value = "";

  renderMenu();
  showToast("All filters have been reset!");
}

function copyPromoCode(code) {
  navigator.clipboard.writeText(code).then(() => {
    showToast(`Copied code "${code}" to clipboard! 📋`, "success");
    // Also auto-populate into cart if cart promo input is available
    const promoInput = document.getElementById("promoInput");
    if (promoInput) promoInput.value = code;
  }).catch(() => {
    showToast(`Use promo code: ${code}`);
  });
}

// ==========================================
// 11. TOAST NOTIFICATION SYSTEM
// ==========================================
function showToast(message, type = "normal") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type === 'success' ? 'success' : ''}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : (type === 'warning' ? '⚠️' : '✨')}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==========================================
// 12. INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  store.render();

  // Keyboard shortcut '/' for search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      const searchInput = document.getElementById("headerSearchInput");
      if (searchInput) {
        searchInput.focus();
      }
    } else if (e.key === "Escape") {
      closeDishCustomizer();
      closeCartDrawer();
      closeCheckoutModal();
      closeTrackerModal();
      closeOrderHistoryModal();
      closeReviewModal();
    }
  });

  // If there is an active running order, resume simulation
  if (store.activeOrder && store.activeOrder.statusStep < 4) {
    startOrderLiveSimulation();
  }
});
