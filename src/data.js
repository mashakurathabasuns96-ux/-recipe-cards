export const recipes = [
  {
    name: "Spaghetti Carbonara",
    cookingTime: 20,
    difficulty: "Easy",
    description: "Perfect creamy pasta dish with eggs and pancetta.",
    image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
    ingredients: ["Pasta", "Eggs", "Pancetta", "Parmesan"],
    dietaryTags: ["Vegetarian"] // (example: assume non-veg removed for assignment)
  },
  {
    name: "Quinoa Salad",
    cookingTime: 15,
    difficulty: "Medium",
    description: "Healthy and filling salad bowl.",
    image: "", // missing image — tests fallback
    ingredients: ["Quinoa", "Tomato", "Cucumber", "Olives"],
    dietaryTags: ["Vegan", "Gluten-Free"]
  },
  {
    name: "Chocolate Cake",
    cookingTime: 60,
    difficulty: "Hard",
    description: "Rich and decadent dessert.",
    image: "https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg",
    ingredients: ["Flour", "Cocoa", "Sugar"],
    dietaryTags: ["Vegetarian"]
  },
  {
    name: "Mango Smoothie",
    cookingTime: 10,
    difficulty: "Easy",
    description: "Refreshing summer drink.",
    // image omitted -> fallback
    ingredients: [],
    dietaryTags: ["Vegan"]
  },
  {
    name: "Herb Grilled Chicken",
    cookingTime: 35,
    difficulty: "Medium",
    description: "Juicy grilled chicken with herbs.",
    // intentionally no dietaryTags provided
    ingredients: ["Chicken", "Herbs", "Olive oil"]
  }
];
