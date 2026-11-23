(() => {
  window.NourishData = {
  "CATEGORIES": [
    {
      "id": "all",
      "label": "All Recipes"
    },
    {
      "id": "breakfast",
      "label": "Breakfast"
    },
    {
      "id": "salads",
      "label": "Salads"
    },
    {
      "id": "dressings",
      "label": "Dressings"
    },
    {
      "id": "quick",
      "label": "15-Min"
    },
    {
      "id": "onepot",
      "label": "One-Pot"
    },
    {
      "id": "slow",
      "label": "Worth the Time"
    },
    {
      "id": "juices",
      "label": "Juices"
    },
    {
      "id": "teas",
      "label": "Teas"
    }
  ],
  "CUISINES": [
    "All",
    "Ugandan",
    "Mediterranean",
    "Italian",
    "Asian"
  ],
  "HEALTH_GOALS": [
    "High-Protein",
    "Light & Lean",
    "Plant-Forward",
    "No Red Meat",
    "Low-Sugar"
  ],
  "AISLE_META": {
    "produce": {
      "label": "Fresh Market Produce",
      "order": 1
    },
    "greens": {
      "label": "Greens & Fresh Herbs",
      "order": 2
    },
    "protein": {
      "label": "Fish, Poultry & Meat",
      "order": 3
    },
    "grains": {
      "label": "Beans, Grains & G-Nuts",
      "order": 4
    },
    "pantry": {
      "label": "Spices, Oils & Pantry",
      "order": 5
    }
  },
  "HERB_SPICE_PAIRINGS": [
    {
      "ingredient": "Tilapia & Fish",
      "pairings": "Lemon or lime + Garlic + Fresh ginger + Turmeric + Coriander or Parsley",
      "why": "Citrus cuts fishiness while turmeric and ginger brighten lake fish with zero heavy frying."
    },
    {
      "ingredient": "Chicken (Breast / Kuroiler)",
      "pairings": "Garlic + Ginger + Rosemary or Thyme + Paprika + Cumin (or Plain Yogurt + Turmeric)",
      "why": "Yogurt + warm spices tenderizes lean chicken; rosemary + garlic shines on roasted trays."
    },
    {
      "ingredient": "Black Beans & Red Beans",
      "pairings": "Cumin + Garlic + Onion + Paprika + Thyme/Bay + Fresh Lime & Coriander at the end",
      "why": "Earthy cumin makes black beans taste rich and savory without needing fatty meats."
    },
    {
      "ingredient": "Matooke, Sweet Potato & Cassava",
      "pairings": "Ginger + Garlic + Turmeric + Curry Powder + Cardamom & Cinnamon (for pilau-style)",
      "why": "Warm spices bring natural sweetness out of root starches and green bananas."
    },
    {
      "ingredient": "Dodo, Nakati & Sukuma Wiki",
      "pairings": "Onion + Garlic + Tomato + Black Pepper or Bird-Eye Chili + a squeeze of Lemon",
      "why": "Simple aromatics let the bright green taste shine; vitamin C in lemon boosts iron absorption."
    },
    {
      "ingredient": "Plain Yogurt & Chia Seeds",
      "pairings": "Sweet: Cinnamon + Cardamom + Mango/Pawpaw/Passion · Savory: Garlic + Mint + Cucumber + Lemon",
      "why": "Plain yogurt switches effortlessly between sweet breakfast bowls and cooling sauces for grilled meats."
    },
    {
      "ingredient": "Fresh Juices & Tonics",
      "pairings": "Fresh Ginger + Mint + Lime/Lemon + Cinnamon/Cloves (Sobolo) + Turmeric & Black Pepper pinch",
      "why": "Herbs and spices turn plain fruit blends into refreshing, low-sugar wellness tonics."
    }
  ],
  "UGANDA_HEALTH_GUIDE": [
    {
      "title": "The Healthy Ugandan Plate",
      "points": [
        "Fill half your plate with colorful greens (dodo, nakati, sukuma wiki, cabbage) or fresh kachumbari.",
        "Keep a quarter of the plate for slow-energy starches: steamed matooke, sweet potato, pumpkin, or brown millet.",
        "Use the final quarter for lean protein: Lake Victoria tilapia, skinless chicken, boiled eggs, or well-cooked beans."
      ]
    },
    {
      "title": "Smart Cooking Oil & Salt Rules",
      "points": [
        "Measure oil with a spoon (1 tablespoon per pot) instead of pouring straight from the bottle.",
        "When making groundnut (ebinyebwa) or simsim stew, skip added cooking oil completely — the nuts release healthy natural oils as they simmer.",
        "Build bold flavor with fresh ginger, garlic, turmeric, lime juice, coriander, and bird-eye chili so you need far less salt."
      ]
    },
    {
      "title": "Fresh Juice & Sugar Habits",
      "points": [
        "Let ripe Ugandan pineapples, mangoes, and pawpaws sweeten your juices naturally — zero refined white sugar needed.",
        "Include fiber-rich pairings (cucumber, carrot, beetroot, or dodo leaves) and enjoy fresh juices alongside breakfast or after exercise.",
        "Soak and strain dried hibiscus (sobolo) with boiled pineapple peels and ginger for a zero-sugar antioxidant drink."
      ]
    },
    {
      "title": "15-Minute Kitchen Prep Shortcuts",
      "points": [
        "Boil a big batch of Nambale or kidney beans on Sunday and freeze in 1-cup portions for instant weekday katogo or salads.",
        "Dice sweet potatoes into small cubes so they cook tender in 8 minutes inside one-pot curries and hashes.",
        "Soak sliced red onions in salted cold water for 10 minutes before salads to remove sharpness while keeping crunch."
      ]
    }
  ],
  "RECIPES": [
    {
      "id": "egg-sukuma-scramble",
      "title": "10-Min Egg, Sukuma & Avocado Plate",
      "subtitle": "Nutrient-dense morning scramble with bright greens and ripe avocado",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast",
        "lunch"
      ],
      "image": "./images/egg-sukuma-scramble.jpg",
      "prepMinutes": 4,
      "cookMinutes": 6,
      "totalMinutes": 10,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Starting the day with protein and healthy fats prevents mid-morning energy crashes.",
      "nutrition": {
        "kcal": 395,
        "protein": "21g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 3,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1800,
          "prep": "whisked with pinch salt"
        },
        {
          "id": "sukuma",
          "name": "Sukuma wiki or dodo",
          "amount": 1,
          "unit": "handful",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "finely ribboned"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomato",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 0.25,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "chopped"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "sliced"
        }
      ],
      "steps": [
        {
          "text": "Saute chopped onion and tomato in 1/2 teaspoon oil for 2 minutes until soft."
        },
        {
          "text": "Toss in ribboned sukuma wiki and stir 1 minute until bright green."
        },
        {
          "text": "Pour in whisked eggs over low heat, folding gently for 2 to 3 minutes until soft-set. Plate with sliced avocado."
        }
      ],
      "ugandaTip": "Yellow-yolk local market eggs make this scramble naturally rich with zero butter."
    },
    {
      "id": "savory-oat-simsim-bowl",
      "title": "Warm Oat, Fruit & Toasted Simsim Bowl",
      "subtitle": "Zero-sugar comforting porridge topped with fresh tropical fruit and crunch",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast"
      ],
      "image": "./images/savory-oat-simsim-bowl.jpg",
      "prepMinutes": 3,
      "cookMinutes": 6,
      "totalMinutes": 9,
      "servings": 1,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Soluble oat fiber supports heart and gut health, naturally sweetened with ripe fruit only.",
      "nutrition": {
        "kcal": 330,
        "protein": "10g",
        "fiber": "8g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "rolled-oats",
          "name": "Rolled oats",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1000,
          "prep": "measured"
        },
        {
          "id": "pawpaw",
          "name": "Ripe pawpaw or mango",
          "amount": 1,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "cubed"
        },
        {
          "id": "banana",
          "name": "Sweet yellow banana (bogoya)",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "sliced"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim & crushed g-nuts",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 700,
          "prep": "toasted"
        },
        {
          "id": "cinnamon",
          "name": "Cinnamon pinch",
          "amount": 0.25,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "to taste"
        }
      ],
      "steps": [
        {
          "text": "Measure 1/2 cup rolled oats into a small saucepan with 1 cup water (or half water, half cow/soya milk), 1/4 teaspoon ground cinnamon, and a tiny pinch of salt."
        },
        {
          "text": "Bring to a gentle simmer over medium heat, then lower to medium-low and cook 5 minutes, stirring often so oats turn creamy without sticking to the bottom.",
          "timerMin": 5
        },
        {
          "text": "While oats simmer, slice ripe yellow bogoya banana into coins, cube chilled pawpaw or sweet mango, and lightly dry-toast simsim seeds if not already toasted."
        },
        {
          "text": "Pour warm creamy oats into a wide breakfast bowl (loosen with a splash of warm milk if thick), arrange sliced banana and mango/pawpaw over top, and scatter toasted simsim and crushed groundnuts."
        }
      ],
      "ugandaTip": "Swap oats for roasted millet flour (obushera style) when you want a traditional gluten-free porridge."
    },
    {
      "id": "veggie-herb-omelette",
      "title": "Fluffy Veggie & Herb Farm Egg Omelette",
      "subtitle": "Light 3-egg omelette folded with tomatoes, onions, bell pepper, and fresh coriander",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast",
        "lunch"
      ],
      "image": "./images/veggie-herb-omelette.jpg",
      "prepMinutes": 4,
      "cookMinutes": 5,
      "totalMinutes": 9,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "High-protein, low-carb morning meal cooked with just 1 teaspoon of oil so you stay sharp and full.",
      "nutrition": {
        "kcal": 310,
        "protein": "20g",
        "fiber": "3g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 3,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1800,
          "prep": "beaten with pinch salt & pepper"
        },
        {
          "id": "tomatoes",
          "name": "Ripe firm tomato",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "seeded & diced"
        },
        {
          "id": "onion",
          "name": "Red onion",
          "amount": 0.25,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "finely diced"
        },
        {
          "id": "bell-pepper",
          "name": "Green or red bell pepper",
          "amount": 0.25,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "finely chopped"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander (dhania)",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "greens",
          "estUgx": 300,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Saute diced onion and bell pepper in 1 teaspoon oil over medium heat for 2 minutes until fragrant."
        },
        {
          "text": "Pour in beaten eggs mixed with diced tomato and coriander; swirl gently so eggs spread evenly."
        },
        {
          "text": "Cook covered on low heat for 2 to 3 minutes until set, fold in half, and serve hot with avocado slices or fresh fruit."
        }
      ],
      "ugandaTip": "Seeding the tomato before dicing keeps your omelette fluffy instead of watery."
    },
    {
      "id": "bread-and-eggs-plate",
      "title": "Whole-Wheat Toast, Eggs & Fresh Kachumbari",
      "subtitle": "Everyday Ugandan bread and eggs balanced with whole grain, soft eggs, and crisp tomatoes",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast"
      ],
      "image": "./images/bread-and-eggs-plate.jpg",
      "prepMinutes": 4,
      "cookMinutes": 6,
      "totalMinutes": 10,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Choosing brown whole-wheat bread over white bread doubles the fiber and pairs cleanly with 2 eggs.",
      "nutrition": {
        "kcal": 365,
        "protein": "18g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "whole-bread",
          "name": "Whole-wheat (brown) bread",
          "amount": 2,
          "unit": "slices",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "lightly toasted"
        },
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 2,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1200,
          "prep": "soft-boiled or pan-cooked"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomato & red onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "diced with lime pinch"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 0.25,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "sliced on the side"
        }
      ],
      "steps": [
        {
          "text": "Bring a small pot of water to a gentle boil, carefully lower in farm eggs, and simmer 7 minutes for jammy golden yolks (or pan-cook gently in 1/2 teaspoon oil over medium-low heat for 3 minutes until whites set).",
          "timerMin": 7
        },
        {
          "text": "While eggs cook, dice firm ripe tomatoes, slice red onion paper-thin (rinsing briefly in cold salted water to soften sharpness), and toss with fresh lime juice and chopped coriander for quick kachumbari."
        },
        {
          "text": "Toast 2 slices of whole-wheat bread until golden and crisp, and slice half a ripe avocado into neat wedges seasoned with a pinch of salt and black pepper."
        },
        {
          "text": "Peel and halve the warm eggs (or slide pan-cooked eggs onto the plate) beside crisp toast, fresh kachumbari, and avocado, serving immediately with hot tea."
        }
      ],
      "ugandaTip": "Skip margarine and spread ripe avocado on the warm toast instead for clean heart-healthy fat."
    },
    {
      "id": "bread-peanut-butter-banana",
      "title": "Whole-Grain Toast, Peanut Butter, Banana & Chia",
      "subtitle": "Natural unsweetened peanut butter on toasted brown bread with bogoya banana and chia seeds",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast"
      ],
      "image": "./images/bread-peanut-butter-banana.jpg",
      "prepMinutes": 4,
      "cookMinutes": 2,
      "totalMinutes": 6,
      "servings": 1,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Natural groundnut butter, chia omega-3s, and banana potassium make a fast, sustained-energy breakfast.",
      "nutrition": {
        "kcal": 380,
        "protein": "13g",
        "fiber": "9g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "whole-bread",
          "name": "Whole-wheat (brown) bread",
          "amount": 2,
          "unit": "slices",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "toasted crisp"
        },
        {
          "id": "peanut-butter",
          "name": "Natural unsweetened peanut butter",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 1000,
          "prep": "100% roasted g-nuts"
        },
        {
          "id": "banana",
          "name": "Sweet yellow banana (bogoya)",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "thinly sliced"
        },
        {
          "id": "chia-seeds",
          "name": "Chia seeds & cinnamon pinch",
          "amount": 1,
          "unit": "tsp",
          "aisle": "grains",
          "estUgx": 400,
          "prep": "sprinkled on top"
        }
      ],
      "steps": [
        {
          "text": "Toast 2 slices of whole-wheat (brown) bread until deep golden and crisp on both sides so the toast stays firm under the toppings."
        },
        {
          "text": "Give natural unsweetened peanut butter a quick stir if oil has separated, then spread 1 tablespoon evenly across each warm slice right out of the toaster so it melts slightly."
        },
        {
          "text": "Slice 1 ripe sweet yellow banana (bogoya) into thin overlapping coins and arrange neatly across the peanut butter."
        },
        {
          "text": "Sprinkle 1 teaspoon chia seeds and a light dusting of ground cinnamon (plus a tiny pinch of sea salt to boost sweetness) across the top and enjoy right away."
        }
      ],
      "ugandaTip": "Check the label or buy freshly ground roasted g-nut butter from the market so there is no added sugar or palm oil."
    },
    {
      "id": "banana-oat-blender-pancakes",
      "title": "Flourless Banana, Oat & Egg Pancakes",
      "subtitle": "Naturally sweet bogoya banana and rolled oat pancakes with plain yogurt & mango",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast"
      ],
      "image": "./images/banana-oat-blender-pancakes.jpg",
      "prepMinutes": 5,
      "cookMinutes": 8,
      "totalMinutes": 13,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Blending whole rolled oats and ripe banana replaces refined white flour and sugar completely.",
      "nutrition": {
        "kcal": 340,
        "protein": "14g",
        "fiber": "6g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "rolled-oats",
          "name": "Rolled oats",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1800,
          "prep": "blended smooth"
        },
        {
          "id": "banana",
          "name": "Ripe sweet banana (bogoya)",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "peeled"
        },
        {
          "id": "eggs",
          "name": "Farm eggs",
          "amount": 2,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1200,
          "prep": "whole"
        },
        {
          "id": "milk",
          "name": "Cow or soya milk",
          "amount": 0.25,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 500,
          "prep": "for batter"
        },
        {
          "id": "yogurt",
          "name": "Plain yogurt & cinnamon",
          "amount": 0.25,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 800,
          "prep": "topping"
        }
      ],
      "steps": [
        {
          "text": "Place 1/2 cup rolled oats, 1 ripe spotted bogoya banana, 2 farm eggs, 3 tablespoons cow or soya milk, 1/2 teaspoon cinnamon, and a tiny pinch of salt in a blender; blend 30 seconds until smooth."
        },
        {
          "text": "Let the batter rest undisturbed for 2 to 3 minutes so the ground oats hydrate and thicken slightly into a scoopable pancake batter."
        },
        {
          "text": "Heat a non-stick skillet over medium-low heat and brush very lightly with 1/2 teaspoon oil. Spoon small 8 cm rounds into the pan and cook 2 minutes until tiny bubbles appear and edges look dry.",
          "timerMin": 2
        },
        {
          "text": "Flip gently and cook 1.5 to 2 minutes more until golden-brown and cooked through; stack warm and top with chilled plain yogurt and fresh fruit slices.",
          "timerMin": 2
        }
      ],
      "ugandaTip": "Riper spotty bogoya bananas make the pancakes naturally sweeter without honey or syrup."
    },
    {
      "id": "boiled-sweet-potato-eggs-avocado",
      "title": "Steamed Sweet Potato, Boiled Eggs & Avocado",
      "subtitle": "Wholesome Ugandan morning plate with slow-energy sweet potato and fresh kachumbari",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast",
        "lunch"
      ],
      "image": "./images/boiled-sweet-potato-eggs-avocado.jpg",
      "prepMinutes": 5,
      "cookMinutes": 15,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Traditional steamed sweet potatoes paired with boiled eggs and avocado give clean morning fuel with zero fried oil.",
      "nutrition": {
        "kcal": 390,
        "protein": "16g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "sweet-potato",
          "name": "Sweet potatoes (yellow or orange)",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "peeled & halved"
        },
        {
          "id": "eggs",
          "name": "Farm eggs",
          "amount": 4,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 2400,
          "prep": "soft or hard boiled"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "sliced"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes, red onion & lime",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced kachumbari"
        }
      ],
      "steps": [
        {
          "text": "Scrub yellow or orange sweet potatoes well, cut into uniform halves or thick wedges so they cook evenly, and place in a steamer basket or pot with 2 cm lightly salted water."
        },
        {
          "text": "Cover and steam or boil over medium heat for 15 to 18 minutes until a knife slides easily into the thickest piece. In a separate small pot, boil farm eggs for 8 minutes, then plunge into cold water to peel cleanly.",
          "timerMin": 15
        },
        {
          "text": "While potatoes steam, dice ripe tomatoes and finely slice soaked red onion, tossing with fresh lime juice, pinch of salt, and chopped coriander; fan half a ripe avocado into slices."
        },
        {
          "text": "Drain warm sweet potatoes, peel and halve the boiled eggs, and arrange everything on a plate with cracked black pepper over the eggs and fresh kachumbari on the side."
        }
      ],
      "ugandaTip": "Steam extra sweet potatoes the night before — they are great lightly warmed or even at room temperature."
    },
    {
      "id": "turkish-garlic-yogurt-poached-eggs",
      "title": "Mediterranean Garlic Yogurt & Poached Eggs",
      "subtitle": "Creamy herbed plain yogurt topped with soft eggs and warm paprika-olive oil",
      "cuisine": "Mediterranean",
      "category": "breakfast",
      "mealSlots": [
        "breakfast"
      ],
      "image": "./images/turkish-garlic-yogurt-poached-eggs.jpg",
      "prepMinutes": 5,
      "cookMinutes": 6,
      "totalMinutes": 11,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "High-protein eggs over probiotic garlic-mint yogurt keep carbs ultra-low and energy sharp.",
      "nutrition": {
        "kcal": 320,
        "protein": "20g",
        "fiber": "2g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 2000,
          "prep": "room-temp with grated garlic"
        },
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 2,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1200,
          "prep": "poached or soft-boiled"
        },
        {
          "id": "paprika-olive",
          "name": "Olive oil, paprika & fresh mint/coriander",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 700,
          "prep": "warmed gently"
        }
      ],
      "steps": [
        {
          "text": "Spoon 3/4 cup thick plain unsweetened yogurt into a bowl and whisk with 1/4 teaspoon finely grated garlic, a small squeeze of lemon juice, and a pinch of salt; spread in swirls across a shallow warm serving plate."
        },
        {
          "text": "Bring a wide shallow saucepan of water with 1 teaspoon vinegar to a gentle bare simmer (tiny bubbles, never a rolling boil). Crack eggs into small cups, slide gently into the water, and poach 4 to 5 minutes until whites are firm and yolks remain runny.",
          "timerMin": 5
        },
        {
          "text": "While eggs poach, gently warm 1 teaspoon olive oil in a tiny pan over low heat for 30 seconds with 1/2 teaspoon paprika and a pinch of chili flakes until fragrant and ruby-red (do not burn the paprika)."
        },
        {
          "text": "Lift poached eggs out with a slotted spoon, blot excess water briefly on paper towel, nestle onto the garlic yogurt, drizzle warm paprika oil over top, and finish with chopped fresh mint or coriander."
        }
      ],
      "ugandaTip": "Serve with a slice of toasted whole-grain bread or warm steamed matooke to scoop up the yogurt sauce."
    },
    {
      "id": "avocado-mango-kachumbari",
      "title": "Avocado & Mango Kachumbari",
      "subtitle": "Crisp Ugandan tomato salad lifted with sweet mango and creamy avocado",
      "category": "salads",
      "image": "./images/avocado-mango-kachumbari.jpg",
      "prepMinutes": 12,
      "cookMinutes": 0,
      "totalMinutes": 12,
      "servings": 2,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Monounsaturated avocado fats boost absorption of lycopene and vitamin A from tomatoes and mango.",
      "nutrition": {
        "kcal": 245,
        "protein": "4g",
        "fiber": "7g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "tomatoes",
          "name": "Ripe firm tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "thinly sliced & soaked"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "cubed"
        },
        {
          "id": "mango",
          "name": "Firm ripe mango",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "diced"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander (dhania)",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        },
        {
          "id": "lime",
          "name": "Fresh lime",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced"
        },
        {
          "id": "olive-oil",
          "name": "Cold-pressed oil",
          "amount": 0.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "optional drizzle"
        }
      ],
      "steps": [
        {
          "text": "Place sliced red onion in a bowl with cold water and a pinch of salt for 10 minutes, then drain well so the bite stays mild.",
          "timerMin": 10
        },
        {
          "text": "Combine diced tomatoes, drained onions, chopped coriander, and fresh lime juice in a wide mixing bowl."
        },
        {
          "text": "Gently fold in diced mango and avocado cubes last so they hold their shape. Finish with black pepper, an optional drizzle of cold-pressed oil, and serve fresh."
        }
      ],
      "ugandaTip": "Pair this beside grilled tilapia or roasted sweet potato instead of heavy fried sides.",
      "cuisine": "Ugandan"
    },
    {
      "id": "tilapia-avocado-salad",
      "title": "Grilled Tilapia & Avocado Herb Salad",
      "subtitle": "Flaked spiced tilapia over crisp greens, cucumber, and lime dressing",
      "category": "salads",
      "image": "./images/tilapia-avocado-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 10,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Lean Lake Victoria fish delivers clean protein and omega-3s with zero heavy dressing.",
      "nutrition": {
        "kcal": 360,
        "protein": "32g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "tilapia-fillet",
          "name": "Fresh tilapia fillets",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9500,
          "prep": "patted dry"
        },
        {
          "id": "lettuce-cabbage",
          "name": "Crisp lettuce or tender cabbage",
          "amount": 200,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1500,
          "prep": "finely shredded"
        },
        {
          "id": "cucumber",
          "name": "Cucumber",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "sliced"
        },
        {
          "id": "tomatoes",
          "name": "Cherry or firm tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "halved"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "sliced"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "lime",
          "name": "Fresh lime",
          "amount": 1.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 750,
          "prep": "juiced"
        }
      ],
      "steps": [
        {
          "text": "Rub tilapia fillets with half the lime juice, minced garlic, ginger, salt, and black pepper."
        },
        {
          "text": "Pan-sear or grill on a lightly oiled hot pan for 4 to 5 minutes per side until flaky and golden.",
          "timerMin": 5
        },
        {
          "text": "Toss shredded greens, cucumber, and tomatoes with the remaining lime juice. Top with sliced avocado and warm flaked tilapia."
        }
      ],
      "ugandaTip": "Ask your fishmonger to fillet fresh tilapia or use leftover grilled whole tilapia from dinner.",
      "cuisine": "Ugandan"
    },
    {
      "id": "nambale-bean-salad",
      "title": "Warm Nambale Bean & Pepper Salad",
      "subtitle": "Filling Ugandan kidney bean salad with crisp cucumber, tomato, and lime",
      "category": "salads",
      "image": "./images/nambale-bean-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 5,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "High soluble fiber and plant protein stabilize blood sugar and keep hunger steady for hours.",
      "nutrition": {
        "kcal": 340,
        "protein": "16g",
        "fiber": "12g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "red-beans",
          "name": "Pre-cooked Nambale or red beans",
          "amount": 2,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed & warm"
        },
        {
          "id": "cucumber",
          "name": "Cucumber",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "diced"
        },
        {
          "id": "bell-pepper",
          "name": "Red or green bell pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "finely diced"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        },
        {
          "id": "lime",
          "name": "Lime & 1 tsp oil",
          "amount": 1,
          "unit": "pcs",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "whisked with pinch chili"
        }
      ],
      "steps": [
        {
          "text": "Warm pre-cooked beans gently in a dry pan for 3 minutes if using chilled beans, then transfer to a bowl."
        },
        {
          "text": "Add diced bell pepper, cucumber, tomatoes, soaked red onion, and coriander."
        },
        {
          "text": "Whisk lime juice, 1 teaspoon oil, cumin pinch, and salt; toss well so beans soak up the bright dressing."
        }
      ],
      "ugandaTip": "Works brilliantly as a packed office lunch — stays crisp for hours without wilting.",
      "cuisine": "Ugandan"
    },
    {
      "id": "chicken-sweet-potato-curry",
      "title": "15-Min Chicken & Sweet Potato Coconut Curry",
      "subtitle": "Quick one-pot turmeric coconut stew with tender sweet potato and sukuma",
      "category": "quick",
      "image": "./images/chicken-sweet-potato-curry.jpg",
      "prepMinutes": 5,
      "cookMinutes": 10,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Turmeric, garlic, and lean chicken create an anti-inflammatory weeknight dinner in 15 minutes.",
      "nutrition": {
        "kcal": 440,
        "protein": "33g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Chicken breast",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "bite-sized cubes"
        },
        {
          "id": "sweet-potato",
          "name": "Sweet potato",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "micro-diced 1cm"
        },
        {
          "id": "coconut-milk",
          "name": "Light coconut milk",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "pantry",
          "estUgx": 2500,
          "prep": "mixed with 1/2 cup water"
        },
        {
          "id": "sukuma",
          "name": "Sukuma wiki (collard greens)",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 800,
          "prep": "finely shredded"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "curry-turmeric",
          "name": "Curry powder & turmeric",
          "amount": 1.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 500,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Saute chicken cubes and chopped onion in 1 teaspoon oil for 3 minutes over medium-high heat.",
          "timerMin": 3
        },
        {
          "text": "Stir in garlic, curry powder, and turmeric for 30 seconds until fragrant."
        },
        {
          "text": "Add tiny sweet potato cubes, coconut milk, and water. Cover and simmer 8 minutes until potatoes are fork-tender.",
          "timerMin": 8
        },
        {
          "text": "Fold in shredded sukuma wiki for the last 60 seconds so it stays vibrant green."
        }
      ],
      "ugandaTip": "Cutting sweet potato into 1cm dice is the secret to getting it tender inside 8 minutes.",
      "cuisine": "Ugandan"
    },
    {
      "id": "swahili-tilapia-beans",
      "title": "Swahili Garlic-Lime Tilapia & Beans",
      "subtitle": "Tender fish chunks poached in tomato, cumin, and bean broth",
      "category": "quick",
      "image": "./images/swahili-tilapia-beans.jpg",
      "prepMinutes": 5,
      "cookMinutes": 10,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Dual protein from fresh lake fish and beans keeps fat minimal while delivering rich flavor.",
      "nutrition": {
        "kcal": 380,
        "protein": "36g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "tilapia-fillet",
          "name": "Tilapia fillet",
          "amount": 320,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9000,
          "prep": "large chunks"
        },
        {
          "id": "red-beans",
          "name": "Pre-cooked red beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "rinsed"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "grated or blended"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "cumin",
          "name": "Ground cumin",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 300,
          "prep": "measured"
        },
        {
          "id": "lime",
          "name": "Fresh lime",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Simmer grated tomatoes, garlic, cumin, beans, and 1/2 cup water in a wide skillet for 4 minutes.",
          "timerMin": 4
        },
        {
          "text": "Nestle tilapia chunks into the bubbling tomato-bean sauce, cover, and poach gently for 5 minutes until opaque.",
          "timerMin": 5
        },
        {
          "text": "Finish off heat with fresh lime juice and chopped coriander."
        }
      ],
      "ugandaTip": "Grating tomatoes on a box grater gives an instant thick sauce with zero blender cleanup.",
      "cuisine": "Ugandan"
    },
    {
      "id": "matooke-beans-katogo",
      "title": "Healthy Matooke & Beans Katogo",
      "subtitle": "Classic one-pot Ugandan comfort with katunkuma and minimal oil",
      "category": "onepot",
      "image": "./images/matooke-beans-katogo.jpg",
      "prepMinutes": 12,
      "cookMinutes": 25,
      "totalMinutes": 37,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Green bananas offer resistant starch for gut health, balanced with iron-rich beans and medicinal katunkuma.",
      "nutrition": {
        "kcal": 410,
        "protein": "14g",
        "fiber": "11g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "matooke",
          "name": "Green cooking matooke",
          "amount": 7,
          "unit": "fingers",
          "aisle": "produce",
          "estUgx": 3500,
          "prep": "peeled & kept in water"
        },
        {
          "id": "red-beans",
          "name": "Pre-boiled red beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "with a splash of bean broth"
        },
        {
          "id": "katunkuma",
          "name": "Katunkuma (bitter berries)",
          "amount": 6,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "washed, stems removed"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "olive-oil",
          "name": "Vegetable oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 500,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Saute onion, garlic, and ginger in 1 measured tablespoon oil for 3 minutes, then add tomatoes and cook down 2 more minutes (5 minutes total) into a thick paste.",
          "timerMin": 5
        },
        {
          "text": "Stir in pre-boiled beans and katunkuma berries with a pinch of salt and turmeric."
        },
        {
          "text": "Lay peeled matooke fingers over the beans, add water just up to the top of the bananas, cover tightly, and simmer on medium-low for 20 to 25 minutes until fork-tender.",
          "timerMin": 22
        }
      ],
      "ugandaTip": "Avoid stirring while the matooke cooks so the fingers stay intact and soak up the bean sauce.",
      "cuisine": "Ugandan"
    },
    {
      "id": "chicken-greenbeans-nakati",
      "title": "Lean Chicken, Green Beans & Nakati One-Pot",
      "subtitle": "Light tomato-garlic chicken simmered with crisp French beans and local greens",
      "category": "onepot",
      "image": "./images/chicken-greenbeans-nakati.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Crisp French green beans add fiber and crunch while nakati greens bring natural calcium and plant micronutrients.",
      "nutrition": {
        "kcal": 365,
        "protein": "34g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-pieces",
          "name": "Skinless chicken thighs or breast",
          "amount": 450,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 11000,
          "prep": "cut in medium pieces"
        },
        {
          "id": "green-beans",
          "name": "Fresh French green beans",
          "amount": 150,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "trimmed & halved"
        },
        {
          "id": "nakati",
          "name": "Fresh nakati greens",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "washed, tough stems removed"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        }
      ],
      "steps": [
        {
          "text": "Brown chicken pieces in a dry or 1-teaspoon oiled pot for 5 minutes with salt and black pepper.",
          "timerMin": 5
        },
        {
          "text": "Add onions, garlic, ginger, and tomatoes; cover and simmer 15 minutes until chicken is tender and saucy.",
          "timerMin": 15
        },
        {
          "text": "Stir in French green beans and chopped nakati; simmer uncovered for 5 minutes until greens wilt and beans stay crisp-tender.",
          "timerMin": 5
        }
      ],
      "ugandaTip": "Adding nakati right at the end keeps its clean bright flavor without turning bitter.",
      "cuisine": "Ugandan"
    },
    {
      "id": "gnut-mushroom-stew",
      "title": "Creamy Groundnut & Mushroom Stew",
      "subtitle": "Oil-free Ugandan ebinyebwa simmered with mushrooms and bright dodo greens",
      "category": "onepot",
      "image": "./images/gnut-mushroom-stew.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Groundnuts bring natural healthy fats, magnesium, and protein with zero added cooking oil.",
      "nutrition": {
        "kcal": 390,
        "protein": "15g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "gnut-paste",
          "name": "Raw groundnut (ebinyebwa) paste",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "whisked smooth in warm water"
        },
        {
          "id": "mushrooms",
          "name": "Fresh oyster or button mushrooms",
          "amount": 200,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 3500,
          "prep": "sliced"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "chopped"
        },
        {
          "id": "dodo",
          "name": "Fresh dodo (amaranth) leaves",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "washed & chopped"
        }
      ],
      "steps": [
        {
          "text": "Simmer chopped onion, tomatoes, and mushrooms in 1/3 cup water (no oil needed) for 6 minutes until tomatoes soften.",
          "timerMin": 6
        },
        {
          "text": "Whisk groundnut paste with 1.5 cups warm water until completely smooth, then pour slowly into the pot while stirring."
        },
        {
          "text": "Simmer gently uncovered on low heat for 18 minutes, stirring occasionally so the bottom stays smooth. Serve with steamed dodo greens.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Always use low heat after adding g-nut paste so it thickens evenly without sticking.",
      "cuisine": "Ugandan"
    },
    {
      "id": "whole-grilled-tilapia",
      "title": "Herb-Marinated Whole Grilled Tilapia",
      "subtitle": "Charred lake tilapia with garlic, ginger, lime, sukuma wiki, and sweet potato",
      "category": "slow",
      "image": "./images/whole-grilled-tilapia.jpg",
      "prepMinutes": 20,
      "cookMinutes": 25,
      "totalMinutes": 45,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Whole-food meal pairing lean grilled fish with potassium-rich sweet potato and sautéed collard greens.",
      "nutrition": {
        "kcal": 460,
        "protein": "42g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "whole-tilapia",
          "name": "Whole fresh tilapia (cleaned)",
          "amount": 1,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 20000,
          "prep": "scored on both sides"
        },
        {
          "id": "sweet-potato",
          "name": "Sweet potatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "steamed rounds"
        },
        {
          "id": "sukuma",
          "name": "Sukuma wiki greens",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "shredded"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon or lime",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "halved & juiced"
        }
      ],
      "steps": [
        {
          "text": "Rub fish inside and out with lemon juice, crushed garlic, ginger, turmeric, salt, and 1 teaspoon oil. Marinate 20 minutes.",
          "timerMin": 20
        },
        {
          "text": "Grill or bake at 200°C / 400°F for 22 to 25 minutes until skin blisters and flesh flakes cleanly from the bone.",
          "timerMin": 24
        },
        {
          "text": "Steam sweet potato rounds alongside and flash-saute sukuma wiki for 3 minutes with onion and tomato."
        }
      ],
      "ugandaTip": "Stuff the fish cavity with sliced onion and lemon slices to keep it juicy on charcoal or oven heat.",
      "cuisine": "Ugandan"
    },
    {
      "id": "steamed-matooke-dodo",
      "title": "Steamed Matooke with Light G-Nut & Dodo",
      "subtitle": "Traditional Ugandan banana-leaf steamed matooke with clean vegetable sides",
      "category": "slow",
      "image": "./images/steamed-matooke-dodo.jpg",
      "prepMinutes": 20,
      "cookMinutes": 55,
      "totalMinutes": 75,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Steaming locks in natural potassium and B6 without heavy frying, paired with iron-rich leafy dodo.",
      "nutrition": {
        "kcal": 420,
        "protein": "12g",
        "fiber": "9g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "matooke",
          "name": "Green matooke",
          "amount": 8,
          "unit": "fingers",
          "aisle": "produce",
          "estUgx": 4000,
          "prep": "peeled & wrapped in banana leaf"
        },
        {
          "id": "gnut-paste",
          "name": "Natural groundnut paste",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2800,
          "prep": "whisked with warm water"
        },
        {
          "id": "dodo",
          "name": "Fresh dodo leaves",
          "amount": 2,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 2000,
          "prep": "washed & chopped"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "sliced"
        }
      ],
      "steps": [
        {
          "text": "Line a pot with clean banana leaf ribs and 2 cups water. Wrap peeled matooke tightly in banana leaves (or foil) and steam gently for 50 minutes.",
          "timerMin": 50
        },
        {
          "text": "Simmer half the tomatoes and onion with diluted g-nut paste on low heat for 20 minutes into a silky sauce.",
          "timerMin": 20
        },
        {
          "text": "Lightly mash the steamed matooke while wrapped, then serve warm with g-nut sauce and 4-minute sautéed dodo greens."
        }
      ],
      "ugandaTip": "Make extra steamed matooke and portion into containers — it reheats wonderfully for lunch.",
      "cuisine": "Ugandan"
    },
    {
      "id": "beef-pumpkin-stew",
      "title": "Slow-Braised Lean Beef & Pumpkin Pot",
      "subtitle": "Herb-simmered lean beef cubes with sweet orange ensujju pumpkin and carrots",
      "category": "slow",
      "image": "./images/beef-pumpkin-stew.jpg",
      "prepMinutes": 15,
      "cookMinutes": 65,
      "totalMinutes": 80,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "Trimming visible fat from lean beef yields high iron and zinc alongside antioxidant-rich pumpkin.",
      "nutrition": {
        "kcal": 410,
        "protein": "36g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-meat",
          "name": "Lean beef steak (fat trimmed)",
          "amount": 500,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 11500,
          "prep": "cut into cubes"
        },
        {
          "id": "pumpkin",
          "name": "Orange pumpkin (ensujju)",
          "amount": 350,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "peeled & chunked"
        },
        {
          "id": "carrots",
          "name": "Carrots",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "thick rounds"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        }
      ],
      "steps": [
        {
          "text": "Brown trimmed beef cubes in a dry heavy pot for 6 minutes with salt, garlic, and ginger.",
          "timerMin": 6
        },
        {
          "text": "Add onions, tomatoes, rosemary, and 2 cups water; cover and simmer gently for 45 minutes until tender.",
          "timerMin": 45
        },
        {
          "text": "Add pumpkin chunks and carrots; simmer 15 more minutes so the vegetables thicken the rich broth naturally.",
          "timerMin": 15
        }
      ],
      "ugandaTip": "Ask your butcher for lean topside or steak without visible fat so the stew stays light and clean.",
      "cuisine": "Ugandan"
    },
    {
      "id": "hibiscus-sobolo",
      "title": "Zero-Sugar Hibiscus Sobolo & Ginger",
      "subtitle": "Ruby hibiscus tea infused with pineapple peels, fresh ginger, and cloves",
      "category": "teas",
      "image": "./images/hibiscus-sobolo.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 6,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Hibiscus anthocyanins support healthy blood pressure while fresh pineapple gives natural sweetness.",
      "nutrition": {
        "kcal": 48,
        "protein": "0g",
        "fiber": "1g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "hibiscus",
          "name": "Dried hibiscus flowers (sobolo)",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "pantry",
          "estUgx": 3000,
          "prep": "rinsed quickly in cold water"
        },
        {
          "id": "pineapple",
          "name": "Whole sweet pineapple",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 4000,
          "prep": "washed, peels kept & flesh chopped"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger root",
          "amount": 2,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "sliced or crushed"
        },
        {
          "id": "cloves-cinnamon",
          "name": "Whole cloves & cinnamon stick",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "optional warm spice"
        },
        {
          "id": "mint",
          "name": "Fresh mint sprigs",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "for serving"
        }
      ],
      "steps": [
        {
          "text": "Boil washed pineapple peels, rinsed hibiscus flowers, crushed ginger, and spices in 2.5 liters of water for 20 minutes.",
          "timerMin": 20
        },
        {
          "text": "Blend the fresh pineapple flesh with 1 cup water until smooth, then strain through a fine sieve."
        },
        {
          "text": "Strain the cooled hibiscus infusion into a jug, stir in the fresh pineapple juice, chill, and serve over ice with mint."
        }
      ],
      "ugandaTip": "Store chilled in glass bottles for up to 4 days — zero sugar needed when your pineapple is sweet.",
      "cuisine": "Ugandan"
    },
    {
      "id": "beet-carrot-passion",
      "title": "Beetroot, Carrot, Pineapple & Passion Juice",
      "subtitle": "Vibrant natural energy tonic packed with vitamin C, folate, and ginger",
      "category": "juices",
      "image": "./images/beet-carrot-passion.jpg",
      "prepMinutes": 15,
      "cookMinutes": 0,
      "totalMinutes": 15,
      "servings": 4,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Natural beetroot nitrates boost stamina and circulation alongside beta-carotene from carrots.",
      "nutrition": {
        "kcal": 92,
        "protein": "1g",
        "fiber": "2g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "beetroot",
          "name": "Fresh red beetroot",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "peeled & chopped"
        },
        {
          "id": "carrots",
          "name": "Sweet carrots",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "washed & chopped"
        },
        {
          "id": "pineapple",
          "name": "Ripe pineapple flesh",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "cubed"
        },
        {
          "id": "passion-fruit",
          "name": "Fresh passion fruits",
          "amount": 5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "pulp scooped"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "peeled"
        }
      ],
      "steps": [
        {
          "text": "Blend beetroot, carrots, pineapple cubes, ginger, and 2 cups cold water until completely smooth."
        },
        {
          "text": "Press through a fine sieve or clean juice cloth into a pitcher to extract every drop."
        },
        {
          "text": "Stir in strained passion fruit pulp and 1 more cup chilled water to balance richness. Serve cold."
        }
      ],
      "ugandaTip": "Rinse your blender immediately after beetroot so the jug stays stain-free.",
      "cuisine": "Ugandan"
    },
    {
      "id": "green-dodo-detox",
      "title": "Green Market Dodo, Cucumber & Lime Tonic",
      "subtitle": "Crisp emerald hydration drink blending tender greens with pineapple and lime",
      "category": "juices",
      "image": "./images/green-dodo-detox.jpg",
      "prepMinutes": 10,
      "cookMinutes": 0,
      "totalMinutes": 10,
      "servings": 2,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Low-calorie hydration rich in chlorophyll, potassium, and vitamin C without fruit-juice sugar spikes.",
      "nutrition": {
        "kcal": 68,
        "protein": "2g",
        "fiber": "2g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "dodo",
          "name": "Young tender dodo or spinach",
          "amount": 1,
          "unit": "handful",
          "aisle": "greens",
          "estUgx": 700,
          "prep": "thoroughly washed"
        },
        {
          "id": "cucumber",
          "name": "Fresh cucumber",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "sliced"
        },
        {
          "id": "pineapple",
          "name": "Sweet pineapple",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "cubed"
        },
        {
          "id": "lime",
          "name": "Fresh lime",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 0.5,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "peeled"
        }
      ],
      "steps": [
        {
          "text": "Wash young tender dodo (or baby spinach) leaves thoroughly, scrub and chop fresh cucumber (keep peel on for minerals), cube sweet pineapple, and peel a small thumb of fresh ginger."
        },
        {
          "text": "Place juicy pineapple cubes and 1 cup ice-cold water at the bottom of the blender first so blades catch smoothly, then pack in cucumber, tender greens, and sliced ginger."
        },
        {
          "text": "Blend on high speed for 45 to 60 seconds until vibrant emerald-green and completely silky with no leafy specks."
        },
        {
          "text": "Pour straight into chilled glasses for maximum gut-friendly fiber (or strain lightly through a fine sieve), stir in freshly squeezed lime juice right before drinking, and serve over ice."
        }
      ],
      "ugandaTip": "Use only young tender dodo leaves (or baby spinach) so the juice tastes fresh and bright.",
      "cuisine": "Ugandan"
    },
    {
      "id": "mediterranean-chickpea-salad",
      "title": "Mediterranean Cucumber, Tomato & Black Bean Salad",
      "subtitle": "Crisp Greek-style chopped salad with black or white beans, herbs, lemon, and olive oil",
      "cuisine": "Mediterranean",
      "category": "salads",
      "image": "./images/mediterranean-chickpea-salad.jpg",
      "prepMinutes": 12,
      "cookMinutes": 0,
      "totalMinutes": 12,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Black or white beans and extra-virgin olive oil offer steady plant protein, fiber, and heart-protective fats.",
      "nutrition": {
        "kcal": 330,
        "protein": "13g",
        "fiber": "9g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "black-beans",
          "name": "Pre-boiled black or white beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed & drained"
        },
        {
          "id": "cucumber",
          "name": "Fresh cucumber",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "chunked"
        },
        {
          "id": "tomatoes",
          "name": "Ripe firm tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "cut in wedges"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "thin rings"
        },
        {
          "id": "feta-or-avocado",
          "name": "Feta cheese (or cubed avocado)",
          "amount": 80,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 3500,
          "prep": "crumbled"
        },
        {
          "id": "olive-oil",
          "name": "Olive oil & lemon juice",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "with dried oregano"
        }
      ],
      "steps": [
        {
          "text": "Combine cucumber chunks, tomato wedges, thin red onion rings, and rinsed black or white beans in a shallow salad bowl."
        },
        {
          "text": "Whisk olive oil, fresh lemon juice, dried oregano, salt, and black pepper; pour over the vegetables and toss gently."
        },
        {
          "text": "Scatter crumbled feta (or diced ripe avocado if skipping dairy) over the top and serve chilled."
        }
      ],
      "ugandaTip": "Use your pre-boiled black beans or Nambale beans — no hard-to-find chickpeas needed."
    },
    {
      "id": "mediterranean-herb-chicken",
      "title": "Mediterranean Lemon-Herb Roasted Chicken & Veg",
      "subtitle": "One-pan roast chicken with sweet peppers, zucchini, onions, and rosemary",
      "cuisine": "Mediterranean",
      "category": "slow",
      "image": "./images/mediterranean-herb-chicken.jpg",
      "prepMinutes": 12,
      "cookMinutes": 35,
      "totalMinutes": 47,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Oven-roasting on one tray locks in juiciness with minimal oil while caramelizing fiber-rich vegetables.",
      "nutrition": {
        "kcal": 405,
        "protein": "36g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-pieces",
          "name": "Skinless chicken thighs or drumsticks",
          "amount": 550,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 12000,
          "prep": "trimmed"
        },
        {
          "id": "courgette",
          "name": "Courgettes (zucchini)",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "thick slices"
        },
        {
          "id": "bell-pepper",
          "name": "Red & yellow bell peppers",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "chunked"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "wedges"
        },
        {
          "id": "lemon",
          "name": "Lemon, garlic & rosemary",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "juiced & minced"
        },
        {
          "id": "olive-oil",
          "name": "Olive or sunflower oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "for tossing"
        }
      ],
      "steps": [
        {
          "text": "Preheat oven to 200°C / 400°F. Cut zucchini into thick half-moons, bell peppers into chunky squares, and red onion into wedges so vegetables roast sweet without burning."
        },
        {
          "text": "Pat skinless chicken thighs or drumsticks dry and toss on a wide roasting tray with the vegetables, 1 tablespoon olive oil, 3 minced garlic cloves, juice of 1 lemon, 1 teaspoon dried rosemary, 1 teaspoon salt, and cracked black pepper."
        },
        {
          "text": "Arrange chicken pieces on top in a single uncrowded layer and roast for 20 minutes until beginning to brown; turn vegetables once so they caramelize evenly.",
          "timerMin": 20
        },
        {
          "text": "Roast 15 minutes more until chicken is golden-brown and juices run clear when pierced at the thickest part, and vegetables are tender-charred at the edges. Rest 5 minutes before serving.",
          "timerMin": 15
        }
      ],
      "ugandaTip": "No oven? Brown the chicken first in a covered heavy pot, then add the vegetables for the last 12 minutes."
    },
    {
      "id": "italian-tomato-basil-pasta",
      "title": "15-Min Italian Garlic, Tomato & Basil Pasta",
      "subtitle": "Light whole-wheat spaghetti tossed in fresh market tomato sauce and herbs",
      "cuisine": "Italian",
      "category": "quick",
      "image": "./images/italian-tomato-basil-pasta.jpg",
      "prepMinutes": 5,
      "cookMinutes": 10,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Cooking fresh market tomatoes briefly with garlic and olive oil creates a clean sauce with zero jar sugar.",
      "nutrition": {
        "kcal": 380,
        "protein": "12g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "spaghetti",
          "name": "Whole-wheat (or durum) spaghetti",
          "amount": 180,
          "unit": "g",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "dry"
        },
        {
          "id": "tomatoes",
          "name": "Ripe sweet tomatoes",
          "amount": 5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "finely chopped"
        },
        {
          "id": "garlic",
          "name": "Fresh garlic cloves",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "thinly sliced"
        },
        {
          "id": "basil",
          "name": "Fresh basil (or parsley/coriander)",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "torn leaves"
        },
        {
          "id": "olive-oil",
          "name": "Extra-virgin olive oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Boil spaghetti in salted water for 9 minutes until al dente, saving 1/3 cup starchy pasta water before draining.",
          "timerMin": 9
        },
        {
          "text": "Meanwhile gently warm sliced garlic in 1 tablespoon olive oil for 1 minute, add chopped tomatoes and pinch of salt, and simmer 6 minutes.",
          "timerMin": 6
        },
        {
          "text": "Toss drained pasta into the tomato sauce with a splash of pasta water and fresh torn basil."
        }
      ],
      "ugandaTip": "Pair with grilled chicken breast strips or a handful of white beans to turn this into a high-protein dinner."
    },
    {
      "id": "italian-tuscan-bean-soup",
      "title": "Tuscan White Bean, Carrot & Sukuma Minestrone",
      "subtitle": "Hearty Italian one-pot vegetable and bean soup adapted with local greens",
      "cuisine": "Italian",
      "category": "onepot",
      "image": "./images/italian-tuscan-bean-soup.jpg",
      "prepMinutes": 10,
      "cookMinutes": 20,
      "totalMinutes": 30,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Warm broth, beans, carrots, and leafy greens satisfy big appetites for very few calories.",
      "nutrition": {
        "kcal": 310,
        "protein": "15g",
        "fiber": "11g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "white-beans",
          "name": "Pre-boiled white or kidney beans",
          "amount": 2,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed"
        },
        {
          "id": "carrots",
          "name": "Carrots",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "sukuma",
          "name": "Sukuma wiki or spinach",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "shredded"
        },
        {
          "id": "herbs",
          "name": "Dried thyme or oregano",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Saute onion, carrots, and garlic in 1 teaspoon olive oil for 4 minutes until fragrant.",
          "timerMin": 4
        },
        {
          "text": "Add diced tomatoes, thyme, beans, and 3.5 cups water; simmer covered for 15 minutes until carrots are tender.",
          "timerMin": 15
        },
        {
          "text": "Stir in shredded sukuma wiki for 2 minutes until bright green. Season with salt, pepper, and a squeeze of lemon."
        }
      ],
      "ugandaTip": "Mash 1/3 cup of the beans against the pot side so the soup turns creamy without cream."
    },
    {
      "id": "asian-ginger-chicken-stirfry",
      "title": "15-Min Asian Ginger-Garlic Chicken Stir-Fry",
      "subtitle": "Crisp carrots, cabbage, peppers, and chicken glazed in light soy & ginger",
      "cuisine": "Asian",
      "category": "quick",
      "image": "./images/asian-ginger-chicken-stirfry.jpg",
      "prepMinutes": 8,
      "cookMinutes": 7,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Fast high-heat stir-frying keeps vegetables crunchy and vitamin C intact with just 1 teaspoon oil.",
      "nutrition": {
        "kcal": 345,
        "protein": "33g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "thin strips"
        },
        {
          "id": "cabbage",
          "name": "Green cabbage or bok choy",
          "amount": 200,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "sliced ribbons"
        },
        {
          "id": "carrots",
          "name": "Carrots & bell pepper",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "thin matchsticks"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce & lime",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "mixed with 2 tbsp water"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim seeds",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 400,
          "prep": "garnish"
        }
      ],
      "steps": [
        {
          "text": "Stir-fry chicken strips in a very hot pan with 1 teaspoon oil for 4 minutes until browned and cooked through; transfer briefly to a plate.",
          "timerMin": 4
        },
        {
          "text": "Toss carrots, bell pepper, cabbage, ginger, and garlic in the hot pan for 2 minutes until crisp-tender."
        },
        {
          "text": "Return chicken, pour in soy-lime splash, toss 30 seconds until glossy, and scatter toasted simsim seeds."
        }
      ],
      "ugandaTip": "Serve on its own for a light evening meal or beside 1/2 cup steamed rice after training."
    },
    {
      "id": "mediterranean-shakshuka-greens",
      "title": "Mediterranean Shakshuka with Dodo Greens",
      "subtitle": "Farm eggs poached in spiced tomato, bell pepper, garlic, and tender greens",
      "cuisine": "Mediterranean",
      "category": "breakfast",
      "image": "./images/mediterranean-shakshuka-greens.jpg",
      "prepMinutes": 8,
      "cookMinutes": 14,
      "totalMinutes": 22,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Eggs cooked gently in lycopene-rich tomatoes and iron-packed greens make a deeply filling breakfast.",
      "nutrition": {
        "kcal": 310,
        "protein": "18g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 4,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 2400,
          "prep": "whole"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "finely diced"
        },
        {
          "id": "bell-pepper",
          "name": "Red or green bell pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "dodo",
          "name": "Dodo or spinach leaves",
          "amount": 1,
          "unit": "handful",
          "aisle": "greens",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        }
      ],
      "steps": [
        {
          "text": "Saute onion, bell pepper, and garlic in 1 teaspoon olive oil for 4 minutes. Stir in cumin, paprika, and diced tomatoes.",
          "timerMin": 4
        },
        {
          "text": "Simmer 6 minutes into a thick sauce, then fold in chopped dodo greens.",
          "timerMin": 6
        },
        {
          "text": "Make 4 small wells, crack an egg into each, cover, and poach gently for 4 minutes until whites set."
        }
      ],
      "ugandaTip": "Add a pinch of fresh bird-eye chili if you like gentle morning heat."
    },
    {
      "id": "avocado-poached-egg-toast",
      "title": "Smashed Avocado, Lime & Egg Whole-Grain Toast",
      "subtitle": "Creamy market avocado with soft eggs, chili flakes, and lemon on toasted whole bread",
      "cuisine": "Mediterranean",
      "category": "breakfast",
      "image": "./images/avocado-poached-egg-toast.jpg",
      "prepMinutes": 5,
      "cookMinutes": 5,
      "totalMinutes": 10,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Healthy fats plus whole-grain fiber slow digestion and prevent sugar spikes all morning.",
      "nutrition": {
        "kcal": 390,
        "protein": "17g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "whole-bread",
          "name": "Whole-wheat bread slices",
          "amount": 2,
          "unit": "slices",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "toasted"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "mashed with lime & salt"
        },
        {
          "id": "eggs",
          "name": "Farm eggs",
          "amount": 2,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1200,
          "prep": "poached or soft-boiled"
        },
        {
          "id": "tomatoes",
          "name": "Cherry or firm tomato",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "sliced"
        }
      ],
      "steps": [
        {
          "text": "Bring a shallow pan of water with a splash of vinegar to a gentle simmer and poach (or soft-boil) 2 farm eggs for 5 minutes until whites are set and yolks stay golden and runny.",
          "timerMin": 5
        },
        {
          "text": "Meanwhile, toast 2 slices of whole-wheat bread until crisp and golden; halve ripe cherry or firm tomatoes and season lightly with a pinch of salt."
        },
        {
          "text": "Scoop half a ripe avocado into a bowl and mash roughly with a fork alongside juice of 1/2 lime, a pinch of sea salt, and cracked black pepper so it stays slightly chunky."
        },
        {
          "text": "Spread smashed avocado generously over warm toast, layer sliced tomatoes and warm drained eggs on top, and finish with extra black pepper and optional chili flakes."
        }
      ],
      "ugandaTip": "No whole-grain bread on hand? Use grilled sweet potato slabs instead of bread for a naturally gluten-free base."
    },
    {
      "id": "green-power-smoothie-bowl",
      "title": "Tropical Green Mango & Simsim Smoothie Bowl",
      "subtitle": "Thick chilled mango, banana, and tender spinach blended smooth with crunchy seeds",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "image": "./images/green-power-smoothie-bowl.jpg",
      "prepMinutes": 8,
      "cookMinutes": 0,
      "totalMinutes": 8,
      "servings": 1,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Packs a full serving of leafy greens inside naturally sweet frozen banana and mango.",
      "nutrition": {
        "kcal": 315,
        "protein": "8g",
        "fiber": "8g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "mango",
          "name": "Ripe sweet mango",
          "amount": 1,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "cubed & chilled"
        },
        {
          "id": "banana",
          "name": "Frozen ripe banana",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "sliced"
        },
        {
          "id": "dodo",
          "name": "Baby spinach or young dodo",
          "amount": 1,
          "unit": "handful",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "washed well"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim or chia seeds",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 600,
          "prep": "topping"
        }
      ],
      "steps": [
        {
          "text": "Slice ripe sweet mango and grab frozen ripe banana coins (frozen fruit is key for a thick, ice-cream-like spoonable bowl), and rinse a generous handful of baby spinach or young dodo leaves."
        },
        {
          "text": "Place 1/3 cup cold water or plain yogurt at the bottom of the blender first, add washed greens, and blend 15 seconds until greens are completely pulverized."
        },
        {
          "text": "Add frozen banana slices and sweet mango cubes; blend on medium-high (stopping to scrape down sides once) until thick, velvety, and bright tropical green."
        },
        {
          "text": "Spoon into a chilled shallow bowl and finish neatly with toasted simsim or chia seeds and extra fresh fruit slices right before eating."
        }
      ],
      "ugandaTip": "Peel and freeze ripe bogoya bananas in a zip bag so your morning smoothie bowl turns out thick like sorbet."
    },
    {
      "id": "roasted-millet-fruit-porridge",
      "title": "Warm Millet (Obushera) & Groundnut Morning Bowl",
      "subtitle": "Nutty roasted Ugandan millet porridge swirled with g-nut paste and sweet banana",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "image": "./images/roasted-millet-fruit-porridge.jpg",
      "prepMinutes": 3,
      "cookMinutes": 10,
      "totalMinutes": 13,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Finger millet is rich in natural calcium, iron, and slow-release energy with zero refined sugar.",
      "nutrition": {
        "kcal": 340,
        "protein": "11g",
        "fiber": "7g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "millet-flour",
          "name": "Roasted millet flour (kalo)",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "whisked smooth in cold water"
        },
        {
          "id": "gnut-paste",
          "name": "Natural groundnut paste",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 800,
          "prep": "for swirling"
        },
        {
          "id": "banana",
          "name": "Sweet yellow banana",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "sliced"
        },
        {
          "id": "cinnamon",
          "name": "Cinnamon & ginger pinch",
          "amount": 0.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 300,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Bring 2 cups water to a gentle simmer in a medium saucepan over medium heat. In a separate bowl, whisk roasted millet flour (kalo) smoothly into 1/2 cup cold water until completely lump-free."
        },
        {
          "text": "Pour the cold millet slurry slowly into the simmering water while whisking continuously so no lumps form."
        },
        {
          "text": "Lower heat to medium-low and cook gently for 8 minutes, stirring regularly until the porridge turns glossy, thick, and velvety with no raw flour taste.",
          "timerMin": 8
        },
        {
          "text": "Take off heat and stir in 1 tablespoon natural groundnut paste, 1/4 teaspoon cinnamon, and a pinch of grated ginger until creamy; ladle into warm bowls and top with sliced sweet yellow banana."
        }
      ],
      "ugandaTip": "Use fermented obushera flour for extra gut-friendly probiotics."
    },
    {
      "id": "chicken-cabbage-simsim-slaw",
      "title": "Asian Chicken, Cabbage & Toasted Simsim Slaw",
      "subtitle": "Crunchy shredded cabbage, carrots, grilled chicken, and ginger-lime soy dressing",
      "cuisine": "Asian",
      "category": "salads",
      "image": "./images/chicken-cabbage-simsim-slaw.jpg",
      "prepMinutes": 12,
      "cookMinutes": 8,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Crisp raw cabbage and toasted sesame deliver crunch and high protein without heavy mayonnaise.",
      "nutrition": {
        "kcal": 370,
        "protein": "34g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "sliced thin"
        },
        {
          "id": "cabbage",
          "name": "Green & purple cabbage",
          "amount": 250,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1500,
          "prep": "finely shredded"
        },
        {
          "id": "carrots",
          "name": "Carrots",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "julienned or grated"
        },
        {
          "id": "simsim",
          "name": "White simsim seeds",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 800,
          "prep": "dry toasted"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        }
      ],
      "steps": [
        {
          "text": "Toast simsim seeds in a dry pan for 3 minutes until golden.",
          "timerMin": 3
        },
        {
          "text": "Sear seasoned chicken strips in 1 teaspoon oil for 6 minutes until cooked through.",
          "timerMin": 6
        },
        {
          "text": "Toss shredded cabbage and carrots with ginger-lime soy dressing; top with warm chicken and toasted simsim."
        }
      ],
      "ugandaTip": "Shred cabbage extra fine so it stays crunchy even if packed for lunch."
    },
    {
      "id": "sweet-potato-avocado-bowl",
      "title": "Roasted Sweet Potato, Dodo & Avocado Bowl",
      "subtitle": "Pan-toasted sweet potato cubes over wilted greens with lemon-groundnut drizzle",
      "cuisine": "Ugandan",
      "category": "salads",
      "image": "./images/sweet-potato-avocado-bowl.jpg",
      "prepMinutes": 8,
      "cookMinutes": 12,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Warm complex carbs paired with raw avocado and iron-rich amaranth keep energy steady.",
      "nutrition": {
        "kcal": 385,
        "protein": "9g",
        "fiber": "9g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "sweet-potato",
          "name": "Sweet potatoes (yellow or orange)",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "1.5cm cubes"
        },
        {
          "id": "dodo",
          "name": "Fresh dodo greens",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "washed & chopped"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "sliced"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "quartered"
        },
        {
          "id": "gnut-paste",
          "name": "Groundnut or simsim paste",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 800,
          "prep": "whisked with lime & warm water"
        }
      ],
      "steps": [
        {
          "text": "Pan-roast diced sweet potatoes in 1 teaspoon oil covered for 10 minutes until golden and tender.",
          "timerMin": 10
        },
        {
          "text": "Wilt chopped dodo in the warm pan for 2 minutes with a splash of water."
        },
        {
          "text": "Layer greens, warm sweet potatoes, tomatoes, and avocado; drizzle with lime-thinned g-nut dressing."
        }
      ],
      "ugandaTip": "Orange-fleshed sweet potatoes add extra vitamin A and natural sweetness."
    },
    {
      "id": "pilau-bean-sweet-potato-hash",
      "title": "15-Min Spiced Pilau Bean & Sweet Potato Hash",
      "subtitle": "Aromatic cumin, cardamom, and cinnamon skillet with kidney beans and sweet potato",
      "cuisine": "Ugandan",
      "category": "quick",
      "image": "./images/pilau-bean-sweet-potato-hash.jpg",
      "prepMinutes": 5,
      "cookMinutes": 10,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Delivers classic East African pilau warmth with high fiber and zero heavy white rice crash.",
      "nutrition": {
        "kcal": 350,
        "protein": "13g",
        "fiber": "10g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "red-beans",
          "name": "Pre-cooked red beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "rinsed"
        },
        {
          "id": "sweet-potato",
          "name": "Sweet potato",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "micro-diced"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "sliced"
        },
        {
          "id": "pilau-spices",
          "name": "Cumin, cinnamon & cardamom",
          "amount": 1.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "ground blend"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Peel sweet potato and cut into small 1 cm micro-dice (small cubes cook tender in under 10 minutes without pre-boiling); finely dice red onion and rinse pre-cooked red beans."
        },
        {
          "text": "Heat 1 teaspoon oil in a wide skillet over medium-high heat; saute diced red onion and micro-diced sweet potato with a pinch of salt for 4 minutes until edges start browning.",
          "timerMin": 4
        },
        {
          "text": "Stir in 1/2 teaspoon ground cumin, 1/4 teaspoon cinnamon, 2 crushed cardamom pods (or pinch ground), and 1 minced garlic clove for 30 seconds until richly spiced and fragrant."
        },
        {
          "text": "Add pre-cooked red beans and 1/2 cup water, cover with a lid, and simmer on medium-low heat for 6 minutes until sweet potato cubes are fork-tender and liquid reduces to a glossy glaze; scatter fresh chopped coriander and squeeze lime over top.",
          "timerMin": 6
        }
      ],
      "ugandaTip": "Top with a fried or poached egg when you want extra post-workout protein."
    },
    {
      "id": "asian-garlic-soy-egg-rice",
      "title": "15-Min Asian Veggie & Egg Fried Rice",
      "subtitle": "Light pan-tossed rice packed with carrots, cabbage, ginger, garlic, and eggs",
      "cuisine": "Asian",
      "category": "quick",
      "image": "./images/asian-garlic-soy-egg-rice.jpg",
      "prepMinutes": 5,
      "cookMinutes": 8,
      "totalMinutes": 13,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Doubling the vegetables and eggs keeps portions balanced and much lighter than takeout fried rice.",
      "nutrition": {
        "kcal": 380,
        "protein": "16g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cooked-rice",
          "name": "Cooked brown or basmati rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1800,
          "prep": "chilled leftover works best"
        },
        {
          "id": "eggs",
          "name": "Farm eggs",
          "amount": 3,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1800,
          "prep": "beaten"
        },
        {
          "id": "carrots",
          "name": "Carrots & shredded cabbage",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "finely diced"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Scramble beaten eggs quickly in 1 teaspoon oil for 1 minute, then push to the side of the pan."
        },
        {
          "text": "Saute carrots, cabbage, ginger, and garlic over high heat for 3 minutes until crisp-tender.",
          "timerMin": 3
        },
        {
          "text": "Toss in cooked rice and soy sauce for 3 minutes until hot and smoky; scatter sliced spring onions.",
          "timerMin": 3
        }
      ],
      "ugandaTip": "Always cook extra rice on Sunday — chilled day-old rice fries cleanly with almost no oil."
    },
    {
      "id": "coconut-cassava-blackeye-peas",
      "title": "Coconut Cassava & Black-Eyed Pea (Mpindi) Pot",
      "subtitle": "Creamy turmeric coconut simmer with tender cassava chunks and high-fiber peas",
      "cuisine": "Ugandan",
      "category": "onepot",
      "image": "./images/coconut-cassava-blackeye-peas.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Pre-boiled black-eyed peas and root cassava deliver clean fuel, potassium, and gut fiber.",
      "nutrition": {
        "kcal": 420,
        "protein": "13g",
        "fiber": "11g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cassava",
          "name": "Fresh peeled cassava",
          "amount": 450,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "cut in 3cm chunks, core removed"
        },
        {
          "id": "black-eyed-peas",
          "name": "Pre-boiled black-eyed peas (mpindi)",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed"
        },
        {
          "id": "coconut-milk",
          "name": "Light coconut milk",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "pantry",
          "estUgx": 3000,
          "prep": "plus 1 cup water"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Saute onion, garlic, and turmeric in 1 teaspoon oil for 3 minutes."
        },
        {
          "text": "Add cassava chunks, coconut milk, and water; simmer covered for 18 minutes until cassava begins to soften.",
          "timerMin": 18
        },
        {
          "text": "Stir in black-eyed peas and simmer 6 more minutes until sauce turns creamy and cassava is fork-tender. Finish with coriander.",
          "timerMin": 6
        }
      ],
      "ugandaTip": "Always slice out the fibrous center vein of cassava before simmering so every bite is silky."
    },
    {
      "id": "italian-lemon-chicken-orzo-rice",
      "title": "Italian Lemon-Garlic Chicken & Rice One-Pot",
      "subtitle": "Juicy chicken breast simmered with aromatic rice, tomatoes, and wilted greens",
      "cuisine": "Italian",
      "category": "onepot",
      "image": "./images/italian-lemon-chicken-orzo-rice.jpg",
      "prepMinutes": 8,
      "cookMinutes": 22,
      "totalMinutes": 30,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Everything cooks in one pot so chicken juices and lemon zest flavor the rice without butter.",
      "nutrition": {
        "kcal": 410,
        "protein": "34g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Chicken breast",
          "amount": 400,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9500,
          "prep": "cubed"
        },
        {
          "id": "rice",
          "name": "Basmati or long-grain rice",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2500,
          "prep": "rinsed"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "dodo",
          "name": "Spinach or tender sukuma",
          "amount": 1,
          "unit": "handful",
          "aisle": "greens",
          "estUgx": 700,
          "prep": "shredded"
        },
        {
          "id": "lemon",
          "name": "Lemon, garlic & oregano",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "juiced & minced"
        }
      ],
      "steps": [
        {
          "text": "Brown chicken cubes with salt, pepper, garlic, and oregano in 1 teaspoon olive oil for 4 minutes.",
          "timerMin": 4
        },
        {
          "text": "Add rinsed rice, diced tomatoes, lemon juice, and 2 cups water. Bring to a boil, cover low, and simmer 16 minutes.",
          "timerMin": 16
        },
        {
          "text": "Fold in shredded greens, cover 2 minutes off heat to steam, and fluff before serving."
        }
      ],
      "ugandaTip": "Use broken pasta (orzo) or local basmati rice — both cook cleanly in the exact same 1:2 liquid ratio."
    },
    {
      "id": "roasted-kuroiler-root-tray",
      "title": "Herb-Roasted Chicken & Pumpkin Root Tray",
      "subtitle": "Skinless chicken drumsticks roasted with orange pumpkin, sweet potato, and rosemary",
      "cuisine": "Ugandan",
      "category": "slow",
      "image": "./images/roasted-kuroiler-root-tray.jpg",
      "prepMinutes": 15,
      "cookMinutes": 40,
      "totalMinutes": 55,
      "servings": 3,
      "tags": [
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Removing chicken skin before roasting cuts saturated fat while pumpkin provides rich beta-carotene.",
      "nutrition": {
        "kcal": 430,
        "protein": "33g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-pieces",
          "name": "Chicken drumsticks (skinless)",
          "amount": 600,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 12000,
          "prep": "scored slightly"
        },
        {
          "id": "pumpkin",
          "name": "Orange pumpkin (ensujju)",
          "amount": 300,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 1800,
          "prep": "wedges"
        },
        {
          "id": "sweet-potato",
          "name": "Sweet potatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "chunks"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "petals"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Rosemary or thyme",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "chopped or dried"
        }
      ],
      "steps": [
        {
          "text": "Preheat oven to 200°C / 400°F. Peel and cut orange pumpkin (ensujju) and sweet potatoes into chunky 3 cm wedges and slice red onion into thick petals."
        },
        {
          "text": "Pat skinless chicken drumsticks dry; toss chicken and root wedges in a wide roasting tray with 1 tablespoon oil, 4 crushed garlic cloves, 1 teaspoon rosemary or thyme, 1 teaspoon paprika, 1 teaspoon salt, and black pepper."
        },
        {
          "text": "Spread in a single uncrowded layer and roast 25 minutes, then flip drumsticks and toss the pumpkin and sweet potato wedges so both sides caramelize.",
          "timerMin": 25
        },
        {
          "text": "Roast 15 minutes more until chicken is golden and cooked through and root wedges are fork-tender with crisp sweet edges; rest 5 minutes and serve with fresh kachumbari.",
          "timerMin": 15
        }
      ],
      "ugandaTip": "Roast two trays on Sunday so weekday lunches are just heat-and-eat."
    },
    {
      "id": "asian-sesame-glazed-tilapia",
      "title": "Asian Sesame-Ginger Baked Tilapia Rice Bowl",
      "subtitle": "Flaky Lake Victoria tilapia glazed in soy, ginger, and lime with cucumber & rice",
      "cuisine": "Asian",
      "category": "slow",
      "image": "./images/asian-sesame-glazed-tilapia.jpg",
      "prepMinutes": 15,
      "cookMinutes": 20,
      "totalMinutes": 35,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Baking fish in ginger-lime soy glaze locks in moisture and omega-3s with almost zero oil.",
      "nutrition": {
        "kcal": 410,
        "protein": "35g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "tilapia-fillet",
          "name": "Fresh tilapia fillets",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9500,
          "prep": "patted dry"
        },
        {
          "id": "rice",
          "name": "Steamed rice",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2500,
          "prep": "dry measure"
        },
        {
          "id": "cucumber",
          "name": "Crisp cucumber",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "thin ribbons"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim seeds & lime",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 600,
          "prep": "garnish"
        }
      ],
      "steps": [
        {
          "text": "Marinate tilapia fillets in soy-ginger-lime glaze for 15 minutes while steaming rice.",
          "timerMin": 15
        },
        {
          "text": "Bake fish at 200°C / 400°F (or cover-steam in a skillet) for 15 minutes until flaky.",
          "timerMin": 15
        },
        {
          "text": "Serve warm fish over steamed rice alongside crisp cucumber ribbons and toasted simsim seeds."
        }
      ],
      "ugandaTip": "A single teaspoon of raw honey balances the salty soy sauce without spiking blood sugar."
    },
    {
      "id": "mango-pawpaw-turmeric-tonic",
      "title": "Golden Mango, Pawpaw & Turmeric Morning Juice",
      "subtitle": "Creamy sunlit tropical blend spiced with fresh turmeric root and lemon",
      "cuisine": "Ugandan",
      "category": "juices",
      "image": "./images/mango-pawpaw-turmeric-tonic.jpg",
      "prepMinutes": 8,
      "cookMinutes": 0,
      "totalMinutes": 8,
      "servings": 2,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Turmeric curcumin plus pawpaw digestive enzymes soothe the gut and support immunity.",
      "nutrition": {
        "kcal": 105,
        "protein": "1g",
        "fiber": "3g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "mango",
          "name": "Ripe sweet mango",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "peeled & cubed"
        },
        {
          "id": "pawpaw",
          "name": "Ripe pawpaw",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "cubed"
        },
        {
          "id": "turmeric",
          "name": "Turmeric",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "fresh or ground"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 0.5,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "grated"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced"
        }
      ],
      "steps": [
        {
          "text": "Peel and cube chilled ripe sweet mango and ripe orange pawpaw (discarding black seeds); peel and thinly slice fresh turmeric root (or measure 1/2 teaspoon ground) and fresh ginger."
        },
        {
          "text": "Combine mango, pawpaw, turmeric, ginger, and 1.5 cups chilled filtered water in your blender."
        },
        {
          "text": "Blend on high speed for 45 seconds until glowing golden-orange and completely velvety."
        },
        {
          "text": "Stir in freshly squeezed lemon juice plus a tiny pinch of freshly cracked black pepper (helps your body absorb turmeric curcumin) and pour straight into chilled glasses."
        }
      ],
      "ugandaTip": "If fresh turmeric root is out of season, 1/2 teaspoon ground turmeric works cleanly."
    },
    {
      "id": "watermelon-mint-lime-cooler",
      "title": "Watermelon, Garden Mint & Lime Cooler",
      "subtitle": "Crisp post-workout electrolyte hydration with zero added sugar",
      "cuisine": "Ugandan",
      "category": "juices",
      "image": "./images/watermelon-mint-lime-cooler.jpg",
      "prepMinutes": 6,
      "cookMinutes": 0,
      "totalMinutes": 6,
      "servings": 3,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Natural watermelon L-citrulline and potassium rehydrate rapidly after warm-weather workouts.",
      "nutrition": {
        "kcal": 54,
        "protein": "1g",
        "fiber": "1g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "watermelon",
          "name": "Sweet red watermelon",
          "amount": 4,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "cubed"
        },
        {
          "id": "mint",
          "name": "Fresh garden mint leaves",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "washed"
        },
        {
          "id": "lime",
          "name": "Fresh lime",
          "amount": 1.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 750,
          "prep": "juiced"
        }
      ],
      "steps": [
        {
          "text": "Chill ripe red watermelon well, then cut into seed-flicked chunks; rinse a generous handful of fresh garden mint leaves and halve 1 fresh lime."
        },
        {
          "text": "Add watermelon chunks, fresh mint leaves, and freshly squeezed lime juice to a blender (no water needed — watermelon is over 90% natural juice)."
        },
        {
          "text": "Pulse gently for 15 to 20 seconds until liquid and bright ruby-pink without pulverizing any stray seeds."
        },
        {
          "text": "Pour through a coarse strainer over ice cubes, adding a tiny pinch of sea salt if drinking after exercise to replenish electrolytes, and garnish with a fresh mint sprig."
        }
      ],
      "ugandaTip": "No water needed — watermelon is already over 90% natural hydrating water."
    },
    {
      "id": "pineapple-ginger-lemongrass-tea",
      "title": "Chilled Pineapple, Ginger & Lemongrass (Kisubi) Brew",
      "subtitle": "Aromatic Ugandan lemongrass steeped with fresh pineapple peels and spicy ginger",
      "cuisine": "Ugandan",
      "category": "teas",
      "image": "./images/pineapple-ginger-lemongrass-tea.jpg",
      "prepMinutes": 8,
      "cookMinutes": 15,
      "totalMinutes": 23,
      "servings": 5,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Lemongrass and ginger calm digestion and curb sweet cravings with minimal calories.",
      "nutrition": {
        "kcal": 42,
        "protein": "0g",
        "fiber": "1g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "lemongrass",
          "name": "Fresh lemongrass stalks (kisubi)",
          "amount": 3,
          "unit": "stalks",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "bruised & knotted"
        },
        {
          "id": "pineapple",
          "name": "Ripe pineapple (flesh + clean peels)",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "chopped"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger root",
          "amount": 2,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "sliced"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced after cooling"
        }
      ],
      "steps": [
        {
          "text": "Scrub a ripe Ugandan pineapple thoroughly under running water before peeling so the aromatic peels are clean; reserve peels for brewing and cube the sweet flesh separately. Bruise fresh lemongrass (kisubi) stalks with the back of a knife."
        },
        {
          "text": "Place bruised lemongrass, thinly sliced fresh ginger root, and clean pineapple peels in a large pot with 2 liters water; bring to a boil, then cover and simmer gently for 15 minutes until deeply fragrant.",
          "timerMin": 15
        },
        {
          "text": "While the tea simmers, blend the reserved pineapple flesh with 1/2 cup cold water until smooth, then pass through a fine mesh strainer to extract pure golden pineapple juice."
        },
        {
          "text": "Strain the hot spiced lemongrass-ginger brew into a large pitcher, cool slightly, stir in the fresh pineapple juice and freshly squeezed lemon juice, and refrigerate thoroughly before serving over ice."
        }
      ],
      "ugandaTip": "Serve hot as an evening digestive tea or ice-cold during the afternoon."
    },
    {
      "id": "yogurt-chia-mango-parfait",
      "title": "Plain Yogurt, Chia Seeds & Mango Cinnamon Bowl",
      "subtitle": "Creamy probiotic plain yogurt layered with soaked chia seeds, mango, and warm spice",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "image": "./images/yogurt-chia-mango-parfait.jpg",
      "prepMinutes": 5,
      "cookMinutes": 0,
      "totalMinutes": 5,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Plain yogurt probiotics plus chia omega-3 fiber keep digestion calm and fullness steady for hours.",
      "nutrition": {
        "kcal": 295,
        "protein": "13g",
        "fiber": "10g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 1,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 2500,
          "prep": "chilled"
        },
        {
          "id": "chia-seeds",
          "name": "Chia seeds",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 1000,
          "prep": "stirred in or soaked 5 min"
        },
        {
          "id": "mango",
          "name": "Ripe sweet mango or pawpaw",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "cinnamon",
          "name": "Cinnamon & cardamom pinch",
          "amount": 0.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "warm spice"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim or crushed g-nuts",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 400,
          "prep": "crunch topping"
        }
      ],
      "steps": [
        {
          "text": "Spoon 1 cup chilled plain unsweetened yogurt into a breakfast bowl and stir in 1 tablespoon chia seeds, 1/4 teaspoon ground cinnamon, and a tiny pinch of cardamom until evenly distributed."
        },
        {
          "text": "Let the yogurt sit for 5 minutes (giving it one more quick stir) so the chia seeds begin to hydrate and lightly thicken the bowl without clumping.",
          "timerMin": 5
        },
        {
          "text": "Meanwhile, dice chilled ripe sweet mango (or pawpaw) into neat bite-sized cubes and measure out toasted simsim seeds or crushed roasted groundnuts."
        },
        {
          "text": "Pile fresh mango cubes over the spiced chia yogurt, scatter toasted simsim or groundnuts on top for crunch, and serve chilled."
        }
      ],
      "ugandaTip": "Always pick plain unsweetened yogurt — ripe Ugandan mango gives all the sweetness you need."
    },
    {
      "id": "overnight-chia-pineapple-pudding",
      "title": "Overnight Chia, Yogurt & Passion Fruit Pot",
      "subtitle": "Make-ahead chilled chia pudding layered with tangy Ugandan passion fruit and mint",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "image": "./images/overnight-chia-pineapple-pudding.jpg",
      "prepMinutes": 5,
      "cookMinutes": 0,
      "totalMinutes": 5,
      "servings": 1,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Soaking chia seeds overnight unlocks soluble fiber that supports gut health and steady energy.",
      "nutrition": {
        "kcal": 270,
        "protein": "10g",
        "fiber": "12g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "chia-seeds",
          "name": "Chia seeds",
          "amount": 2.5,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "whole"
        },
        {
          "id": "yogurt",
          "name": "Plain yogurt + splash milk/water",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 2000,
          "prep": "whisked smooth"
        },
        {
          "id": "passion-fruit",
          "name": "Fresh passion fruits",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "pulp scooped"
        },
        {
          "id": "banana",
          "name": "Sweet banana slices",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "sliced"
        },
        {
          "id": "mint",
          "name": "Fresh mint & cinnamon",
          "amount": 1,
          "unit": "pinch",
          "aisle": "greens",
          "estUgx": 300,
          "prep": "garnish"
        }
      ],
      "steps": [
        {
          "text": "Combine 2 tablespoons chia seeds, 3/4 cup plain unsweetened yogurt, 3 tablespoons cow/soya milk or cold water, and 1/4 teaspoon cinnamon in a clean jar or bowl, whisking well with a fork."
        },
        {
          "text": "Let sit 5 minutes, then stir thoroughly a second time (this key step prevents chia seeds from settling into a clump at the bottom)."
        },
        {
          "text": "Cover and refrigerate overnight (or at least 30 minutes) until thick, spoonable, and pudding-like.",
          "timerMin": 30
        },
        {
          "text": "Just before eating, top with sliced sweet banana, scooped fresh passion fruit pulp, and torn garden mint leaves."
        }
      ],
      "ugandaTip": "Make 3 jars on Sunday night for grab-and-go weekday breakfasts."
    },
    {
      "id": "black-bean-avocado-lime-salad",
      "title": "Cumin-Lime Black Bean, Avocado & Mango Salad",
      "subtitle": "Fiber-packed black beans tossed with roasted cumin, coriander, tomatoes, and lime",
      "cuisine": "Mediterranean",
      "category": "salads",
      "image": "./images/black-bean-avocado-lime-salad.jpg",
      "prepMinutes": 12,
      "cookMinutes": 0,
      "totalMinutes": 12,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Black beans are loaded with antioxidants, plant protein, and resistant starch for gut health.",
      "nutrition": {
        "kcal": 355,
        "protein": "15g",
        "fiber": "13g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "black-beans",
          "name": "Cooked black beans",
          "amount": 2,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2500,
          "prep": "rinsed & drained"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "cubed"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "red-onion",
          "name": "Red onion",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "finely diced"
        },
        {
          "id": "cumin-coriander",
          "name": "Ground cumin, paprika & fresh coriander",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 700,
          "prep": "herb & spice pairing"
        },
        {
          "id": "lime",
          "name": "Fresh lime & 1 tsp olive oil",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced"
        }
      ],
      "steps": [
        {
          "text": "Rinse cooked black beans under cool water and drain very well so the salad is crisp rather than watery; soak thinly sliced red onion in cold salted water for 5 minutes, then drain."
        },
        {
          "text": "Place drained black beans in a mixing bowl with 1/2 teaspoon ground cumin, 1/2 teaspoon paprika, a tiny pinch of grated garlic, juice of 1 fresh lime, 1 teaspoon olive oil, and 1/2 teaspoon salt; toss well and let sit 3 minutes so the beans absorb the spices."
        },
        {
          "text": "Dice firm ripe tomatoes, cube ripe sweet mango (optional tropical note), chop fresh coriander leaves, and cube half a ripe avocado."
        },
        {
          "text": "Fold tomatoes, drained red onion, coriander, mango, and avocado gently into the spiced black beans right before serving so avocado stays neat and bright."
        }
      ],
      "ugandaTip": "Black beans pair naturally with cumin, garlic, lime, and coriander — skip heavy sauces completely."
    },
    {
      "id": "spiced-yogurt-herb-chicken",
      "title": "Yogurt, Turmeric & Garlic Herb Chicken",
      "subtitle": "Plain yogurt tenderizes lean chicken with turmeric, cumin, garlic, and cucumber-mint sauce",
      "cuisine": "Mediterranean",
      "category": "quick",
      "image": "./images/spiced-yogurt-herb-chicken.jpg",
      "prepMinutes": 8,
      "cookMinutes": 10,
      "totalMinutes": 18,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Using plain yogurt as a marinade keeps lean chicken juicy with almost zero oil while adding gut-friendly herbs.",
      "nutrition": {
        "kcal": 340,
        "protein": "36g",
        "fiber": "3g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8500,
          "prep": "cut in strips"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "split for marinade & mint dip"
        },
        {
          "id": "turmeric",
          "name": "Turmeric",
          "amount": 0.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "ground"
        },
        {
          "id": "cumin",
          "name": "Ground cumin",
          "amount": 0.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "ground"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "cucumber",
          "name": "Cucumber",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "grated"
        },
        {
          "id": "mint",
          "name": "Fresh mint",
          "amount": 0.25,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 300,
          "prep": "chopped"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "juiced"
        }
      ],
      "steps": [
        {
          "text": "Coat chicken strips in half the plain yogurt mixed with garlic, ginger, turmeric, cumin, lemon juice, and salt."
        },
        {
          "text": "Sear in a hot lightly oiled skillet for 4 minutes per side (8 minutes total) until golden-charred and cooked through.",
          "timerMin": 8
        },
        {
          "text": "Mix remaining plain yogurt with grated cucumber, chopped mint, lemon pinch, and salt as a cooling drizzle over the chicken and salad."
        }
      ],
      "ugandaTip": "That savory cucumber-mint yogurt sauce (tzatziki/raita style) also tastes amazing over grilled tilapia or roasted sweet potatoes."
    },
    {
      "id": "boiled-cassava-eggs-breakfast",
      "title": "Boiled Cassava, Soft Eggs & Kachumbari",
      "subtitle": "Classic Ugandan morning muwogo balanced with boiled eggs, avocado, and fresh tomato salad",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast",
        "lunch"
      ],
      "image": "./images/boiled-cassava-eggs-breakfast.jpg",
      "prepMinutes": 5,
      "cookMinutes": 18,
      "totalMinutes": 23,
      "servings": 2,
      "tags": [
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Boiling cassava requires zero oil and provides clean slow-release energy balanced by eggs and avocado.",
      "nutrition": {
        "kcal": 410,
        "protein": "15g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cassava",
          "name": "Fresh peeled cassava (muwogo)",
          "amount": 400,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "halved, center fiber removed"
        },
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 4,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 2400,
          "prep": "soft- or hard-boiled"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "sliced"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes, red onion & lime",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "diced kachumbari"
        }
      ],
      "steps": [
        {
          "text": "Place peeled cassava chunks in salted water, cover, and boil 16 to 18 minutes until fork-tender, then drain.",
          "timerMin": 18
        },
        {
          "text": "Boil eggs in a separate small pot for 7 to 8 minutes while dicing quick tomato-onion kachumbari with lime.",
          "timerMin": 8
        },
        {
          "text": "Plate warm cassava with peeled eggs, sliced avocado, and fresh kachumbari."
        }
      ],
      "ugandaTip": "Always pull out the tough stringy core after cutting cassava lengthwise so every piece cooks soft."
    },
    {
      "id": "baked-herb-cassava-wedges",
      "title": "Crispy Baked Garlic & Rosemary Cassava Wedges",
      "subtitle": "Lightly brushed oven-baked muwogo wedges — all the crunch without deep-frying",
      "cuisine": "Ugandan",
      "category": "slow",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/baked-herb-cassava-wedges.jpg",
      "prepMinutes": 10,
      "cookMinutes": 30,
      "totalMinutes": 40,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Par-boiling then baking cuts oil by over 80% compared to deep-fried cassava chips.",
      "nutrition": {
        "kcal": 275,
        "protein": "3g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cassava",
          "name": "Fresh peeled cassava (muwogo)",
          "amount": 550,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "cut into thick wedges, core removed"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Rosemary or thyme",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "chopped or dried"
        },
        {
          "id": "olive-oil",
          "name": "Olive or sunflower oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "lime",
          "name": "Fresh lime wedge",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "for serving"
        }
      ],
      "steps": [
        {
          "text": "Par-boil cassava wedges in lightly salted water for 10 minutes until just starting to soften, then drain and steam dry for 2 minutes.",
          "timerMin": 10
        },
        {
          "text": "Toss wedges gently with 1 tablespoon oil, crushed garlic, rosemary, paprika, and salt."
        },
        {
          "text": "Bake at 210°C / 410°F (or air-fry at 200°C / 400°F) for 20 minutes, flipping halfway, until golden and crisp outside. Squeeze lime over top.",
          "timerMin": 20
        }
      ],
      "ugandaTip": "Pairs wonderfully with grilled tilapia, chicken, or a cooling plain yogurt cucumber-mint dip."
    },
    {
      "id": "cassava-beans-katogo",
      "title": "One-Pot Cassava & Red Beans Katogo",
      "subtitle": "Hearty Ugandan muwogo simmered slowly with pre-boiled Nambale beans and tender dodo",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "breakfast",
        "lunch",
        "dinner"
      ],
      "image": "./images/cassava-beans-katogo.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Combining cassava with high-fiber red beans slows glucose release and keeps you satisfied for hours.",
      "nutrition": {
        "kcal": 425,
        "protein": "14g",
        "fiber": "11g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cassava",
          "name": "Fresh peeled cassava (muwogo)",
          "amount": 450,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2200,
          "prep": "3cm chunks, core removed"
        },
        {
          "id": "red-beans",
          "name": "Pre-boiled Nambale or red beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "with a little bean broth"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "dodo",
          "name": "Fresh dodo or sukuma greens",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "washed & chopped"
        }
      ],
      "steps": [
        {
          "text": "Saute onion, garlic, and ginger in 1 measured tablespoon oil for 3 minutes, then cook diced tomatoes down for 2 more minutes (5 minutes total) into a rich paste.",
          "timerMin": 5
        },
        {
          "text": "Stir in pre-boiled beans and lay cassava chunks on top; add water just to cover, lid tightly, and simmer 20 minutes until cassava is tender.",
          "timerMin": 20
        },
        {
          "text": "Fold in chopped dodo greens for the final 2 minutes off heat so they stay bright green."
        }
      ],
      "ugandaTip": "A spoonful of natural groundnut paste stirred in at the end makes the cassava katogo sauce velvety without extra oil."
    },
    {
      "id": "crispy-baked-irish-wedges",
      "title": "Crispy Baked Garlic & Paprika Irish Wedges",
      "subtitle": "Skin-on Irish potato wedges roasted crisp with rosemary, garlic, and just 1 tbsp oil",
      "cuisine": "Ugandan",
      "category": "slow",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/crispy-baked-irish-wedges.jpg",
      "prepMinutes": 8,
      "cookMinutes": 28,
      "totalMinutes": 36,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Keeping the clean potato skin on adds extra fiber and potassium while oven-baking cuts deep-fry oil.",
      "nutrition": {
        "kcal": 245,
        "protein": "5g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "irish-potatoes",
          "name": "Medium Irish potatoes (washed, skin on)",
          "amount": 600,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 3000,
          "prep": "cut into thick wedges"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Rosemary or thyme",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "chopped or dried"
        },
        {
          "id": "paprika",
          "name": "Smoked or sweet paprika",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "for color & warmth"
        },
        {
          "id": "olive-oil",
          "name": "Olive or sunflower oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Preheat oven to 210°C / 410°F (or air-fryer to 200°C / 400°F). Scrub medium Irish potatoes well (keep skins on for fiber and crunch), cut into even 8-piece wedges, and pat completely dry with a clean kitchen towel."
        },
        {
          "text": "Toss dry wedges in a large bowl with 1 tablespoon oil, 1 teaspoon smoked or sweet paprika, 2 minced garlic cloves, 1/2 teaspoon dried rosemary or thyme, 3/4 teaspoon salt, and cracked black pepper."
        },
        {
          "text": "Spread wedges cut-side down in a single uncrowded layer on a lined baking tray (crowding makes wedges steam instead of crisp) and bake 15 minutes.",
          "timerMin": 15
        },
        {
          "text": "Flip every wedge cleanly and bake 12 to 13 minutes more until deep golden, blistered, and crisp outside and fluffy inside; serve hot with plain yogurt-mint dip.",
          "timerMin": 13
        }
      ],
      "ugandaTip": "Dip in plain yogurt mixed with lemon, garlic, and chopped coriander instead of sugary ketchup."
    },
    {
      "id": "boiled-irish-herb-plate",
      "title": "Boiled Irish Potatoes, Lemon Herbs & Soft Eggs",
      "subtitle": "Oil-free tender boiled Irish potatoes tossed with coriander, lemon, garlic, and farm eggs",
      "cuisine": "Ugandan",
      "category": "quick",
      "mealSlots": [
        "breakfast",
        "lunch",
        "dinner"
      ],
      "image": "./images/boiled-irish-herb-plate.jpg",
      "prepMinutes": 5,
      "cookMinutes": 15,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Boiled Irish potatoes have one of the highest satiety scores of any whole food, keeping hunger calm for hours.",
      "nutrition": {
        "kcal": 340,
        "protein": "16g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "irish-potatoes",
          "name": "Small or medium Irish potatoes",
          "amount": 500,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "halved or quartered"
        },
        {
          "id": "eggs",
          "name": "Fresh farm eggs",
          "amount": 4,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 2400,
          "prep": "soft- or hard-boiled"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander or parsley",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "finely chopped"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon, 1 tsp olive oil & black pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "tossed while warm"
        }
      ],
      "steps": [
        {
          "text": "Boil halved Irish potatoes in lightly salted water for 14 to 15 minutes until fork-tender, while boiling the eggs in a small pot for 7 to 8 minutes.",
          "timerMin": 15
        },
        {
          "text": "While still steaming, toss gently with 1 teaspoon olive oil, lemon juice, chopped coriander, and black pepper."
        },
        {
          "text": "Serve beside peeled boiled eggs and a crisp cucumber-tomato salad."
        }
      ],
      "ugandaTip": "Tossing boiled potatoes with herbs and lemon while still hot lets the flavor soak right in without butter."
    },
    {
      "id": "loaded-baked-jacket-irish",
      "title": "Baked Jacket Irish Potato with Black Beans & Yogurt",
      "subtitle": "Fluffy oven-baked whole Irish potato split and loaded with spiced black beans and yogurt",
      "cuisine": "Mediterranean",
      "category": "slow",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/loaded-baked-jacket-irish.jpg",
      "prepMinutes": 8,
      "cookMinutes": 45,
      "totalMinutes": 53,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Swapping butter and heavy cheese for spiced black beans and plain yogurt creates a high-fiber comfort dinner.",
      "nutrition": {
        "kcal": 390,
        "protein": "16g",
        "fiber": "12g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "irish-potatoes",
          "name": "Large baking Irish potatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "scrubbed & pricked with fork"
        },
        {
          "id": "black-beans",
          "name": "Cooked black or red beans",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "warmed with cumin & garlic"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 4,
          "unit": "tbsp",
          "aisle": "protein",
          "estUgx": 1000,
          "prep": "cooling topping"
        },
        {
          "id": "tomatoes",
          "name": "Diced tomato, onion & coriander",
          "amount": 1,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "fresh kachumbari"
        }
      ],
      "steps": [
        {
          "text": "Scrub large Irish potatoes, prick all over with a fork, rub with a tiny drop of oil and salt, and bake at 200°C / 400°F for 45 minutes until tender inside and crisp outside.",
          "timerMin": 45
        },
        {
          "text": "Warm black beans with ground cumin, garlic, and a splash of water for 3 minutes."
        },
        {
          "text": "Slice a cross on top of each hot potato, fluff the inside with a fork, and load with spiced beans, fresh kachumbari, and a spoonful of plain yogurt."
        }
      ],
      "ugandaTip": "To cut baking time in half, microwave the pricked potatoes for 6 minutes first, then crisp in the oven for 15 minutes."
    },
    {
      "id": "light-ugandan-beef-pilau",
      "title": "Light Spiced Ugandan Beef Pilau & Kachumbari",
      "subtitle": "Fragrant basmati rice simmered with lean beef, caramelized onions, garlic, ginger, and pilau masala",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/light-ugandan-beef-pilau.jpg",
      "prepMinutes": 12,
      "cookMinutes": 33,
      "totalMinutes": 45,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "Cooking lean beef and basmati rice with 1 measured tablespoon oil gives full East African pilau flavor without grease.",
      "nutrition": {
        "kcal": 440,
        "protein": "28g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "rice",
          "name": "Basmati or super rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "washed & soaked 10 min"
        },
        {
          "id": "beef-meat",
          "name": "Lean beef cubes (pre-boiled tender)",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8500,
          "prep": "save 2.5 cups lean broth"
        },
        {
          "id": "red-onion",
          "name": "Red onions",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "thinly sliced"
        },
        {
          "id": "pilau-spices",
          "name": "Pilau masala (cumin, cardamom, cinnamon, cloves)",
          "amount": 2,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "freshly ground"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes & lime (for kachumbari)",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "served fresh on the side"
        }
      ],
      "steps": [
        {
          "text": "Caramelize sliced onions slowly in 1 tablespoon oil with a splash of water for 7 minutes until deep golden-brown.",
          "timerMin": 7
        },
        {
          "text": "Stir in garlic, ginger, pilau masala, and tender beef cubes for 2 minutes until deeply aromatic."
        },
        {
          "text": "Fold in drained rice, pour in 2.5 cups lean beef broth (or water), cover tightly, and simmer on low for 18 minutes until fluffy. Rest 5 minutes and serve with crisp kachumbari.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Always pair pilau with a generous bowl of raw tomato-onion kachumbari to add fresh fiber and vitamin C."
    },
    {
      "id": "swahili-coconut-rice-beans",
      "title": "Swahili Coconut Rice & Spiced Red Beans",
      "subtitle": "Fragrant rice steamed in light coconut milk served with protein-rich Nambale beans",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/swahili-coconut-rice-beans.jpg",
      "prepMinutes": 8,
      "cookMinutes": 22,
      "totalMinutes": 30,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Rice and beans form a complete plant protein while light coconut milk adds richness without heavy frying.",
      "nutrition": {
        "kcal": 425,
        "protein": "14g",
        "fiber": "9g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "rice",
          "name": "Basmati or long-grain rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "rinsed until clear"
        },
        {
          "id": "red-beans",
          "name": "Pre-boiled Nambale or red beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "drained"
        },
        {
          "id": "coconut-milk",
          "name": "Light coconut milk",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "pantry",
          "estUgx": 3000,
          "prep": "plus 2 cups water"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Saute chopped onion and garlic in 1 teaspoon oil for 3 minutes until soft and fragrant."
        },
        {
          "text": "Add rinsed rice, beans, cardamom pinch, salt, coconut milk, and water. Bring to a gentle boil."
        },
        {
          "text": "Cover tightly and simmer on lowest heat for 18 minutes until liquid absorbs and rice is fluffy. Finish with fresh coriander.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Pairs brilliantly with sautéed dodo or sukuma wiki and a slice of ripe avocado."
    },
    {
      "id": "onepot-tomato-veggie-rice",
      "title": "One-Pot Spiced Tomato, Carrot & Pea Rice",
      "subtitle": "Vibrant market tomato rice loaded with sweet carrots, green peas, and bell pepper",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/onepot-tomato-veggie-rice.jpg",
      "prepMinutes": 8,
      "cookMinutes": 22,
      "totalMinutes": 30,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Blending fresh market tomatoes directly into the cooking liquid infuses every grain with lycopene and flavor.",
      "nutrition": {
        "kcal": 355,
        "protein": "9g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "rice",
          "name": "Long-grain or basmati rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "rinsed well"
        },
        {
          "id": "tomatoes",
          "name": "Ripe red tomatoes",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "blended or grated smooth"
        },
        {
          "id": "carrots",
          "name": "Carrots & green peas",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "bell-pepper",
          "name": "Green or red bell pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        }
      ],
      "steps": [
        {
          "text": "Saute onion, garlic, ginger, and thyme in 1 tablespoon oil for 3 minutes, then simmer blended tomatoes for 5 minutes until thick.",
          "timerMin": 5
        },
        {
          "text": "Stir in rinsed rice, carrots, peas, bell pepper, salt, and 2 cups water. Bring to a boil."
        },
        {
          "text": "Cover tightly and cook on low heat for 18 minutes until fluffy, then fluff gently with a fork.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Serve alongside grilled chicken, boiled eggs, or slow-simmered mince-cabbage soup."
    },
    {
      "id": "garlic-turmeric-chicken-rice",
      "title": "Golden Turmeric-Garlic Rice & Herb Chicken Bowl",
      "subtitle": "Fragrant yellow turmeric rice topped with pan-seared chicken breast, cucumber, and avocado",
      "cuisine": "Mediterranean",
      "category": "quick",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/garlic-turmeric-chicken-rice.jpg",
      "prepMinutes": 6,
      "cookMinutes": 18,
      "totalMinutes": 24,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Turmeric and black pepper add anti-inflammatory warmth to a clean protein-and-rice fitness bowl.",
      "nutrition": {
        "kcal": 445,
        "protein": "35g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "rice",
          "name": "Basmati rice",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2500,
          "prep": "rinsed"
        },
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "sliced strips"
        },
        {
          "id": "turmeric-garlic",
          "name": "Turmeric, minced garlic & black pepper",
          "amount": 1.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado & cucumber",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "sliced fresh"
        }
      ],
      "steps": [
        {
          "text": "Warm garlic and turmeric in 1 teaspoon oil for 30 seconds, add rinsed rice, salt, and 2 cups water, cover, and simmer 15 minutes until fluffy.",
          "timerMin": 15
        },
        {
          "text": "Meanwhile sear seasoned chicken strips in a hot pan for 6 minutes until golden.",
          "timerMin": 6
        },
        {
          "text": "Serve golden rice topped with warm chicken, crisp cucumber, sliced avocado, and a squeeze of lemon."
        }
      ],
      "ugandaTip": "Add a spoonful of plain yogurt with lemon and mint on top to make it taste like a gourmet Mediterranean rice bowl."
    },
    {
      "id": "mediterranean-herb-rice-salad",
      "title": "Chilled Lemon-Herb Rice, Chickpea & Cucumber Bowl",
      "subtitle": "Refreshing cooled rice salad with chickpeas, tomatoes, coriander, and olive-lemon dressing",
      "cuisine": "Mediterranean",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/mediterranean-herb-rice-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 0,
      "totalMinutes": 10,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Chilled cooked rice develops gut-friendly resistant starch and makes an ideal no-reheat office lunch.",
      "nutrition": {
        "kcal": 360,
        "protein": "12g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cooked-rice",
          "name": "Cooked chilled basmati or brown rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1800,
          "prep": "fluffed cool"
        },
        {
          "id": "chickpeas",
          "name": "Cooked chickpeas or black beans",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2500,
          "prep": "rinsed & drained"
        },
        {
          "id": "cucumber",
          "name": "Cucumber & ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander or parsley & mint",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "lemon",
          "name": "Lemon juice & 1 tbsp olive oil",
          "amount": 1,
          "unit": "pcs",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "whisked with cumin pinch"
        }
      ],
      "steps": [
        {
          "text": "Fluff cooled cooked basmati or brown rice with a fork in a wide salad bowl so grains stay separate; rinse and drain cooked chickpeas (or black beans) thoroughly."
        },
        {
          "text": "Dice crisp cucumber and firm ripe tomatoes into small even cubes (matching the size of chickpeas) and finely chop generous fresh coriander/parsley and mint leaves."
        },
        {
          "text": "In a small cup, whisk juice of 1 fresh lemon, 1 tablespoon olive oil, 1/4 teaspoon ground cumin, 1/2 teaspoon salt, and freshly cracked black pepper until glossy."
        },
        {
          "text": "Pour the lemon-herb dressing over the rice, chickpeas, cucumber, tomatoes, and herbs; toss thoroughly and chill 10 minutes before serving so the rice absorbs every bright flavor.",
          "timerMin": 10
        }
      ],
      "ugandaTip": "Perfect way to turn leftover boiled rice into a fresh, energizing next-day lunch."
    },
    {
      "id": "med-roasted-cauliflower-bean-salad",
      "title": "Roasted Cauliflower, Black Bean & Simsim Warm Salad",
      "subtitle": "Golden cumin-roasted cauliflower tossed with black beans, tomatoes, and lemon",
      "cuisine": "Mediterranean",
      "category": "salads",
      "image": "./images/med-roasted-cauliflower-bean-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 18,
      "totalMinutes": 28,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Cruciferous cauliflower and black beans deliver high fiber, antioxidants, and steady plant protein.",
      "nutrition": {
        "kcal": 355,
        "protein": "15g",
        "fiber": "12g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cauliflower",
          "name": "Fresh cauliflower florets",
          "amount": 350,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 4000,
          "prep": "cut bite-sized"
        },
        {
          "id": "black-beans",
          "name": "Pre-boiled black beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed & drained"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "coriander",
          "name": "Fresh parsley or coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        },
        {
          "id": "simsim-lemon",
          "name": "Toasted simsim, cumin & lemon",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "with 1 tsp olive oil"
        }
      ],
      "steps": [
        {
          "text": "Preheat oven to 200°C / 400°F. Cut fresh cauliflower into uniform bite-sized florets so they roast evenly, and rinse and drain pre-boiled black beans."
        },
        {
          "text": "Toss cauliflower florets with 1 teaspoon olive oil, 1/2 teaspoon ground cumin, 1/2 teaspoon paprika, 1/2 teaspoon salt, and black pepper; spread on a lined tray and roast 16 to 18 minutes (or pan-sear covered 10 minutes then uncovered 4 minutes) until golden and nutty at the edges.",
          "timerMin": 16
        },
        {
          "text": "While cauliflower roasts, dice ripe tomatoes, chop fresh parsley or coriander, and dry-toast white simsim seeds in a small pan for 2 minutes until fragrant."
        },
        {
          "text": "Combine warm golden cauliflower, black beans, diced tomatoes, and chopped herbs in a bowl; drizzle with fresh lemon juice and 1 teaspoon olive oil, toss gently, and scatter toasted simsim on top."
        }
      ],
      "ugandaTip": "Works just as well in a wide covered frying pan if you prefer not to turn on an oven."
    },
    {
      "id": "med-stuffed-bell-peppers",
      "title": "Mediterranean Herb-Stuffed Bell Peppers",
      "subtitle": "Sweet bell peppers baked with spiced black beans, zucchini, carrots, and rice",
      "cuisine": "Mediterranean",
      "category": "slow",
      "image": "./images/med-stuffed-bell-peppers.jpg",
      "prepMinutes": 15,
      "cookMinutes": 25,
      "totalMinutes": 40,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Bell peppers pack more vitamin C per serving than oranges, stuffed with fiber-rich beans and veg.",
      "nutrition": {
        "kcal": 365,
        "protein": "13g",
        "fiber": "10g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "bell-pepper",
          "name": "Large red or yellow bell peppers",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "halved & seeded"
        },
        {
          "id": "black-beans",
          "name": "Pre-boiled black beans",
          "amount": 1,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1500,
          "prep": "drained"
        },
        {
          "id": "courgette",
          "name": "Zucchini (courgette) & carrot",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "cooked-rice",
          "name": "Cooked rice",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1200,
          "prep": "fluffed"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes, garlic & oregano",
          "amount": 2,
          "unit": "pcs",
          "aisle": "pantry",
          "estUgx": 1200,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Preheat oven to 200°C / 400°F. Halve large red or yellow bell peppers lengthwise through the stem, scoop out white seeds and ribs, and arrange cut-side up in a snug baking dish with 2 tablespoons water at the bottom."
        },
        {
          "text": "Heat 1 teaspoon olive oil in a skillet over medium-high heat; saute finely diced zucchini, grated carrot, and 2 minced garlic cloves for 3 minutes until slightly softened."
        },
        {
          "text": "Stir in diced tomatoes, 1 teaspoon dried oregano, pre-boiled black beans, cooked rice, 1/2 teaspoon salt, and black pepper; cook 2 minutes until well combined and lightly saucy.",
          "timerMin": 5
        },
        {
          "text": "Pack the warm filling generously into the halved bell peppers, cover the dish loosely with foil (or cook in a covered heavy pot over medium-low heat), and bake 20 to 22 minutes until peppers are fork-tender and edges lightly caramelize.",
          "timerMin": 22
        }
      ],
      "ugandaTip": "Drizzle a spoonful of plain yogurt + lemon over the hot peppers right before serving."
    },
    {
      "id": "med-zucchini-chicken-skewers",
      "title": "Grilled Zucchini, Pepper & Chicken Skewers",
      "subtitle": "Herb-marinated chicken and crisp market veggies with cooling yogurt-mint dip",
      "cuisine": "Mediterranean",
      "category": "onepot",
      "image": "./images/med-zucchini-chicken-skewers.jpg",
      "prepMinutes": 12,
      "cookMinutes": 14,
      "totalMinutes": 26,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Lean grilled protein paired with plain yogurt-mint sauce keeps calories low and flavor bright.",
      "nutrition": {
        "kcal": 380,
        "protein": "38g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8500,
          "prep": "2.5cm cubes"
        },
        {
          "id": "courgette",
          "name": "Zucchini (courgette)",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "thick rounds"
        },
        {
          "id": "bell-pepper",
          "name": "Bell pepper & red onion",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1600,
          "prep": "cut in squares"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 2000,
          "prep": "mixed with mint, garlic & lemon"
        },
        {
          "id": "herbs",
          "name": "Garlic, oregano & lemon",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 900,
          "prep": "marinade"
        }
      ],
      "steps": [
        {
          "text": "Toss chicken cubes, zucchini, bell pepper, and onion with lemon juice, garlic, oregano, paprika, and 1 teaspoon oil."
        },
        {
          "text": "Thread onto skewers (or cook directly in a grill pan) for 12 to 14 minutes, turning until lightly charred and cooked through.",
          "timerMin": 13
        },
        {
          "text": "Serve hot with chilled plain yogurt stirred with chopped mint, grated garlic, and a squeeze of lemon."
        }
      ],
      "ugandaTip": "No skewers needed — sear the chicken and veggies in one hot frying pan for the exact same flavor."
    },
    {
      "id": "med-broccoli-lemon-garlic-bowl",
      "title": "15-Min Lemon-Garlic Broccoli & White Bean Bowl",
      "subtitle": "Crisp-tender broccoli florets sautéed with garlic, olive oil, lemon, and beans",
      "cuisine": "Mediterranean",
      "category": "quick",
      "image": "./images/med-broccoli-lemon-garlic-bowl.jpg",
      "prepMinutes": 5,
      "cookMinutes": 10,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Steaming broccoli briefly preserves sulforaphane and vitamin C while white beans add clean protein.",
      "nutrition": {
        "kcal": 320,
        "protein": "15g",
        "fiber": "10g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "broccoli",
          "name": "Fresh broccoli florets",
          "amount": 300,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 4000,
          "prep": "bite-sized"
        },
        {
          "id": "white-beans",
          "name": "Pre-boiled white or black beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed"
        },
        {
          "id": "garlic",
          "name": "Fresh garlic cloves",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "thinly sliced"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon & olive oil",
          "amount": 1,
          "unit": "pcs",
          "aisle": "pantry",
          "estUgx": 1200,
          "prep": "zest & juice"
        }
      ],
      "steps": [
        {
          "text": "Steam or blanch broccoli florets in 1/4 cup simmering water in a covered pan for 3 minutes until bright emerald green.",
          "timerMin": 3
        },
        {
          "text": "Drain excess water, drizzle 1 tablespoon olive oil, and saute sliced garlic and beans with the broccoli for 3 minutes."
        },
        {
          "text": "Finish off heat with lemon zest, lemon juice, chili flakes, and black pepper."
        }
      ],
      "ugandaTip": "Fresh broccoli is easiest to find at Nakasero Market, Carrefour, or Quality Supermarket."
    },
    {
      "id": "italian-zucchini-pepper-bean-skillet",
      "title": "15-Min Italian Zucchini, Bell Pepper & Bean Skillet",
      "subtitle": "Rustic one-pan courgette, sweet peppers, tomatoes, garlic, and tender beans",
      "cuisine": "Italian",
      "category": "quick",
      "image": "./images/italian-zucchini-pepper-bean-skillet.jpg",
      "prepMinutes": 6,
      "cookMinutes": 9,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Low-calorie Mediterranean vegetables cooked fast in olive oil and herbs make an effortless dinner.",
      "nutrition": {
        "kcal": 305,
        "protein": "13g",
        "fiber": "9g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "courgette",
          "name": "Zucchini (courgettes)",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "half-moons"
        },
        {
          "id": "bell-pepper",
          "name": "Red & green bell peppers",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "sliced strips"
        },
        {
          "id": "white-beans",
          "name": "Pre-boiled white or black beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "drained"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Mixed herbs (oregano/thyme)",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Slice young zucchini (courgettes) into thick half-moons and red and green bell peppers into bite-sized strips; mince 3 garlic cloves and rinse pre-boiled white or black beans."
        },
        {
          "text": "Heat 1 tablespoon olive oil in a wide skillet over medium-high heat; sear bell peppers and zucchini in an even layer for 5 minutes, tossing occasionally, until lightly golden at the edges.",
          "timerMin": 5
        },
        {
          "text": "Lower heat to medium; stir in minced garlic, 1 teaspoon dried oregano or thyme, 1/2 teaspoon salt, and cracked black pepper for 30 seconds until fragrant."
        },
        {
          "text": "Add diced ripe tomatoes and rinsed beans with 2 tablespoons water; simmer gently uncovered for 4 minutes until tomatoes soften into a light, glossy Italian skillet sauce. Serve hot with a squeeze of lemon.",
          "timerMin": 4
        }
      ],
      "ugandaTip": "Serve on its own for a light evening meal or spoon over a small portion of whole-wheat pasta."
    },
    {
      "id": "italian-broccoli-cauliflower-chicken-tray",
      "title": "Italian Herb-Roasted Broccoli, Cauliflower & Chicken",
      "subtitle": "One-tray roast of lean chicken, broccoli, cauliflower, carrots, and rosemary",
      "cuisine": "Italian",
      "category": "slow",
      "image": "./images/italian-broccoli-cauliflower-chicken-tray.jpg",
      "prepMinutes": 12,
      "cookMinutes": 28,
      "totalMinutes": 40,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Cruciferous florets plus lean chicken give high volume and protein with zero heavy sauces.",
      "nutrition": {
        "kcal": 390,
        "protein": "37g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast or thighs",
          "amount": 450,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 10500,
          "prep": "chunked"
        },
        {
          "id": "broccoli",
          "name": "Fresh broccoli",
          "amount": 250,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 3500,
          "prep": "florets"
        },
        {
          "id": "cauliflower",
          "name": "Fresh cauliflower",
          "amount": 250,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 3000,
          "prep": "florets"
        },
        {
          "id": "carrots",
          "name": "Carrots",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "sliced rounds"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Mixed herbs (oregano/thyme)",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Preheat oven to 200°C / 400°F. Cut skinless chicken breast or thighs into thick strips, slice carrots into coins, and break cauliflower and broccoli into uniform florets (keeping broccoli separate so it does not burn)."
        },
        {
          "text": "Toss chicken, carrots, and cauliflower on a wide roasting tray with 1 tablespoon olive oil, 3 minced garlic cloves, 1 teaspoon dried oregano/thyme, 1 teaspoon salt, and black pepper; roast 15 minutes.",
          "timerMin": 15
        },
        {
          "text": "Toss broccoli florets with 1/2 teaspoon oil and a pinch of salt, add them onto the hot tray, turn the chicken pieces once, and roast 12 more minutes until chicken is cooked through and broccoli is crisp-tender with charred tips.",
          "timerMin": 12
        },
        {
          "text": "Take the tray out of the oven, squeeze fresh lemon juice over everything to brighten the roasted herbs, and serve warm."
        }
      ],
      "ugandaTip": "Adding broccoli halfway keeps it vibrant green instead of overcooked."
    },
    {
      "id": "italian-creamy-cauliflower-garlic-soup",
      "title": "Velvety Italian Roasted Garlic & Cauliflower Soup",
      "subtitle": "Naturally creamy dairy-free soup blended smooth with thyme and black pepper",
      "cuisine": "Italian",
      "category": "onepot",
      "image": "./images/italian-creamy-cauliflower-garlic-soup.jpg",
      "prepMinutes": 8,
      "cookMinutes": 18,
      "totalMinutes": 26,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Blended cauliflower creates restaurant-style creaminess with zero heavy cream and under 180 kcal.",
      "nutrition": {
        "kcal": 165,
        "protein": "6g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cauliflower",
          "name": "Fresh cauliflower",
          "amount": 500,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 5000,
          "prep": "roughly chopped"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "carrots",
          "name": "Carrot or white potato",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "diced"
        },
        {
          "id": "herbs",
          "name": "Thyme, rosemary & olive oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Saute chopped onion and garlic in 1 teaspoon olive oil for 3 minutes until sweet and fragrant."
        },
        {
          "text": "Add cauliflower, diced carrot, thyme, salt, and 3.5 cups water; cover and simmer 15 minutes until completely tender.",
          "timerMin": 15
        },
        {
          "text": "Blend smooth in your blender, taste for salt and cracked black pepper, and drizzle 1/2 teaspoon olive oil on top."
        }
      ],
      "ugandaTip": "Top with toasted simsim seeds or roasted black beans for a crunchy high-protein garnish."
    },
    {
      "id": "italian-sukuma-garlic-spaghetti",
      "title": "15-Min Italian Sukuma Wiki, Garlic & Chili Spaghetti",
      "subtitle": "Light aglio e olio pasta tossed with bright Ugandan sukuma greens and lemon",
      "cuisine": "Italian",
      "category": "quick",
      "image": "./images/italian-sukuma-garlic-spaghetti.jpg",
      "prepMinutes": 5,
      "cookMinutes": 10,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "A 50/50 mix of whole-wheat pasta and iron-rich sukuma greens cuts calories while boosting micronutrients.",
      "nutrition": {
        "kcal": 365,
        "protein": "12g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "spaghetti",
          "name": "Whole-wheat spaghetti",
          "amount": 160,
          "unit": "g",
          "aisle": "grains",
          "estUgx": 3200,
          "prep": "dry"
        },
        {
          "id": "sukuma",
          "name": "Fresh sukuma wiki",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "finely ribboned"
        },
        {
          "id": "garlic",
          "name": "Fresh garlic cloves",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "thinly sliced"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon, chili & olive oil",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 1200,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Boil spaghetti in salted water for 9 minutes, dropping the ribboned sukuma wiki into the pasta pot for the final 2 minutes.",
          "timerMin": 9
        },
        {
          "text": "Warm sliced garlic and chili flakes gently in 1 tablespoon olive oil for 1 minute until golden."
        },
        {
          "text": "Toss drained pasta and bright greens into the garlic oil with a splash of pasta water and fresh lemon juice."
        }
      ],
      "ugandaTip": "Adding sukuma straight into the boiling pasta water for the last 2 minutes saves a pot and keeps it vibrant."
    },
    {
      "id": "asian-chicken-broccoli-stirfry",
      "title": "15-Min Asian Chicken & Broccoli Stir-Fry",
      "subtitle": "Tender chicken breast and crisp broccoli florets glazed in ginger-garlic soy",
      "cuisine": "Asian",
      "category": "quick",
      "image": "./images/asian-chicken-broccoli-stirfry.jpg",
      "prepMinutes": 6,
      "cookMinutes": 9,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Classic high-protein fitness meal with crisp cruciferous greens and minimal oil.",
      "nutrition": {
        "kcal": 350,
        "protein": "36g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 320,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8000,
          "prep": "thin slices"
        },
        {
          "id": "broccoli",
          "name": "Fresh broccoli florets",
          "amount": 250,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 3500,
          "prep": "cut small"
        },
        {
          "id": "carrots",
          "name": "Carrot",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "thin coins"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce & lime",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "mixed with 3 tbsp water"
        }
      ],
      "steps": [
        {
          "text": "Sear chicken slices in 1 teaspoon oil over high heat for 4 minutes until browned, then set aside briefly.",
          "timerMin": 4
        },
        {
          "text": "Toss broccoli, carrots, ginger, and garlic in the hot pan with 2 tablespoons water; cover 2 minutes to steam-crisp."
        },
        {
          "text": "Return chicken, pour in soy-lime mixture, and toss 2 minutes until glossy.",
          "timerMin": 2
        }
      ],
      "ugandaTip": "Cutting broccoli florets small helps them steam-sear tender in 2 minutes flat."
    },
    {
      "id": "asian-cauliflower-carrot-fried-rice",
      "title": "15-Min Cauliflower, Carrot & Egg \"Fried Rice\"",
      "subtitle": "Light grated cauliflower wok-tossed with carrots, cabbage, ginger, and eggs",
      "cuisine": "Asian",
      "category": "quick",
      "image": "./images/asian-cauliflower-carrot-fried-rice.jpg",
      "prepMinutes": 7,
      "cookMinutes": 8,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Grating cauliflower into rice-sized grains cuts calories in half while doubling your daily vegetable intake.",
      "nutrition": {
        "kcal": 235,
        "protein": "14g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cauliflower",
          "name": "Fresh cauliflower",
          "amount": 350,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 4000,
          "prep": "grated on coarse box grater"
        },
        {
          "id": "eggs",
          "name": "Farm eggs",
          "amount": 3,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1800,
          "prep": "beaten"
        },
        {
          "id": "carrots",
          "name": "Carrots & cabbage",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "finely diced"
        },
        {
          "id": "bell-pepper",
          "name": "Bell pepper",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "diced"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        }
      ],
      "steps": [
        {
          "text": "Scramble beaten eggs in 1 teaspoon oil for 1 minute and push to the pan edge."
        },
        {
          "text": "Stir-fry carrots, bell pepper, cabbage, ginger, and garlic over high heat for 3 minutes.",
          "timerMin": 3
        },
        {
          "text": "Add grated cauliflower and soy sauce; toss uncovered on high heat for 4 minutes until tender and fluffy.",
          "timerMin": 4
        }
      ],
      "ugandaTip": "A standard kitchen box grater turns cauliflower into perfect \"rice\" in 2 minutes — no food processor required."
    },
    {
      "id": "asian-sesame-cabbage-pepper-bowl",
      "title": "Asian Sesame Cabbage, Zucchini & Pepper Crunch Bowl",
      "subtitle": "Rainbow shredded cabbage, zucchini ribbons, carrots, and bell peppers in lime-soy",
      "cuisine": "Asian",
      "category": "salads",
      "image": "./images/asian-sesame-cabbage-pepper-bowl.jpg",
      "prepMinutes": 12,
      "cookMinutes": 0,
      "totalMinutes": 12,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Five raw colorful vegetables deliver enzymes, crunch, and gut-loving prebiotic fiber.",
      "nutrition": {
        "kcal": 195,
        "protein": "6g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cabbage",
          "name": "Green & purple cabbage",
          "amount": 200,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1200,
          "prep": "thinly shredded"
        },
        {
          "id": "courgette",
          "name": "Young fresh zucchini",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "peeled into thin ribbons"
        },
        {
          "id": "carrots",
          "name": "Carrots & red bell pepper",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "thin matchsticks"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim & crushed g-nuts",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 900,
          "prep": "crunchy topping"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        }
      ],
      "steps": [
        {
          "text": "Finely shred green and purple cabbage, shave young fresh zucchini into thin ribbons with a peeler, julienne carrots into matchsticks, and thinly slice red bell pepper."
        },
        {
          "text": "In a small jar, whisk 1.5 tablespoons light soy sauce, juice of 1 fresh lime, 1 teaspoon grated fresh ginger, 1 teaspoon oil, and a tiny pinch of chili flakes until emulsified."
        },
        {
          "text": "Combine all crunchy shredded vegetables in a large mixing bowl and dry-toast simsim seeds in a small pan for 2 minutes if not already toasted."
        },
        {
          "text": "Pour the ginger-lime soy dressing over the vegetables right before serving, toss thoroughly so every ribbon glistens, and scatter toasted simsim and crushed groundnuts on top."
        }
      ],
      "ugandaTip": "Use a vegetable peeler to shave raw zucchini into delicate noodle ribbons."
    },
    {
      "id": "asian-ginger-glazed-cauliflower-broccoli",
      "title": "Asian Ginger-Garlic Glazed Cauliflower & Broccoli",
      "subtitle": "Seared broccoli, cauliflower, and sweet bell pepper in glossy ginger-lime glaze",
      "cuisine": "Asian",
      "category": "onepot",
      "image": "./images/asian-ginger-glazed-cauliflower-broccoli.jpg",
      "prepMinutes": 8,
      "cookMinutes": 12,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Double cruciferous vegetables cooked quickly retain crunch, potassium, and anti-inflammatory compounds.",
      "nutrition": {
        "kcal": 215,
        "protein": "8g",
        "fiber": "8g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cauliflower",
          "name": "Fresh cauliflower",
          "amount": 250,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 3000,
          "prep": "small florets"
        },
        {
          "id": "broccoli",
          "name": "Fresh broccoli",
          "amount": 250,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 3500,
          "prep": "small florets"
        },
        {
          "id": "bell-pepper",
          "name": "Red bell pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "chunked"
        },
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 1,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "grated"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim seeds",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 400,
          "prep": "garnish"
        }
      ],
      "steps": [
        {
          "text": "Break fresh cauliflower and broccoli into small even florets so they cook quickly, slice red bell pepper into strips, and whisk 1.5 tablespoons light soy sauce, juice of 1/2 lime, and 1 tablespoon water in a small cup."
        },
        {
          "text": "Heat 1 teaspoon oil in a wide skillet over medium-high heat; add cauliflower florets and red bell pepper with 2 tablespoons water, cover for 4 to 5 minutes to steam-sear until cauliflower starts turning tender.",
          "timerMin": 5
        },
        {
          "text": "Uncover, add broccoli florets, 1 tablespoon grated fresh ginger, and 2 minced garlic cloves, and stir-fry briskly over high heat for 2 minutes until broccoli turns bright emerald-green."
        },
        {
          "text": "Pour in the soy-lime glaze and toss 2 more minutes until liquid reduces to a light savory shine coating every floret; transfer to a bowl and scatter toasted simsim seeds.",
          "timerMin": 4
        }
      ],
      "ugandaTip": "Pair with a soft-boiled egg or grilled tilapia fillet for a complete high-protein meal."
    },
    {
      "id": "lean-mince-tomato-pasta",
      "title": "Lean Beef Mince, Tomato & Carrot Spaghetti",
      "subtitle": "High-protein lean beef ragu simmered with sweet carrots, garlic, and whole-wheat pasta",
      "cuisine": "Italian",
      "category": "quick",
      "image": "./images/lean-mince-tomato-pasta.jpg",
      "prepMinutes": 6,
      "cookMinutes": 14,
      "totalMinutes": 20,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "Grating carrots into lean beef mince boosts fiber and natural sweetness with zero jar sugar.",
      "nutrition": {
        "kcal": 445,
        "protein": "32g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-mince",
          "name": "Lean beef mince",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8500,
          "prep": "fat drained after browning"
        },
        {
          "id": "spaghetti",
          "name": "Whole-wheat or durum spaghetti",
          "amount": 220,
          "unit": "g",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "dry"
        },
        {
          "id": "tomatoes",
          "name": "Ripe market tomatoes",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "grated or blended"
        },
        {
          "id": "carrots",
          "name": "Sweet carrots",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "finely grated"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        }
      ],
      "steps": [
        {
          "text": "Brown lean beef mince in a dry hot pan for 5 minutes until crumbly, draining off excess liquid if needed.",
          "timerMin": 5
        },
        {
          "text": "Add onion, garlic, grated carrots, oregano, and grated tomatoes; simmer covered 9 minutes while spaghetti boils al dente.",
          "timerMin": 9
        },
        {
          "text": "Toss drained spaghetti with the thick mince sauce and a splash of pasta water."
        }
      ],
      "ugandaTip": "Grated carrots melt into the tomato sauce and replace added sugar completely."
    },
    {
      "id": "healthy-mince-irish-shepherd-skillet",
      "title": "One-Pot Lean Mince & Irish Potato Skillet",
      "subtitle": "Savory minced beef simmered with diced Irish potatoes, carrots, and herbs",
      "cuisine": "Ugandan",
      "category": "onepot",
      "image": "./images/healthy-mince-irish-shepherd-skillet.jpg",
      "prepMinutes": 10,
      "cookMinutes": 20,
      "totalMinutes": 30,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "One-pot cooking keeps fat low while pairing iron-rich beef mince with potassium-packed Irish potatoes.",
      "nutrition": {
        "kcal": 420,
        "protein": "29g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-mince",
          "name": "Lean beef mince",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8500,
          "prep": "fresh"
        },
        {
          "id": "irish-potatoes",
          "name": "Irish potatoes",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "peeled & 2cm diced"
        },
        {
          "id": "carrots",
          "name": "Carrots & green peas/beans",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "onion",
          "name": "Onion",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Thyme & paprika",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 300,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Dice onion, mince 3 garlic cloves, peel and cut Irish potatoes into small 1.5 cm cubes (small cubes cook quickly in one pot), and slice carrots into thin rounds."
        },
        {
          "text": "Brown lean beef mince in a dry heavy pot over medium-high heat for 5 minutes, breaking up lumps with a wooden spoon until crumbly and browned; drain any excess surface fat.",
          "timerMin": 5
        },
        {
          "text": "Stir in diced onion, minced garlic, 1 teaspoon paprika, 1/2 teaspoon dried thyme, 1 teaspoon salt, black pepper, and diced ripe tomatoes; cook 3 minutes until tomatoes soften."
        },
        {
          "text": "Fold in diced Irish potatoes, carrot rounds, and 1.5 cups hot water; cover and simmer on medium-low heat for 15 minutes until potatoes are fork-tender, adding green peas/beans for the final 4 minutes.",
          "timerMin": 15
        }
      ],
      "ugandaTip": "Finish with chopped fresh coriander (dhania) or shredded sukuma wiki stirred in for the final minute."
    },
    {
      "id": "ugandan-irish-potato-herb-hash",
      "title": "15-Min Crispy Herb Irish Potatoes & Soft Eggs",
      "subtitle": "Lightly pan-crisped diced Irish potatoes with rosemary, peppers, and farm eggs",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "image": "./images/ugandan-irish-potato-herb-hash.jpg",
      "prepMinutes": 6,
      "cookMinutes": 12,
      "totalMinutes": 18,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Pan-steaming small Irish potato cubes with just 1 teaspoon oil gives crisp edges without deep frying.",
      "nutrition": {
        "kcal": 365,
        "protein": "16g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "irish-potatoes",
          "name": "Irish potatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "small 1cm cubes"
        },
        {
          "id": "eggs",
          "name": "Farm eggs",
          "amount": 3,
          "unit": "pcs",
          "aisle": "protein",
          "estUgx": 1800,
          "prep": "whole"
        },
        {
          "id": "bell-pepper",
          "name": "Bell pepper & onion",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "diced"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 2,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "minced"
        },
        {
          "id": "herbs",
          "name": "Rosemary or thyme",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 400,
          "prep": "chopped or dried"
        }
      ],
      "steps": [
        {
          "text": "Cook 1cm diced Irish potatoes in a covered pan with 1 teaspoon oil and 2 tablespoons water for 7 minutes until tender.",
          "timerMin": 7
        },
        {
          "text": "Uncover, add onion, bell pepper, garlic, and rosemary, and toss 3 minutes until crisp.",
          "timerMin": 3
        },
        {
          "text": "Make small spaces in the pan, crack in the eggs, cover 2 minutes until whites set, and serve warm."
        }
      ],
      "ugandaTip": "Cutting Irish potatoes into small 1cm cubes halves cooking time and skips deep-frying chips."
    },
    {
      "id": "mediterranean-chicken-pasta-salad",
      "title": "Mediterranean Herb Pasta, Cucumber & Chicken Salad",
      "subtitle": "Chilled pasta tossed with crisp cucumber, tomatoes, grilled chicken, and lemon",
      "cuisine": "Mediterranean",
      "category": "salads",
      "image": "./images/mediterranean-chicken-pasta-salad.jpg",
      "prepMinutes": 8,
      "cookMinutes": 9,
      "totalMinutes": 17,
      "servings": 3,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Cooled cooked pasta forms resistant starch while crisp market vegetables keep every bowl refreshing.",
      "nutrition": {
        "kcal": 390,
        "protein": "28g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "pasta-shapes",
          "name": "Penne or fusilli pasta",
          "amount": 180,
          "unit": "g",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "boiled & rinsed cool"
        },
        {
          "id": "chicken-breast",
          "name": "Grilled or leftover chicken breast",
          "amount": 250,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 6500,
          "prep": "diced"
        },
        {
          "id": "cucumber",
          "name": "Cucumber & ripe tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "red-onion",
          "name": "Red onion & fresh coriander",
          "amount": 1,
          "unit": "set",
          "aisle": "greens",
          "estUgx": 800,
          "prep": "finely chopped"
        },
        {
          "id": "lemon",
          "name": "Lemon juice, oregano & 1 tbsp olive oil",
          "amount": 1,
          "unit": "pcs",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "whisked dressing"
        }
      ],
      "steps": [
        {
          "text": "Boil penne or fusilli pasta in generously salted water for 9 minutes until al dente, drain well, and rinse briefly under cold tap water so it cools cleanly without sticking.",
          "timerMin": 9
        },
        {
          "text": "While pasta cooks, dice grilled or leftover cooked chicken breast, chunk crisp cucumber and ripe tomatoes, thinly slice soaked red onion, and chop fresh coriander or parsley."
        },
        {
          "text": "Whisk juice of 1 fresh lemon, 1 tablespoon extra-virgin olive oil, 1/2 teaspoon dried oregano, 1/2 teaspoon salt, and cracked black pepper in the bottom of a large salad bowl."
        },
        {
          "text": "Add cooled drained pasta, chicken, cucumber, tomatoes, red onion, and herbs directly into the bowl; toss thoroughly and chill 10 minutes before serving."
        }
      ],
      "ugandaTip": "Keeps cleanly in the fridge for 2 days — great ready-made lunch box."
    },
    {
      "id": "creamy-yogurt-irish-potato-salad",
      "title": "No-Mayo Plain Yogurt & Herb Irish Potato Salad",
      "subtitle": "Tender boiled Irish potatoes dressed in plain yogurt, lemon, garlic, and herbs",
      "cuisine": "Mediterranean",
      "category": "salads",
      "image": "./images/creamy-yogurt-irish-potato-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 15,
      "totalMinutes": 25,
      "servings": 3,
      "tags": [
        "Light & Lean",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Replacing heavy mayonnaise with plain yogurt cuts calories in half while adding gut-friendly protein.",
      "nutrition": {
        "kcal": 240,
        "protein": "8g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "irish-potatoes",
          "name": "Irish potatoes",
          "amount": 500,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "cubed"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "base dressing"
        },
        {
          "id": "lemon",
          "name": "Lemon juice & minced garlic",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "whisked with yogurt"
        },
        {
          "id": "spring-onion",
          "name": "Spring onions & coriander",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 600,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Peel and cut firm Irish potatoes into uniform 2 cm cubes; place in a pot of cold salted water, bring to a boil, and simmer gently for 12 minutes until fork-tender (avoid overboiling so cubes hold their shape).",
          "timerMin": 12
        },
        {
          "text": "Drain boiled potatoes thoroughly in a colander and let them steam dry and cool for 5 to 8 minutes (warm-not-hot potatoes absorb dressing best without melting the yogurt).",
          "timerMin": 5
        },
        {
          "text": "Whisk 3/4 cup plain unsweetened yogurt with juice of 1/2 lemon, 1/4 teaspoon grated garlic, 1/2 teaspoon salt, and plenty of cracked black pepper in a wide bowl."
        },
        {
          "text": "Fold the slightly warm potatoes, finely sliced spring onions, and chopped fresh coriander gently into the yogurt dressing; chill 15 minutes before serving."
        }
      ],
      "ugandaTip": "Add 2 chopped boiled eggs for an instant high-protein lunch."
    },
    {
      "id": "slow-baked-mince-irish-potato-casserole",
      "title": "Healthy Baked Mince & Mashed Irish Potato Pie",
      "subtitle": "Lean spiced beef mince & veggie base topped with olive-oil mashed Irish potatoes",
      "cuisine": "Ugandan",
      "category": "slow",
      "image": "./images/slow-baked-mince-irish-potato-casserole.jpg",
      "prepMinutes": 15,
      "cookMinutes": 35,
      "totalMinutes": 50,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "Mashing Irish potatoes with warm cooking water and 1 tbsp olive oil skips heavy butter and cream.",
      "nutrition": {
        "kcal": 415,
        "protein": "28g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-mince",
          "name": "Lean beef mince",
          "amount": 400,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9500,
          "prep": "browned dry"
        },
        {
          "id": "irish-potatoes",
          "name": "Irish potatoes",
          "amount": 600,
          "unit": "g",
          "aisle": "produce",
          "estUgx": 3000,
          "prep": "peeled & quartered"
        },
        {
          "id": "carrots",
          "name": "Carrots & green peas",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes, onion & garlic",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "chopped"
        },
        {
          "id": "thyme-olive",
          "name": "Thyme, paprika & 1 tbsp olive oil",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 900,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Boil Irish potatoes 15 minutes until soft, then mash with 1 tablespoon olive oil, garlic pinch, and splash of potato water.",
          "timerMin": 15
        },
        {
          "text": "Brown mince with onion, garlic, carrots, peas, tomatoes, and thyme for 10 minutes until thick.",
          "timerMin": 10
        },
        {
          "text": "Spread mince in a baking dish, spoon mashed Irish potatoes over top, and bake at 200°C / 400°F for 20 minutes until golden.",
          "timerMin": 20
        }
      ],
      "ugandaTip": "No oven? Put the mashed potato layer right over the mince in a wide heavy pot, cover tightly, and cook on very low heat for 10 minutes."
    },
    {
      "id": "mince-cabbage-veggie-soup",
      "title": "Slow-Simmered Mince, Cabbage & Veggie Soup",
      "subtitle": "Rich one-pot lean beef mince simmered slowly with chunky cabbage, zucchini, carrots, broccoli & cauliflower — great on its own or over pasta, rice, or Irish",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/mince-cabbage-veggie-soup.jpg",
      "prepMinutes": 10,
      "cookMinutes": 35,
      "totalMinutes": 45,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "Low-Sugar"
      ],
      "healthNote": "Slow-simmering lean mince with high-volume cabbage and veggies makes a filling, nutrient-packed pot with minimal oil.",
      "nutrition": {
        "kcal": 295,
        "protein": "26g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-mince",
          "name": "Lean beef mince",
          "amount": 400,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9500,
          "prep": "browned dry, excess fat drained"
        },
        {
          "id": "cabbage",
          "name": "Fresh green cabbage",
          "amount": 0.5,
          "unit": "medium head",
          "aisle": "greens",
          "estUgx": 1500,
          "prep": "chopped into large chunks"
        },
        {
          "id": "courgette",
          "name": "Zucchini (courgette) & carrots",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "thick chunks & rounds"
        },
        {
          "id": "broccoli",
          "name": "Broccoli & cauliflower florets (optional)",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "greens",
          "estUgx": 3000,
          "prep": "bite-sized florets"
        },
        {
          "id": "tomatoes",
          "name": "Ripe market tomatoes",
          "amount": 4,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "chopped or blended"
        },
        {
          "id": "onion-garlic",
          "name": "Onion, garlic, fresh ginger & thyme",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "finely chopped"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander (dhania)",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped for garnish"
        }
      ],
      "steps": [
        {
          "text": "Brown lean beef mince in a dry heavy pot over medium-high heat for 5 minutes until crumbly, draining off any excess surface fat.",
          "timerMin": 5
        },
        {
          "text": "Stir in onion, garlic, ginger, thyme, paprika pinch, and tomatoes; cook 5 minutes until tomatoes soften into a rich base.",
          "timerMin": 5
        },
        {
          "text": "Add carrot rounds, large cabbage chunks, salt, black pepper, and 3.5 cups water. Cover and simmer gently on low heat for 20 minutes so the flavors deepen.",
          "timerMin": 20
        },
        {
          "text": "Add zucchini chunks plus optional broccoli and cauliflower florets; simmer 8 to 10 more minutes until tender without turning mushy.",
          "timerMin": 10
        },
        {
          "text": "Finish with chopped fresh coriander. Enjoy as a hearty bowl on its own, or ladle over boiled Irish potatoes, steamed rice, or pasta."
        }
      ],
      "ugandaTip": "Make a big pot once — eat it straight as a light evening soup, then toss leftovers with pasta or spoon over boiled Irish potatoes or rice for lunch."
    },
    {
      "id": "turmeric-ginger-golden-milk",
      "title": "Warm Turmeric, Ginger & Cinnamon Golden Milk",
      "subtitle": "Soothing cow or soya milk infused with fresh ginger, turmeric, and cinnamon",
      "cuisine": "Ugandan",
      "category": "teas",
      "image": "./images/turmeric-ginger-golden-milk.jpg",
      "prepMinutes": 3,
      "cookMinutes": 5,
      "totalMinutes": 8,
      "servings": 1,
      "tags": [
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Turmeric, ginger, and warm milk calm inflammation and make a comforting zero-sugar evening drink.",
      "nutrition": {
        "kcal": 140,
        "protein": "7g",
        "fiber": "1g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "milk",
          "name": "Cow milk or unsweetened soya milk",
          "amount": 1,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "chilled"
        },
        {
          "id": "turmeric",
          "name": "Turmeric",
          "amount": 1,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "fresh or ground"
        },
        {
          "id": "ginger",
          "name": "Fresh ginger",
          "amount": 0.5,
          "unit": "thumbs",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "grated"
        },
        {
          "id": "cinnamon",
          "name": "Ground cinnamon or cardamom",
          "amount": 0.25,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Measure 1.5 cups fresh cow milk or unsweetened soya milk into a small saucepan and peel and finely grate 1 teaspoon fresh ginger root."
        },
        {
          "text": "Whisk in 1/2 teaspoon ground turmeric (or 1 teaspoon freshly grated turmeric root), grated ginger, 1/4 teaspoon ground cinnamon (or pinch cardamom), and a tiny pinch of freshly cracked black pepper (key for turmeric absorption)."
        },
        {
          "text": "Warm slowly over medium-low heat for 4 to 5 minutes, whisking gently until steaming hot, frothy, and deeply golden — never let it boil over.",
          "timerMin": 4
        },
        {
          "text": "Strain through a fine mesh sieve into a warm mug and sip slowly in the evening (no refined sugar needed; warm milk and cinnamon taste naturally sweet)."
        }
      ],
      "ugandaTip": "Black pepper helps your body absorb turmeric curcumin much better."
    },
    {
      "id": "soya-milk-chia-banana-shake",
      "title": "Creamy Soya Milk, Chia & Banana Protein Shake",
      "subtitle": "Chilled soya or cow milk blended with sweet banana, chia seeds, and cinnamon",
      "cuisine": "Ugandan",
      "category": "juices",
      "image": "./images/soya-milk-chia-banana-shake.jpg",
      "prepMinutes": 5,
      "cookMinutes": 0,
      "totalMinutes": 5,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Soya milk and chia seeds deliver plant protein and omega-3s with natural sweetness from ripe bogoya banana.",
      "nutrition": {
        "kcal": 245,
        "protein": "11g",
        "fiber": "7g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "milk",
          "name": "Soya milk (or cow milk)",
          "amount": 1,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "chilled"
        },
        {
          "id": "banana",
          "name": "Ripe yellow banana (bogoya)",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "sliced"
        },
        {
          "id": "chia-seeds",
          "name": "Chia seeds",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 700,
          "prep": "whole"
        },
        {
          "id": "cinnamon",
          "name": "Cinnamon & vanilla pinch",
          "amount": 0.25,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "optional spice"
        }
      ],
      "steps": [
        {
          "text": "Chill unsweetened soya milk (or cow milk) thoroughly and slice 1 ripe spotted bogoya banana into coins (frozen banana slices make an even thicker, frostier shake)."
        },
        {
          "text": "Combine 1.5 cups chilled milk, sliced banana, 1 tablespoon chia seeds, 1/4 teaspoon cinnamon, and a tiny drop of vanilla in your blender."
        },
        {
          "text": "Blend on high speed for 30 to 40 seconds until completely smooth, creamy, and lightly frothy."
        },
        {
          "text": "Pour into a tall glass and drink right away for a light shake, or chill 10 minutes so the chia seeds thicken it into a creamy protein smoothie."
        }
      ],
      "ugandaTip": "Add 1 teaspoon natural groundnut paste if you want an extra post-gym protein boost."
    },
    {
      "id": "milk-soaked-oats-chia-berry-jar",
      "title": "Milk-Soaked Overnight Oats, Chia & Fruit Jar",
      "subtitle": "Rolled oats and chia seeds soaked in cow or soya milk with yogurt and mango",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "image": "./images/milk-soaked-oats-chia-berry-jar.jpg",
      "prepMinutes": 5,
      "cookMinutes": 0,
      "totalMinutes": 5,
      "servings": 1,
      "tags": [
        "High-Protein",
        "Plant-Forward",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Soaking oats overnight in milk and yogurt softens fiber for gentle digestion and effortless mornings.",
      "nutrition": {
        "kcal": 335,
        "protein": "14g",
        "fiber": "9g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "rolled-oats",
          "name": "Rolled oats",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 1000,
          "prep": "dry"
        },
        {
          "id": "milk",
          "name": "Cow milk or soya milk",
          "amount": 0.75,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1200,
          "prep": "cold"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "protein",
          "estUgx": 600,
          "prep": "creamy boost"
        },
        {
          "id": "chia-seeds",
          "name": "Chia seeds",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 700,
          "prep": "whole"
        },
        {
          "id": "mango",
          "name": "Diced mango, pawpaw or banana",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "fresh topping"
        }
      ],
      "steps": [
        {
          "text": "Place 1/2 cup rolled oats, 1 tablespoon chia seeds, 1/4 teaspoon cinnamon, and a tiny pinch of salt into a clean glass jar or lidded bowl."
        },
        {
          "text": "Pour in 1/2 cup cow or soya milk plus 1/3 cup plain unsweetened yogurt, stirring thoroughly down to the bottom corners so no dry oats or chia clumps remain."
        },
        {
          "text": "Seal the jar and refrigerate overnight (or for at least 2 hours) until oats are soft, creamy, and pudding-like."
        },
        {
          "text": "Give it a quick stir in the morning (adding a splash of milk if thick) and layer diced fresh mango, pawpaw, banana, or berries on top right before eating."
        }
      ],
      "ugandaTip": "Prepare 2 or 3 jars at once — they stay fresh and creamy in the fridge for up to 3 days."
    },
    {
      "id": "creamy-yogurt-herb-tilapia-bowl",
      "title": "Spiced Tilapia & Garlicky Mint-Yogurt Bowl",
      "subtitle": "Pan-seared turmeric tilapia over cucumber-tomato salad with cooling herb yogurt",
      "cuisine": "Mediterranean",
      "category": "quick",
      "image": "./images/creamy-yogurt-herb-tilapia-bowl.jpg",
      "prepMinutes": 6,
      "cookMinutes": 9,
      "totalMinutes": 15,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Crisp spiced tilapia paired with probiotic plain yogurt sauce gives restaurant-grade flavor in 15 minutes.",
      "nutrition": {
        "kcal": 350,
        "protein": "34g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "tilapia-fillet",
          "name": "Fresh tilapia fillets",
          "amount": 320,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9000,
          "prep": "seasoned with turmeric & cumin"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "sauce base"
        },
        {
          "id": "cucumber",
          "name": "Cucumber & tomatoes",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "mint",
          "name": "Fresh mint",
          "amount": 0.25,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 300,
          "prep": "chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic",
          "amount": 1,
          "unit": "cloves",
          "aisle": "produce",
          "estUgx": 200,
          "prep": "minced"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "juiced"
        }
      ],
      "steps": [
        {
          "text": "Pat fresh tilapia fillets completely dry; rub both sides with 1/2 teaspoon turmeric, 1/2 teaspoon ground cumin, 1/2 teaspoon salt, black pepper, and a squeeze of lemon juice."
        },
        {
          "text": "Whisk 1/2 cup plain unsweetened yogurt with 1/4 teaspoon minced garlic, 2 tablespoons chopped fresh mint, squeeze of lemon, and pinch of salt; chop crisp cucumber and ripe tomatoes into a fresh side salad."
        },
        {
          "text": "Heat 1 teaspoon oil in a non-stick skillet over medium-high heat; sear seasoned tilapia fillets for 4 minutes undisturbed until golden underneath, then flip gently and cook 3 to 4 minutes more until opaque and flaky.",
          "timerMin": 8
        },
        {
          "text": "Arrange cucumber-tomato salad in a wide bowl, nestle warm spiced tilapia on top, and spoon generous swirls of chilled garlicky mint-yogurt over the fish with a fresh lemon wedge."
        }
      ],
      "ugandaTip": "Swap tilapia for pan-seared chicken strips anytime using the exact same yogurt-mint sauce."
    },
    {
      "id": "ugandan-tropical-fruit-mint-salad",
      "title": "Tropical Mango, Pineapple, Pawpaw & Mint Fruit Salad",
      "subtitle": "Sun-ripened Ugandan market fruits lifted with fresh lime juice, mint leaves, and chia seeds",
      "cuisine": "Ugandan",
      "category": "salads",
      "mealSlots": [
        "breakfast",
        "juice"
      ],
      "image": "./images/ugandan-tropical-fruit-mint-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 0,
      "totalMinutes": 10,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Whole fresh fruit delivers vitamin C, digestive enzymes, and fiber without any added syrup.",
      "nutrition": {
        "kcal": 155,
        "protein": "2g",
        "fiber": "5g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "mango",
          "name": "Ripe sweet mango",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "cubed"
        },
        {
          "id": "pineapple",
          "name": "Sweet pineapple",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "bite-sized chunks"
        },
        {
          "id": "pawpaw",
          "name": "Ripe pawpaw & watermelon",
          "amount": 2,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "cubed"
        },
        {
          "id": "passion-fruit",
          "name": "Fresh passion fruits",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "pulp drizzled over top"
        },
        {
          "id": "mint",
          "name": "Fresh mint, lime & 1 tsp chia seeds",
          "amount": 1,
          "unit": "set",
          "aisle": "greens",
          "estUgx": 800,
          "prep": "torn leaves & juiced"
        }
      ],
      "steps": [
        {
          "text": "Chill ripe sweet mango, pineapple, pawpaw, and watermelon before cutting so the fruit salad serves crisp and refreshing."
        },
        {
          "text": "Cube all four fruits into uniform bite-sized pieces and place gently into a wide chilled serving bowl."
        },
        {
          "text": "Halve 2 ripe passion fruits and scoop the tart golden pulp directly over the cut fruit alongside freshly squeezed juice of 1 lime."
        },
        {
          "text": "Scatter torn fresh mint leaves and 1 teaspoon chia seeds over top, fold gently twice so soft pawpaw and mango stay neat, and serve chilled."
        }
      ],
      "ugandaTip": "Spoon over plain unsweetened yogurt for an instant high-protein breakfast or afternoon snack."
    },
    {
      "id": "watermelon-cucumber-feta-mint-salad",
      "title": "Chilled Watermelon, Cucumber & Mint Salad",
      "subtitle": "Ultra-hydrating sweet watermelon paired with crisp cucumber, lime, mint, and feta or avocado",
      "cuisine": "Mediterranean",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "juice"
      ],
      "image": "./images/watermelon-cucumber-feta-mint-salad.jpg",
      "prepMinutes": 8,
      "cookMinutes": 0,
      "totalMinutes": 8,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Over 90% natural hydrating water plus electrolytes and antioxidants — refreshing on warm afternoons.",
      "nutrition": {
        "kcal": 175,
        "protein": "5g",
        "fiber": "3g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "watermelon",
          "name": "Chilled sweet watermelon",
          "amount": 3,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "cubed"
        },
        {
          "id": "cucumber",
          "name": "Crisp cucumber",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "half-moons"
        },
        {
          "id": "feta-or-avocado",
          "name": "Crumbled feta (or diced avocado)",
          "amount": 60,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 2500,
          "prep": "scattered on top"
        },
        {
          "id": "mint",
          "name": "Fresh mint leaves & lime",
          "amount": 1,
          "unit": "set",
          "aisle": "greens",
          "estUgx": 700,
          "prep": "torn & juiced"
        }
      ],
      "steps": [
        {
          "text": "Chill sweet red watermelon and crisp cucumber well; cut watermelon into neat bite-sized cubes and slice cucumber into crisp half-moons (keeping the green peel on for color and crunch)."
        },
        {
          "text": "Arrange chilled watermelon cubes and cucumber half-moons evenly across a wide shallow platter or salad bowl."
        },
        {
          "text": "Squeeze fresh lime juice over the platter and season lightly with a tiny pinch of sea salt and freshly cracked black pepper (salt unlocks deep watermelon sweetness)."
        },
        {
          "text": "Finish with torn fresh garden mint leaves and crumbled feta cheese (or diced ripe avocado) right before serving so it stays crisp and juicy."
        }
      ],
      "ugandaTip": "Make right before serving so the watermelon stays crisp and juicy."
    },
    {
      "id": "seared-beef-avocado-kachumbari-salad",
      "title": "Seared Garlic-Pepper Beef & Avocado Greens Salad",
      "subtitle": "Tender pan-seared lean beef strips over crisp lettuce, tomatoes, cucumber, and lime dressing",
      "cuisine": "Ugandan",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/seared-beef-avocado-kachumbari-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 8,
      "totalMinutes": 18,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "Low-Sugar"
      ],
      "healthNote": "Lean seared beef delivers iron and B12 while raw greens and lime juice maximize iron absorption.",
      "nutrition": {
        "kcal": 410,
        "protein": "34g",
        "fiber": "7g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-meat",
          "name": "Lean beef steak (fillet or topside)",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8000,
          "prep": "sliced thin across grain"
        },
        {
          "id": "lettuce-cabbage",
          "name": "Crisp lettuce or baby spinach",
          "amount": 200,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1500,
          "prep": "washed & torn"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "sliced"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes, cucumber & red onion",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "diced"
        },
        {
          "id": "garlic-lime",
          "name": "Garlic, black pepper, lime & 1 tsp oil",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "marinade & dressing"
        }
      ],
      "steps": [
        {
          "text": "Toss thin beef strips with minced garlic, black pepper, salt, and 1 teaspoon oil. Sear in a smoking-hot skillet for 3 to 4 minutes until browned yet tender.",
          "timerMin": 4
        },
        {
          "text": "Toss greens, tomatoes, cucumber, and soaked red onion with lime juice and 1 teaspoon olive oil."
        },
        {
          "text": "Top with warm seared beef strips and fanned avocado slices."
        }
      ],
      "ugandaTip": "Always slice steak thinly across the grain and sear hot and fast so lean local beef stays tender."
    },
    {
      "id": "asian-ginger-beef-cabbage-salad",
      "title": "Asian Ginger-Lime Beef & Crunchy Cabbage Salad",
      "subtitle": "Savory seared beef strips over shredded cabbage, carrots, peppers, and toasted simsim",
      "cuisine": "Asian",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/asian-ginger-beef-cabbage-salad.jpg",
      "prepMinutes": 12,
      "cookMinutes": 6,
      "totalMinutes": 18,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "Low-Sugar"
      ],
      "healthNote": "High-protein beef paired with crunchy raw cabbage and ginger-lime soy dressing makes a low-carb powerhouse.",
      "nutrition": {
        "kcal": 390,
        "protein": "33g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "beef-meat",
          "name": "Lean beef steak",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 8000,
          "prep": "thin strips"
        },
        {
          "id": "cabbage",
          "name": "Green & purple cabbage",
          "amount": 250,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1500,
          "prep": "finely shredded"
        },
        {
          "id": "carrots",
          "name": "Carrots & red bell pepper",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "thin matchsticks"
        },
        {
          "id": "ginger-soy",
          "name": "Grated ginger, light soy sauce & lime",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 900,
          "prep": "whisked dressing"
        },
        {
          "id": "simsim",
          "name": "Toasted simsim seeds & coriander",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 800,
          "prep": "garnish"
        }
      ],
      "steps": [
        {
          "text": "Sear beef strips in a hot lightly oiled skillet with half the ginger and soy sauce for 4 minutes until browned.",
          "timerMin": 4
        },
        {
          "text": "Toss shredded cabbage, carrots, bell pepper, and coriander with lime juice and remaining ginger-soy dressing."
        },
        {
          "text": "Pile warm beef over the crunchy slaw and scatter toasted simsim seeds."
        }
      ],
      "ugandaTip": "Add a pinch of fresh chili or crushed roasted groundnuts for extra Thai-style crunch."
    },
    {
      "id": "creamy-yogurt-chicken-avocado-salad",
      "title": "No-Mayo Plain Yogurt, Chicken & Avocado Salad",
      "subtitle": "Shredded herb chicken folded with plain yogurt, lemon, crisp cucumber, and avocado",
      "cuisine": "Mediterranean",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/creamy-yogurt-chicken-avocado-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 0,
      "totalMinutes": 10,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Plain unsweetened yogurt gives all the creaminess of chicken salad with double the protein and zero mayo oil.",
      "nutrition": {
        "kcal": 365,
        "protein": "36g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Cooked shredded or diced chicken breast",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "cooled"
        },
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.5,
          "unit": "cups",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "creamy base"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "cubed"
        },
        {
          "id": "cucumber",
          "name": "Cucumber, celery/onion & coriander",
          "amount": 1,
          "unit": "cups",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "finely diced"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon, garlic pinch & black pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "seasoning"
        }
      ],
      "steps": [
        {
          "text": "Dice cooked chicken breast, crisp cucumber, red onion (rinsed briefly in cold water), and celery into neat bite-sized pieces, and finely chop fresh coriander."
        },
        {
          "text": "In a large mixing bowl, whisk 1/2 cup thick plain unsweetened yogurt with juice of 1/2 fresh lemon, a tiny pinch of grated garlic, 1/2 teaspoon salt, and cracked black pepper until smooth."
        },
        {
          "text": "Add the diced chicken, cucumber, red onion, and coriander to the bowl and toss thoroughly so every piece is lightly coated in the creamy yogurt dressing."
        },
        {
          "text": "Cube half a ripe avocado last and fold it in gently with 2 light turns so it stays neat and creamy; serve chilled on crisp lettuce or whole-wheat toast."
        }
      ],
      "ugandaTip": "Scoop onto crisp lettuce leaves, eat with whole-wheat toast, or pack straight into a lunch box."
    },
    {
      "id": "grilled-chicken-mango-greens-salad",
      "title": "Grilled Herb Chicken, Sweet Mango & Spinach Salad",
      "subtitle": "Warm spiced chicken breast over leafy greens with juicy mango, avocado, and lime",
      "cuisine": "Ugandan",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/grilled-chicken-mango-greens-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 10,
      "totalMinutes": 20,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Sweet Ugandan mango and tangy lime replace sugary bottled dressings over lean grilled chicken.",
      "nutrition": {
        "kcal": 385,
        "protein": "34g",
        "fiber": "7g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "chicken-breast",
          "name": "Skinless chicken breast",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "seasoned with paprika & garlic"
        },
        {
          "id": "mango",
          "name": "Firm ripe mango",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "diced"
        },
        {
          "id": "lettuce-cabbage",
          "name": "Baby spinach or crisp lettuce",
          "amount": 200,
          "unit": "g",
          "aisle": "greens",
          "estUgx": 1500,
          "prep": "washed"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado & red onion",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1800,
          "prep": "sliced"
        },
        {
          "id": "lime",
          "name": "Fresh lime & 1 tsp olive oil",
          "amount": 1.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "whisked dressing"
        }
      ],
      "steps": [
        {
          "text": "Season skinless chicken breast with 1/2 teaspoon salt, paprika, black pepper, and a squeeze of lime. Sear or grill in a hot lightly oiled pan over medium-high heat for 5 minutes per side until golden and cooked through.",
          "timerMin": 10
        },
        {
          "text": "Transfer cooked chicken to a cutting board and let rest 3 full minutes before slicing on the diagonal so all juices stay locked inside."
        },
        {
          "text": "Meanwhile, toss rinsed baby spinach or crisp lettuce, firm ripe mango cubes, soaked red onion slices, and diced avocado in a wide bowl with juice of 1 fresh lime, 1 teaspoon olive oil, and pinch of salt."
        },
        {
          "text": "Fan the warm sliced herb chicken over the bright mango greens, scatter extra fresh coriander, and serve immediately."
        }
      ],
      "ugandaTip": "Swap mango for fresh pineapple chunks whenever mango is out of season."
    },
    {
      "id": "roasted-beetroot-carrot-citrus-salad",
      "title": "Roasted Beetroot, Carrot & Citrus Herb Salad",
      "subtitle": "Sweet earthy beetroot and crisp grated carrots tossed with orange-lime juice and toasted g-nuts",
      "cuisine": "Mediterranean",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/roasted-beetroot-carrot-citrus-salad.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Beetroot nitrates and carrot beta-carotene support healthy blood flow, skin, and stamina.",
      "nutrition": {
        "kcal": 195,
        "protein": "5g",
        "fiber": "7g",
        "sugar": "Natural veg only"
      },
      "ingredients": [
        {
          "id": "beetroot",
          "name": "Fresh red beetroot",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 2500,
          "prep": "peeled & cubed"
        },
        {
          "id": "carrots",
          "name": "Sweet carrots",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "coarsely grated or ribbons"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander or mint",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "chopped"
        },
        {
          "id": "simsim",
          "name": "Crushed roasted g-nuts or simsim",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 800,
          "prep": "for crunch"
        },
        {
          "id": "lemon",
          "name": "Lemon/orange juice, cumin & 1 tsp oil",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "bright dressing"
        }
      ],
      "steps": [
        {
          "text": "Peel fresh red beetroot and cut into 2 cm wedges. Boil in lightly salted water (or toss with 1/2 teaspoon oil and roast at 200°C / 400°F) for 20 to 25 minutes until fork-tender, then cool slightly.",
          "timerMin": 22
        },
        {
          "text": "While beetroot cooks, peel and coarsely grate sweet carrots, chop fresh coriander or mint leaves, and crush roasted groundnuts (or toast simsim seeds)."
        },
        {
          "text": "Whisk fresh orange or lemon juice with 1 teaspoon olive oil, 1/4 teaspoon ground cumin, 1/2 teaspoon salt, and black pepper in a mixing bowl."
        },
        {
          "text": "Toss warm or chilled beetroot wedges, grated carrots, and fresh herbs with the citrus-cumin dressing, and scatter crushed roasted groundnuts over top right before serving."
        }
      ],
      "ugandaTip": "Boil extra beetroots at once — keep them in the fridge for 4 days to toss into any salad or juice."
    },
    {
      "id": "crunchy-cucumber-tomato-avocado-salad",
      "title": "Crisp Garden Cucumber, Tomato & Pepper Salad",
      "subtitle": "Bright everyday Mediterranean-style chopped veggie salad with olive oil, oregano, and lemon",
      "cuisine": "Mediterranean",
      "category": "salads",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/crunchy-cucumber-tomato-avocado-salad.jpg",
      "prepMinutes": 8,
      "cookMinutes": 0,
      "totalMinutes": 8,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Low-calorie, high-hydration raw vegetable salad that pairs with any Ugandan or international main dish.",
      "nutrition": {
        "kcal": 165,
        "protein": "3g",
        "fiber": "5g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "cucumber",
          "name": "Crisp cucumber",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "chunked"
        },
        {
          "id": "tomatoes",
          "name": "Ripe firm tomatoes",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "chunked"
        },
        {
          "id": "bell-pepper",
          "name": "Sweet bell pepper",
          "amount": 1,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "diced"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado & red onion",
          "amount": 0.5,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "cubed & sliced"
        },
        {
          "id": "olive-oil",
          "name": "Lemon juice, 1 tbsp olive oil & oregano",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 900,
          "prep": "whisked"
        }
      ],
      "steps": [
        {
          "text": "Soak thinly sliced red onion in cold salted water for 5 minutes, then drain well. Chunk crisp cucumber, firm ripe tomatoes, and sweet bell pepper into uniform bite-sized pieces."
        },
        {
          "text": "In a small cup, whisk juice of 1 fresh lemon, 1 tablespoon olive oil, 1/2 teaspoon dried oregano, 1/2 teaspoon salt, and cracked black pepper until emulsified."
        },
        {
          "text": "Combine cucumber, tomatoes, bell pepper, drained red onion, and chopped fresh coriander or parsley in a large bowl, tossing cleanly with the lemon-oregano dressing."
        },
        {
          "text": "Cube ripe avocado last and fold gently over top so it stays bright and intact, serving immediately while crisp."
        }
      ],
      "ugandaTip": "Keep this 5-minute veggie salad beside pilau, baked Irish wedges, or grilled fish to hit half-a-plate of vegetables effortlessly."
    },
    {
      "id": "lemon-garlic-olive-vinaigrette",
      "title": "Classic Lemon, Garlic & Herb Vinaigrette",
      "subtitle": "Best with: Kachumbari, Cucumber-Tomato, Tilapia, Beef, Chicken & Rice salads",
      "cuisine": "Mediterranean",
      "category": "dressings",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/lemon-garlic-olive-vinaigrette.jpg",
      "prepMinutes": 3,
      "cookMinutes": 0,
      "totalMinutes": 3,
      "servings": 4,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Extra-virgin olive oil and fresh citrus help your body absorb fat-soluble vitamins A, D, E, and K from raw greens.",
      "nutrition": {
        "kcal": 65,
        "protein": "0g",
        "fiber": "0g",
        "sugar": "Zero added sugar"
      },
      "ingredients": [
        {
          "id": "olive-oil",
          "name": "Extra-virgin olive oil",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 1500,
          "prep": "measured"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon or lime juice",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "freshly squeezed"
        },
        {
          "id": "garlic",
          "name": "Fresh garlic clove",
          "amount": 1,
          "unit": "small",
          "aisle": "produce",
          "estUgx": 200,
          "prep": "finely grated"
        },
        {
          "id": "oregano",
          "name": "Dried oregano or chopped coriander",
          "amount": 0.5,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 200,
          "prep": "plus salt & black pepper"
        }
      ],
      "steps": [
        {
          "text": "Squeeze 3 tablespoons fresh lemon or lime juice into a small clean glass jar and finely grate 1 small clove of fresh garlic directly into the citrus juice (acid mellows raw garlic bite)."
        },
        {
          "text": "Add 3 tablespoons extra-virgin olive oil, 1/2 teaspoon dried oregano (or 1 tablespoon finely chopped coriander), 1/4 teaspoon sea salt, and cracked black pepper."
        },
        {
          "text": "Screw the lid on tightly and shake vigorously for 15 seconds until the oil and citrus emulsify into a thick, glossy vinaigrette."
        },
        {
          "text": "Taste with a crisp cucumber slice to adjust salt or tang; drizzle 1 tablespoon per salad bowl and store leftovers chilled up to 4 days (bring to room temp and shake before reusing)."
        }
      ],
      "ugandaTip": "Make a double batch on Sunday — keeps fresh in the fridge for 5 days (shake well before pouring)."
    },
    {
      "id": "creamy-yogurt-mint-garlic-dressing",
      "title": "Creamy Plain Yogurt, Mint & Garlic Dressing",
      "subtitle": "Best with: Chicken salads, Potato salads, Baked Irish/Cassava wedges & Grilled meats",
      "cuisine": "Mediterranean",
      "category": "dressings",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/creamy-yogurt-mint-garlic-dressing.jpg",
      "prepMinutes": 4,
      "cookMinutes": 0,
      "totalMinutes": 4,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Replaces heavy mayonnaise completely using probiotic plain yogurt with a fraction of the calories.",
      "nutrition": {
        "kcal": 38,
        "protein": "3g",
        "fiber": "0g",
        "sugar": "Zero added sugar"
      },
      "ingredients": [
        {
          "id": "yogurt",
          "name": "Plain unsweetened yogurt",
          "amount": 0.5,
          "unit": "cup",
          "aisle": "protein",
          "estUgx": 1500,
          "prep": "chilled"
        },
        {
          "id": "lemon",
          "name": "Fresh lemon juice",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "squeezed"
        },
        {
          "id": "mint",
          "name": "Fresh mint or coriander leaves",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "greens",
          "estUgx": 400,
          "prep": "finely chopped"
        },
        {
          "id": "garlic",
          "name": "Garlic clove & black pepper",
          "amount": 0.5,
          "unit": "clove",
          "aisle": "produce",
          "estUgx": 200,
          "prep": "grated + 1 tbsp water to thin"
        }
      ],
      "steps": [
        {
          "text": "Finely chop a generous tablespoon of fresh mint or coriander leaves and grate 1/2 small garlic clove into a fine paste so there are no sharp raw chunks."
        },
        {
          "text": "Place 1/2 cup plain unsweetened yogurt in a bowl and whisk smoothly with 1.5 tablespoons fresh lemon juice, the grated garlic, chopped herbs, 1/4 teaspoon salt, and cracked black pepper."
        },
        {
          "text": "Keep thick as a cooling dip for baked cassava/Irish wedges and skewers, OR whisk in 1 to 2 tablespoons cold water until it reaches a light pourable salad-drizzle consistency."
        },
        {
          "text": "Rest 5 minutes in the fridge so the mint and garlic infuse through the yogurt; stores cleanly in a covered jar for up to 3 days."
        }
      ],
      "ugandaTip": "Stir in 2 tablespoons of finely grated cucumber to turn this into an authentic cooling Greek tzatziki."
    },
    {
      "id": "asian-ginger-lime-sesame-dressing",
      "title": "Asian Ginger, Lime & Light Soy Dressing",
      "subtitle": "Best with: Cabbage slaws, Asian Beef & Chicken salads & Rice bowls",
      "cuisine": "Asian",
      "category": "dressings",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/asian-ginger-lime-sesame-dressing.jpg",
      "prepMinutes": 4,
      "cookMinutes": 0,
      "totalMinutes": 4,
      "servings": 4,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Fresh ginger and lime create bold zesty flavor with almost no oil and zero refined sugar.",
      "nutrition": {
        "kcal": 45,
        "protein": "1g",
        "fiber": "0g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "soy-sauce",
          "name": "Light soy sauce",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 700,
          "prep": "measured"
        },
        {
          "id": "lime",
          "name": "Fresh lime juice",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "squeezed"
        },
        {
          "id": "ginger-garlic",
          "name": "Fresh ginger & garlic",
          "amount": 1.5,
          "unit": "tsp",
          "aisle": "produce",
          "estUgx": 400,
          "prep": "finely grated"
        },
        {
          "id": "olive-oil",
          "name": "Sesame or sunflower oil & toasted simsim",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "plus 1/2 tsp raw honey optional"
        }
      ],
      "steps": [
        {
          "text": "Peel and finely grate 1 teaspoon fresh ginger root and 1/2 clove garlic into a small jar or mixing bowl."
        },
        {
          "text": "Add 2 tablespoons light soy sauce, 2 tablespoons freshly squeezed lime juice, 1 tablespoon toasted sesame or sunflower oil, and a small pinch of chili flakes."
        },
        {
          "text": "Whisk briskly (or shake tightly in a jar) for 15 seconds until blended and glossy, tasting to balance lime tang with savory soy."
        },
        {
          "text": "Toss over crunchy shredded cabbage, carrots, or warm seared chicken/beef salads and finish with toasted simsim seeds."
        }
      ],
      "ugandaTip": "If you do not have sesame oil, lightly toasting 1 teaspoon of Ugandan simsim seeds gives the exact same nutty aroma."
    },
    {
      "id": "avocado-coriander-lime-dressing",
      "title": "Creamy Blended Avocado, Coriander & Lime Dressing",
      "subtitle": "Best with: Black Bean & Nambale Bean salads, Sweet Potato bowls & Grilled Chicken",
      "cuisine": "Ugandan",
      "category": "dressings",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/avocado-coriander-lime-dressing.jpg",
      "prepMinutes": 5,
      "cookMinutes": 0,
      "totalMinutes": 5,
      "servings": 4,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Ripe Ugandan avocado blends into a silky, dairy-free green dressing rich in heart-healthy fats.",
      "nutrition": {
        "kcal": 72,
        "protein": "1g",
        "fiber": "3g",
        "sugar": "Zero added sugar"
      },
      "ingredients": [
        {
          "id": "avocado",
          "name": "Ripe soft avocado",
          "amount": 0.5,
          "unit": "large",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "scooped"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander (dhania)",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 500,
          "prep": "rinsed"
        },
        {
          "id": "lime",
          "name": "Fresh lime juice",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 600,
          "prep": "keeps dressing bright green"
        },
        {
          "id": "garlic",
          "name": "Small garlic clove & cold water",
          "amount": 4,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 200,
          "prep": "plus pinch salt & cumin"
        }
      ],
      "steps": [
        {
          "text": "Scoop 1/2 ripe soft avocado into a blender with a small handful of rinsed fresh coriander (leaves and tender stems), 1/2 small garlic clove, and freshly squeezed juice of 1 lime."
        },
        {
          "text": "Add 1/4 teaspoon ground cumin, 1/4 teaspoon sea salt, cracked black pepper, and 4 tablespoons cold water."
        },
        {
          "text": "Blend on high speed for 30 seconds, scraping down the sides once, until velvety, pale green, and completely lump-free."
        },
        {
          "text": "Thin with 1 more tablespoon cold water if needed until pourable; drizzle over bean salads, grilled tilapia, or grain bowls and store tightly covered up to 24 hours."
        }
      ],
      "ugandaTip": "The generous lime juice keeps this green dressing fresh in an airtight jar for up to 2 days without browning."
    },
    {
      "id": "passion-honey-mustard-vinaigrette",
      "title": "Tangy Ugandan Passion Fruit & Olive Oil Dressing",
      "subtitle": "Best with: Grilled Chicken-Mango salad, Beetroot-Carrot salad & Leafy Green bowls",
      "cuisine": "Ugandan",
      "category": "dressings",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/passion-honey-mustard-vinaigrette.jpg",
      "prepMinutes": 4,
      "cookMinutes": 0,
      "totalMinutes": 4,
      "servings": 4,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Fresh passion fruit brings natural sweet-tart brightness so you never need sugary bottled dressings.",
      "nutrition": {
        "kcal": 58,
        "protein": "0g",
        "fiber": "1g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "passion-fruit",
          "name": "Fresh ripe passion fruits",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "pulp scooped"
        },
        {
          "id": "olive-oil",
          "name": "Olive or cold-pressed sunflower oil",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "measured"
        },
        {
          "id": "lemon",
          "name": "Squeeze of lemon & black pepper",
          "amount": 1,
          "unit": "tsp",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "plus pinch salt"
        }
      ],
      "steps": [
        {
          "text": "Halve 2 ripe sweet passion fruits and scoop the fragrant pulp into a small clean jar (keep the crunchy black seeds in for texture, or press through a fine sieve for a smooth golden dressing)."
        },
        {
          "text": "Add 2 tablespoons olive or cold-pressed sunflower oil, a squeeze of fresh lemon juice, 1/2 teaspoon mustard (optional), 1/4 teaspoon sea salt, and cracked black pepper."
        },
        {
          "text": "Seal the jar tightly and shake vigorously for 15 seconds until thick, tangy, and well emulsified."
        },
        {
          "text": "Drizzle 1 to 2 tablespoons over fresh leafy green salads, mango-chicken bowls, or roasted root vegetables right before serving."
        }
      ],
      "ugandaTip": "Tastes restaurant-quality over spinach, sliced avocado, grilled chicken, and roasted beetroot."
    },
    {
      "id": "simsim-groundnut-lime-drizzle",
      "title": "Toasted Simsim / G-Nut & Lime Dressing",
      "subtitle": "Best with: Sweet Potato & Dodo bowls, Roasted Veggie salads & Crunchy Slaws",
      "cuisine": "Ugandan",
      "category": "dressings",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/simsim-groundnut-lime-drizzle.jpg",
      "prepMinutes": 4,
      "cookMinutes": 0,
      "totalMinutes": 4,
      "servings": 4,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Ugandan simsim or natural groundnut paste delivers calcium, plant protein, and creamy richness with zero dairy.",
      "nutrition": {
        "kcal": 78,
        "protein": "3g",
        "fiber": "1g",
        "sugar": "Zero added sugar"
      },
      "ingredients": [
        {
          "id": "gnut-paste",
          "name": "Smooth natural simsim or g-nut paste",
          "amount": 2,
          "unit": "tbsp",
          "aisle": "grains",
          "estUgx": 1000,
          "prep": "100% pure paste"
        },
        {
          "id": "lime",
          "name": "Fresh lime juice",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 500,
          "prep": "squeezed"
        },
        {
          "id": "ginger-garlic",
          "name": "Grated ginger & tiny garlic pinch",
          "amount": 0.5,
          "unit": "tsp",
          "aisle": "produce",
          "estUgx": 300,
          "prep": "fresh"
        },
        {
          "id": "water",
          "name": "Warm water & pinch of chili/salt",
          "amount": 3,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 0,
          "prep": "whisked gradually"
        }
      ],
      "steps": [
        {
          "text": "Spoon 2 tablespoons smooth natural toasted simsim paste (tahini) or smooth unsweetened groundnut paste into a small mixing bowl."
        },
        {
          "text": "Add freshly squeezed juice of 1 lime, 1/2 teaspoon finely grated fresh ginger, a tiny pinch of grated garlic, 1/4 teaspoon salt, and a pinch of chili flakes; stir into a thick paste."
        },
        {
          "text": "Whisk in warm water 1 tablespoon at a time (about 3 to 4 tablespoons total) — the paste will thicken at first, then suddenly turn silky, pale, and pourable."
        },
        {
          "text": "Taste and adjust lime or salt, then drizzle over roasted sweet potatoes, warm bean bowls, or crunchy cabbage slaws."
        }
      ],
      "ugandaTip": "Adding warm (not cold) water is the trick that turns thick groundnut or simsim paste silky smooth in seconds."
    },
    {
      "id": "light-whole-wheat-chapati-beans",
      "title": "Light Whole-Wheat Chapati & Spiced Nambale Beans",
      "subtitle": "Soft minimal-oil chapati paired with rich tomato-garlic red beans and fresh kachumbari",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "breakfast",
        "lunch",
        "dinner"
      ],
      "image": "./images/light-whole-wheat-chapati-beans.jpg",
      "prepMinutes": 15,
      "cookMinutes": 20,
      "totalMinutes": 35,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Using half whole-wheat (atta) flour and lightly brushing the pan cuts chapati oil in half while beans add fiber.",
      "nutrition": {
        "kcal": 435,
        "protein": "16g",
        "fiber": "11g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chapati",
          "name": "Whole-wheat / atta & wheat flour (or 3 light chapatis)",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "kneaded with warm water & pinch salt"
        },
        {
          "id": "cooked-beans",
          "name": "Pre-boiled Nambale or red beans",
          "amount": 2,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2500,
          "prep": "with bean broth"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes, onion & garlic",
          "amount": 3,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1800,
          "prep": "diced"
        },
        {
          "id": "olive-oil",
          "name": "Cooking oil (brushed lightly)",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "total for pan & beans"
        },
        {
          "id": "coriander",
          "name": "Fresh coriander & lime (for side kachumbari)",
          "amount": 0.5,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 600,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Knead flour with warm water and a pinch of salt into a soft dough; rest 10 minutes, roll thin, and cook on a hot dry skillet brushing each side lightly with 1/2 teaspoon oil.",
          "timerMin": 10
        },
        {
          "text": "Simmer onion, garlic, tomatoes, and pre-boiled beans for 12 minutes until thick and savory.",
          "timerMin": 12
        },
        {
          "text": "Serve 1 light chapati per person alongside generous spiced beans, greens, and fresh kachumbari."
        }
      ],
      "ugandaTip": "Stick to 1 chapati and let the beans, greens, and avocado fill the rest of your plate for steady energy."
    },
    {
      "id": "chapati-lean-mince-rolex-wrap",
      "title": "Soft Chapati with Spiced Lean Beef Mince & Greens",
      "subtitle": "Warm chapati paired with savory garlic-ginger beef mince, tomatoes, and crisp avocado",
      "cuisine": "Ugandan",
      "category": "quick",
      "mealSlots": [
        "breakfast",
        "lunch",
        "dinner"
      ],
      "image": "./images/chapati-lean-mince-rolex-wrap.jpg",
      "prepMinutes": 6,
      "cookMinutes": 12,
      "totalMinutes": 18,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "Lean beef mince and raw veggies turn everyday chapati into a balanced high-protein wrap or plate.",
      "nutrition": {
        "kcal": 455,
        "protein": "31g",
        "fiber": "6g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chapati",
          "name": "Light whole-wheat or plain chapatis",
          "amount": 2,
          "unit": "pcs",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "warmed"
        },
        {
          "id": "beef-mince",
          "name": "Lean beef mince",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "browned dry"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes, onion & bell pepper",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1500,
          "prep": "finely diced"
        },
        {
          "id": "garlic-ginger",
          "name": "Garlic, fresh ginger & cumin pinch",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "minced"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado & shredded cabbage",
          "amount": 0.5,
          "unit": "pc",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "fresh crunch"
        }
      ],
      "steps": [
        {
          "text": "Brown lean beef mince in a dry hot pan for 5 minutes with salt, garlic, ginger, and cumin, draining off any excess fat.",
          "timerMin": 5
        },
        {
          "text": "Add onion, bell pepper, and tomatoes; simmer 6 minutes until rich and saucy.",
          "timerMin": 6
        },
        {
          "text": "Serve beside warm chapati (or roll inside like a healthy wrap) with shredded cabbage, coriander, and sliced avocado."
        }
      ],
      "ugandaTip": "Adding a spoonful of plain yogurt with lemon on the mince wrap tastes incredible and keeps it light."
    },
    {
      "id": "baked-crispy-veggie-beef-samosas",
      "title": "Baked Crispy Lean Beef & Pea Samosas",
      "subtitle": "Golden oven-baked or air-fried Ugandan samosas filled with spiced lean mince and peas — zero deep-frying",
      "cuisine": "Ugandan",
      "category": "breakfast",
      "mealSlots": [
        "breakfast",
        "juice"
      ],
      "image": "./images/baked-crispy-veggie-beef-samosas.jpg",
      "prepMinutes": 18,
      "cookMinutes": 20,
      "totalMinutes": 38,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Low-Sugar"
      ],
      "healthNote": "Brushing samosa pockets lightly with oil and baking cuts fat by over 70% compared to deep-fried street samosas.",
      "nutrition": {
        "kcal": 285,
        "protein": "19g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "samosa-sheets",
          "name": "Samosa wrapper sheets (or thin dough)",
          "amount": 12,
          "unit": "sheets",
          "aisle": "grains",
          "estUgx": 4000,
          "prep": "ready to fold"
        },
        {
          "id": "beef-mince",
          "name": "Lean beef mince",
          "amount": 300,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 7500,
          "prep": "browned dry"
        },
        {
          "id": "carrots",
          "name": "Green peas & finely diced carrots",
          "amount": 1,
          "unit": "cup",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "cooked tender"
        },
        {
          "id": "onion-garlic",
          "name": "Onion, garlic, ginger, cumin & coriander",
          "amount": 1,
          "unit": "set",
          "aisle": "pantry",
          "estUgx": 1000,
          "prep": "finely chopped"
        },
        {
          "id": "olive-oil",
          "name": "Oil for light brushing",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Brown lean beef mince dry for 5 minutes with onion, garlic, ginger, cumin, paprika, peas, and carrots until dry and fragrant; cool slightly and fold in fresh coriander.",
          "timerMin": 7
        },
        {
          "text": "Spoon filling into samosa wrappers, fold into tight triangles, seal edges with a flour-water paste, and brush lightly with oil."
        },
        {
          "text": "Bake at 200°C / 400°F (or air-fry at 190°C / 375°F) for 16 to 20 minutes, flipping halfway, until golden and crisp.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Freeze unbaked folded samosas in a box so you can pop 2 into the oven or air-fryer for a hot 15-minute breakfast."
    },
    {
      "id": "pan-seared-plantain-black-bean-bowl",
      "title": "Caramelized Plantain, Spiced Black Beans & Kachumbari",
      "subtitle": "Golden pan-seared ripe plantain paired with cumin-garlic black beans and crisp tomato salad",
      "cuisine": "Ugandan",
      "category": "quick",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/pan-seared-plantain-black-bean-bowl.jpg",
      "prepMinutes": 6,
      "cookMinutes": 12,
      "totalMinutes": 18,
      "servings": 2,
      "tags": [
        "Plant-Forward",
        "High-Protein",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Sweet plantain potassium plus high-fiber black beans create a deeply satisfying plant-powered bowl.",
      "nutrition": {
        "kcal": 430,
        "protein": "15g",
        "fiber": "12g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "plantain",
          "name": "Ripe sweet plantains (gonja)",
          "amount": 2,
          "unit": "medium",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "sliced thick rounds"
        },
        {
          "id": "black-beans",
          "name": "Cooked black beans (or Nambale beans)",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 2000,
          "prep": "rinsed"
        },
        {
          "id": "tomatoes",
          "name": "Ripe tomatoes, red onion & lime",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "diced kachumbari"
        },
        {
          "id": "cumin-garlic",
          "name": "Garlic, ground cumin & fresh coriander",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        },
        {
          "id": "avocado",
          "name": "Ripe avocado",
          "amount": 0.5,
          "unit": "pc",
          "aisle": "produce",
          "estUgx": 800,
          "prep": "sliced"
        }
      ],
      "steps": [
        {
          "text": "Pan-sear plantain rounds in a non-stick skillet with 1 teaspoon oil for 3 minutes per side until golden and tender.",
          "timerMin": 6
        },
        {
          "text": "Warm black beans in a small pot with garlic, ground cumin, pinch of salt, and 1/4 cup water for 5 minutes until glossy.",
          "timerMin": 5
        },
        {
          "text": "Assemble bowls with spiced black beans, sweet seared plantains, crisp kachumbari, coriander, and avocado."
        }
      ],
      "ugandaTip": "Drizzle with the Creamy Avocado-Coriander or Plain Yogurt-Mint dressing for an unforgettable lunch bowl."
    },
    {
      "id": "baked-plantain-grilled-tilapia-plate",
      "title": "Baked Gonja, Spiced Tilapia & Sukuma Wiki Plate",
      "subtitle": "Sweet oven-roasted plantain served with lemon-garlic grilled tilapia and bright sautéed greens",
      "cuisine": "Ugandan",
      "category": "slow",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/baked-plantain-grilled-tilapia-plate.jpg",
      "prepMinutes": 10,
      "cookMinutes": 25,
      "totalMinutes": 35,
      "servings": 2,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Lean Lake Victoria tilapia, iron-rich sukuma wiki, and oil-light roasted gonja hit every macro cleanly.",
      "nutrition": {
        "kcal": 445,
        "protein": "36g",
        "fiber": "7g",
        "sugar": "Natural fruit only"
      },
      "ingredients": [
        {
          "id": "plantain",
          "name": "Ripe sweet plantains (gonja)",
          "amount": 2,
          "unit": "medium",
          "aisle": "produce",
          "estUgx": 2000,
          "prep": "halved lengthwise"
        },
        {
          "id": "tilapia-fillet",
          "name": "Fresh tilapia fillets",
          "amount": 350,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 9500,
          "prep": "marinated in lemon, garlic & ginger"
        },
        {
          "id": "sukuma",
          "name": "Fresh sukuma wiki or dodo greens",
          "amount": 1,
          "unit": "bunch",
          "aisle": "greens",
          "estUgx": 1000,
          "prep": "finely shredded"
        },
        {
          "id": "tomatoes",
          "name": "Tomato, onion & lemon",
          "amount": 1,
          "unit": "set",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "chopped"
        }
      ],
      "steps": [
        {
          "text": "Brush halved gonja lightly with 1 teaspoon oil and bake at 200°C / 400°F for 22 minutes until golden and tender.",
          "timerMin": 22
        },
        {
          "text": "Pan-sear or grill lemon-garlic tilapia fillets for 4 minutes per side until flaky.",
          "timerMin": 8
        },
        {
          "text": "Flash-saute shredded sukuma wiki with onion and tomato for 3 minutes and plate everything warm with a fresh lemon wedge."
        }
      ],
      "ugandaTip": "Works equally well with charcoal-roasted gonja bought fresh from the roadside — just pair it with your home-cooked fish and greens."
    },
    {
      "id": "light-ugandan-chicken-pilau",
      "title": "Light Spiced Ugandan Chicken Pilau & Kachumbari",
      "subtitle": "Fluffy basmati rice simmered with skinless chicken, caramelized onions, garlic, ginger, and pilau masala",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/light-ugandan-chicken-pilau.jpg",
      "prepMinutes": 10,
      "cookMinutes": 30,
      "totalMinutes": 40,
      "servings": 4,
      "tags": [
        "High-Protein",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Removing chicken skin and using 1 measured tablespoon oil keeps classic Ugandan chicken pilau lean and clean.",
      "nutrition": {
        "kcal": 420,
        "protein": "30g",
        "fiber": "4g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "chicken-pieces",
          "name": "Skinless chicken breast or thighs",
          "amount": 450,
          "unit": "g",
          "aisle": "protein",
          "estUgx": 11000,
          "prep": "cut in medium pieces"
        },
        {
          "id": "rice",
          "name": "Basmati or super rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "washed & soaked 10 min"
        },
        {
          "id": "red-onion",
          "name": "Red onions",
          "amount": 2,
          "unit": "medium",
          "aisle": "produce",
          "estUgx": 1200,
          "prep": "thinly sliced"
        },
        {
          "id": "pilau-spices",
          "name": "Pilau masala (cumin, cardamom, cinnamon, cloves)",
          "amount": 2,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "ground blend"
        },
        {
          "id": "garlic-ginger",
          "name": "Fresh garlic & ginger",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "crushed paste"
        },
        {
          "id": "tomatoes",
          "name": "Tomatoes & lime (for kachumbari)",
          "amount": 2,
          "unit": "pcs",
          "aisle": "produce",
          "estUgx": 1000,
          "prep": "served fresh on the side"
        }
      ],
      "steps": [
        {
          "text": "Caramelize sliced onions in 1 tablespoon oil with a splash of water for 6 minutes until golden-brown.",
          "timerMin": 6
        },
        {
          "text": "Add crushed garlic, ginger, pilau masala, and skinless chicken pieces; sear 5 minutes until sealed and fragrant.",
          "timerMin": 5
        },
        {
          "text": "Fold in drained rice, 2.75 cups warm water, and salt. Cover tightly and simmer on low for 18 minutes until fluffy. Rest 5 minutes and serve with crisp kachumbari.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Soaking basmati rice for 10 minutes before cooking ensures long, separate, non-sticky pilau grains."
    },
    {
      "id": "plain-spiced-ugandan-pilau",
      "title": "Plain Spiced Ugandan Pilau (No Meat)",
      "subtitle": "Aromatic caramelized-onion and pilau-masala rice cooked light — ideal with beans, grilled fish, or kachumbari",
      "cuisine": "Ugandan",
      "category": "onepot",
      "mealSlots": [
        "lunch",
        "dinner"
      ],
      "image": "./images/plain-spiced-ugandan-pilau.jpg",
      "prepMinutes": 8,
      "cookMinutes": 22,
      "totalMinutes": 30,
      "servings": 3,
      "tags": [
        "Plant-Forward",
        "Light & Lean",
        "No Red Meat",
        "Low-Sugar"
      ],
      "healthNote": "Deep caramelized onions and warm whole spices build big flavor without meat fat or heavy oil.",
      "nutrition": {
        "kcal": 310,
        "protein": "6g",
        "fiber": "3g",
        "sugar": "Low"
      },
      "ingredients": [
        {
          "id": "rice",
          "name": "Basmati or super rice",
          "amount": 1.5,
          "unit": "cups",
          "aisle": "grains",
          "estUgx": 3500,
          "prep": "washed & soaked 10 min"
        },
        {
          "id": "red-onion",
          "name": "Red onions",
          "amount": 2,
          "unit": "large",
          "aisle": "produce",
          "estUgx": 1400,
          "prep": "thinly sliced for deep color"
        },
        {
          "id": "pilau-spices",
          "name": "Pilau masala (cumin, cardamom, cinnamon, cloves)",
          "amount": 2,
          "unit": "tsp",
          "aisle": "pantry",
          "estUgx": 800,
          "prep": "ground"
        },
        {
          "id": "garlic-ginger",
          "name": "Fresh garlic & ginger",
          "amount": 1.5,
          "unit": "tbsp",
          "aisle": "produce",
          "estUgx": 700,
          "prep": "crushed"
        },
        {
          "id": "olive-oil",
          "name": "Cooking oil",
          "amount": 1,
          "unit": "tbsp",
          "aisle": "pantry",
          "estUgx": 600,
          "prep": "measured"
        }
      ],
      "steps": [
        {
          "text": "Cook sliced red onions slowly in 1 tablespoon oil with a splash of water for 7 minutes until rich dark golden-brown (this gives plain pilau its color).",
          "timerMin": 7
        },
        {
          "text": "Stir in garlic, ginger, and pilau masala for 1 minute until fragrant, then gently fold in drained rice."
        },
        {
          "text": "Pour in 2.75 cups warm water and salt, cover tightly, and simmer on lowest heat for 18 minutes. Fluff and serve with kachumbari, avocado, beans, or grilled tilapia.",
          "timerMin": 18
        }
      ],
      "ugandaTip": "Toss in a handful of diced Irish potatoes or green peas right before adding the water for an easy veggie pilau upgrade."
    }
  ]
};
})();
