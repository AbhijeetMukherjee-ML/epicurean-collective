const CONCEPTS = {
  letoile: {
    id: "letoile",
    name: "L'Étoile",
    tagline: "Modern French Fine Dining",
    description: "An elegant, candlelit Parisian experience focusing on classic techniques with contemporary flourishes. Taste the passion of French gastronomy.",
    image: "assets/letoile.png",
    accentColor: "hsl(35, 60%, 50%)", // Gold
    address: "742 Rue de l'Étoile, Downtown",
    hours: "Tue - Sun: 5:30 PM - 10:30 PM",
    phone: "(555) 019-8234",
    menu: [
      {
        id: "fr-1",
        name: "Coquilles Saint-Jacques",
        price: 28,
        category: "starters",
        description: "Pan-seared sea scallops, parsnip puree, hazelnut brown butter, microgreens.",
        tags: ["Gluten-Free"]
      },
      {
        id: "fr-2",
        name: "Foie Gras Terrine",
        price: 32,
        category: "starters",
        description: "Artisanal foie gras, spiced fig compote, toasted brioche.",
        tags: []
      },
      {
        id: "fr-3",
        name: "Canard à l'Orange",
        price: 46,
        category: "mains",
        description: "Crispy duck breast, Seville orange glaze, heirloom carrots, potato pave.",
        tags: ["Signature"]
      },
      {
        id: "fr-4",
        name: "Filet Mignon de Veau",
        price: 54,
        category: "mains",
        description: "Prime veal tenderloin, wild chanterelle reduction, truffle potato puree.",
        tags: ["Gluten-Free"]
      },
      {
        id: "fr-5",
        name: "Bouillabaisse Marseillaise",
        price: 48,
        category: "mains",
        description: "Traditional saffron seafood broth with cod, prawns, mussels, rouille crostini.",
        tags: ["Signature"]
      },
      {
        id: "fr-6",
        name: "Soufflé au Chocolat",
        price: 18,
        category: "desserts",
        description: "Warm Grand Marnier chocolate soufflé, vanilla bean creme anglaise.",
        tags: ["Vegetarian"]
      },
      {
        id: "fr-7",
        name: "Crème Brûlée à la Lavande",
        price: 16,
        category: "desserts",
        description: "Lavender-infused custard, caramelized sugar crust, fresh berries.",
        tags: ["Vegetarian", "Gluten-Free"]
      }
    ]
  },
  kuro: {
    id: "kuro",
    name: "Kuro Sushi & Sake",
    tagline: "Intimate Japanese Omakase & Sushi Bar",
    description: "A minimalist, dark-ambient haven showcasing masterfully prepared nigiri and curated sake pairings at a sleek obsidian counter.",
    image: "assets/kuro.png",
    accentColor: "hsl(180, 80%, 45%)", // Teal
    address: "88 Obsidian Way, Arts District",
    hours: "Wed - Mon: 6:00 PM - 11:00 PM",
    phone: "(555) 014-9988",
    menu: [
      {
        id: "jp-1",
        name: "Hamachi Carpaccio",
        price: 24,
        category: "starters",
        description: "Yellowtail sashimi, serrano pepper, yuzu ponzu, micro cilantro.",
        tags: ["Gluten-Free", "Signature"]
      },
      {
        id: "jp-2",
        name: "Agedashi Tofu",
        price: 14,
        category: "starters",
        description: "Crispy organic tofu, warm dashi broth, grated daikon, bonito flakes.",
        tags: ["Vegetarian"]
      },
      {
        id: "jp-3",
        name: "Omakase Nigiri Selection",
        price: 85,
        category: "mains",
        description: "Ten pieces of chef's choice seasonal premium fish over warm seasoned sushi rice.",
        tags: ["Signature"]
      },
      {
        id: "jp-4",
        name: "Miso Black Cod",
        price: 48,
        category: "mains",
        description: "24-hour sweet-miso marinated black cod, pickled ginger bud, hajikami.",
        tags: ["Gluten-Free"]
      },
      {
        id: "jp-5",
        name: "A5 Wagyu Beef Tataki",
        price: 62,
        category: "mains",
        description: "Lightly seared Miyazaki A5 Wagyu, garlic chips, spring onion, fresh wasabi.",
        tags: ["Signature"]
      },
      {
        id: "jp-6",
        name: "Matcha Lava Cake",
        price: 14,
        category: "desserts",
        description: "Warm matcha white chocolate molten cake, black sesame ice cream.",
        tags: ["Vegetarian"]
      },
      {
        id: "jp-7",
        name: "Yuzu Sorbet Trio",
        price: 12,
        category: "desserts",
        description: "Refreshing sorbet flavored with yuzu, shiso leaf, and ginger root.",
        tags: ["Vegetarian", "Gluten-Free"]
      }
    ]
  },
  hearth: {
    id: "hearth",
    name: "The Hearth & Vine",
    tagline: "Rustic Wood-fired Grill & Wine Bar",
    description: "Gather around the crackle of open flames. Earthy, smoky flavors highlighted by wood-fired roasting and an extensive regional wine list.",
    image: "assets/hearth.png",
    accentColor: "hsl(12, 75%, 50%)", // Terracotta
    address: "104 Timberline Trail, Hillsdale",
    hours: "Everyday: 4:00 PM - 10:00 PM",
    phone: "(555) 012-7711",
    menu: [
      {
        id: "hw-1",
        name: "Wood-Fired Wild Mushroom Flatbread",
        price: 18,
        category: "starters",
        description: "Truffle ricotta base, roasted hen-of-the-woods mushrooms, hot honey drizzle.",
        tags: ["Vegetarian"]
      },
      {
        id: "hw-2",
        name: "Charred Octopus",
        price: 22,
        category: "starters",
        description: "Spanish octopus, smoky romesco sauce, fingerling potatoes, lemon oil.",
        tags: ["Signature"]
      },
      {
        id: "hw-3",
        name: "16oz Dry-Aged Ribeye",
        price: 58,
        category: "mains",
        description: "45-day dry-aged beef grilled over hickory wood, smoked sea salt, bone marrow butter.",
        tags: ["Signature"]
      },
      {
        id: "hw-4",
        name: "Cedar Plank Roasted Salmon",
        price: 42,
        category: "mains",
        description: "Wild sockeye salmon roasted on cedar wood, maple-bourbon glaze, grilled asparagus.",
        tags: ["Gluten-Free"]
      },
      {
        id: "hw-5",
        name: "Hickory Smoked Half Chicken",
        price: 36,
        category: "mains",
        description: "Slow-roasted free-range chicken, house bourbon glaze, fire-roasted sweet corn.",
        tags: ["Gluten-Free"]
      },
      {
        id: "hw-6",
        name: "Cast Iron Apple Crisp",
        price: 14,
        category: "desserts",
        description: "Warm caramelized apples, oatmeal pecan crumble, salt caramel ice cream.",
        tags: ["Vegetarian"]
      },
      {
        id: "hw-7",
        name: "Smoked S'mores Skillet",
        price: 15,
        category: "desserts",
        description: "Melty dark chocolate, toasted house marshmallow, graham cracker dippers.",
        tags: ["Vegetarian"]
      }
    ]
  }
};
window.CONCEPTS = CONCEPTS;
