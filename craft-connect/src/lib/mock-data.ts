export const CATEGORIES = ["Home Decor", "Clothing", "Jewelry", "Art", "Food", "Textiles"];

export const PRODUCTS = [
    {
        id: "1",
        title: "Handwoven Bamboo Basket",
        price: 850,
        category: "Home Decor",
        image: "/placeholder.jpg", // in a real app these would be real URLs
        sellerId: "seller1",
        sellerName: "Aarav's Crafts",
        location: "Guwahati, Assam",
        description: "Beautifully handwoven bamboo basket, perfect for storing fruits or as a decorative piece. Made with locally sourced bamboo treated for durability.",
        rating: 4.8,
        reviews: 12
    },
    {
        id: "2",
        title: "Terracotta Vase Set",
        price: 1200,
        category: "Home Decor",
        image: "/placeholder.jpg",
        sellerId: "seller2",
        sellerName: "Earth & Clay",
        location: "Kolkata, West Bengal",
        description: "Set of 3 terracotta vases with Warli painting. Adds a rustic charm to your living room.",
        rating: 4.5,
        reviews: 8
    },
    {
        id: "3",
        title: "Hand-Embroidered Scarf",
        price: 1500,
        category: "Textiles",
        image: "/placeholder.jpg",
        sellerId: "seller3",
        sellerName: "Meera's Threads",
        location: "Lucknow, UP",
        description: "Soft cotton scarf with intricate Chikankari embroidery. Lightweight and perfect for summer.",
        rating: 5.0,
        reviews: 25
    },
    {
        id: "4",
        title: "Homemade Amla Pickle",
        price: 350,
        category: "Food",
        image: "/placeholder.jpg",
        sellerId: "seller4",
        sellerName: "Nani's Kitchen",
        location: "Jaipur, Rajasthan",
        description: "Spicy and tangy Amla pickle made with traditional spices. No preservatives.",
        rating: 4.9,
        reviews: 42
    },
    {
        id: "5",
        title: "Silver Oxidized Necklace",
        price: 950,
        category: "Jewelry",
        image: "/placeholder.jpg",
        sellerId: "seller1",
        sellerName: "Aarav's Crafts",
        location: "Guwahati, Assam",
        description: "Traditional tribal design necklace. Oxidized silver finish.",
        rating: 4.7,
        reviews: 5
    },
    {
        id: "6",
        title: "Madhubani Painting (A3)",
        price: 2500,
        category: "Art",
        image: "/placeholder.jpg",
        sellerId: "seller5",
        sellerName: "Mithila Arts",
        location: "Madhubani, Bihar",
        description: "Authentic handmade Madhubani painting on handmade paper. Depicts nature scenes.",
        rating: 4.9,
        reviews: 18
    }
];

export const REVIEWS = [
    { id: 1, user: "Priya S.", rating: 5, comment: "Absolutely loved the quality! Will buy again." },
    { id: 2, user: "Rahul K.", rating: 4, comment: "Good product, but delivery took a bit long." }
]
