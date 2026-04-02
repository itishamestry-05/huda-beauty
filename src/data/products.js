const products = [
  {
    id: 1,
    name: "Power Bullet Matte Lipstick",
    category: "Lips",
    price: 25.00,
    originalPrice: 30.00,
    rating: 4.8,
    reviews: 1240,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
      "https://images.unsplash.com/photo-1631214500115-598fc2cb8ada?w=600",
      "https://images.unsplash.com/photo-1599733589046-10c941f35ee4?w=600"
    ],
    description: "A high-performance matte lipstick that delivers intense color payoff with a comfortable, lightweight feel. Enriched with nourishing ingredients for all-day wear.",
    shade: "Icon",
    badge: "Bestseller",
    inStock: true
  },
  {
    id: 2,
    name: "Rose Gold Remastered Palette",
    category: "Eyes",
    price: 65.00,
    originalPrice: 70.00,
    rating: 4.9,
    reviews: 3420,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400",
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600",
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=600",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
    ],
    description: "The iconic Rose Gold palette remastered with 18 all-new shades. Features ultra-blendable mattes, stunning shimmers, and show-stopping pressed glitters.",
    shade: "Rose Gold",
    badge: "Fan Favorite",
    inStock: true
  },
  {
    id: 3,
    name: "#FauxFilter Foundation",
    category: "Face",
    price: 40.00,
    originalPrice: 40.00,
    rating: 4.7,
    reviews: 2180,
    image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400",
    images: [
      "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=600",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
      "https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=600"
    ],
    description: "A full-coverage, long-wearing liquid foundation that creates a naturally flawless, filter-like finish. Available in 39 shades to match every skin tone.",
    shade: "Milkshake 100B",
    badge: "",
    inStock: true
  },
  {
    id: 4,
    name: "Legit Lashes Mascara",
    category: "Eyes",
    price: 27.00,
    originalPrice: 27.00,
    rating: 4.6,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400",
    images: [
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600",
      "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=600",
      "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600"
    ],
    description: "A dual-ended mascara with two custom brushes for length and volume. The fiber-infused formula builds dramatic, sky-high lashes without clumping.",
    shade: "Black",
    badge: "New",
    inStock: true
  },
  {
    id: 5,
    name: "GloWish Skin Tint",
    category: "Face",
    price: 35.00,
    originalPrice: 39.00,
    rating: 4.5,
    reviews: 760,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=600",
      "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=600"
    ],
    description: "A lightweight, multitasking skin tint that blurs imperfections and evens out skin tone for a healthy, radiant, no-makeup-makeup look.",
    shade: "Light",
    badge: "Trending",
    inStock: true
  },
  {
    id: 6,
    name: "Lip Contour 2.0",
    category: "Lips",
    price: 20.00,
    originalPrice: 20.00,
    rating: 4.7,
    reviews: 1560,
    image: "https://images.unsplash.com/photo-1599733589046-10c941f35ee4?w=400",
    images: [
      "https://images.unsplash.com/photo-1599733589046-10c941f35ee4?w=600",
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
      "https://images.unsplash.com/photo-1631214500115-598fc2cb8ada?w=600"
    ],
    description: "A super-creamy lip liner that glides on effortlessly for a precise, defined lip look. Long-wearing formula prevents feathering and bleeding.",
    shade: "Rich Brown",
    badge: "",
    inStock: true
  },
  {
    id: 7,
    name: "Easy Bake Setting Powder",
    category: "Face",
    price: 34.00,
    originalPrice: 34.00,
    rating: 4.8,
    reviews: 2340,
    image: "https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=400",
    images: [
      "https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=600",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
    ],
    description: "A superfine loose setting powder that blurs pores, sets makeup, and brightens under-eye areas. Talc-free formula for a flawless, airbrushed finish.",
    shade: "Sugar Cookie",
    badge: "Bestseller",
    inStock: true
  },
  {
    id: 8,
    name: "Mercury Retrograde Palette",
    category: "Eyes",
    price: 67.00,
    originalPrice: 75.00,
    rating: 4.9,
    reviews: 4100,
    image: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=400",
    images: [
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=600",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
    ],
    description: "An 18-shade eyeshadow palette inspired by cosmic energy. Featuring ultra-pigmented mattes, duo-chrome shimmers, and glitter toppers for out-of-this-world looks.",
    shade: "Multi",
    badge: "Limited Edition",
    inStock: true
  },
  {
    id: 9,
    name: "Silk Balm Hydrating Lip",
    category: "Lips",
    price: 29.00,
    originalPrice: 29.00,
    rating: 4.4,
    reviews: 520,
    image: "https://images.unsplash.com/photo-1631214500115-598fc2cb8ada?w=400",
    images: [
      "https://images.unsplash.com/photo-1631214500115-598fc2cb8ada?w=600",
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
      "https://images.unsplash.com/photo-1599733589046-10c941f35ee4?w=600"
    ],
    description: "A hydrating lip balm that nourishes and conditions lips while providing a sheer wash of color. Infused with peptides and hyaluronic acid.",
    shade: "Glossy Boss",
    badge: "New",
    inStock: true
  },
  {
    id: 10,
    name: "Tantour Contour & Bronzer",
    category: "Face",
    price: 30.00,
    originalPrice: 33.00,
    rating: 4.6,
    reviews: 1890,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
      "https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=600",
      "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=600"
    ],
    description: "A creamy, blendable contour and bronzer hybrid that sculpts, defines, and adds warmth to the face. Buildable formula for a sun-kissed glow.",
    shade: "Fair",
    badge: "",
    inStock: true
  },
  {
    id: 11,
    name: "Life Liner Duo Pencil",
    category: "Eyes",
    price: 22.00,
    originalPrice: 22.00,
    rating: 4.5,
    reviews: 670,
    image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=400",
    images: [
      "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=600",
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600",
      "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600"
    ],
    description: "A dual-ended eyeliner with a felt-tip liquid liner on one end and a kajal pencil on the other. Waterproof and smudge-proof for all-day wear.",
    shade: "Very Vanta",
    badge: "",
    inStock: true
  },
  {
    id: 12,
    name: "Bomb Brows Microshade Pencil",
    category: "Eyes",
    price: 19.00,
    originalPrice: 19.00,
    rating: 4.3,
    reviews: 430,
    image: "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=400",
    images: [
      "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600",
      "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=600",
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600"
    ],
    description: "An ultra-fine brow pencil that mimics natural hair strokes for fuller, more defined brows. Features a built-in spoolie brush for seamless blending.",
    shade: "Rich Brown",
    badge: "",
    inStock: true
  }
];

export default products;
