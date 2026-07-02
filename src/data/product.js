const products = [
    {
        id: 1,
        name: "Vitamin D3 Plus",
        category: "Vitamins",
        price: 18,
        image:
            "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 2,
        name: "Glow Serum",
        category: "Beauty",
        price: 24,
        image:
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 3,
        name: "Protein Blend",
        category: "Sports",
        price: 29,
        image:
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 4,
        name: "Disinfectant Spray",
        category: "Home Care",
        price: 14,
        image:
            "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 5,
        name: "Baby Lotion",
        category: "Baby Care",
        price: 11,
        image:
            "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 6,
        name: "Pain Relief Tablets",
        category: "Medicines",
        price: 8,
        image:
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 7,
        name: "Omega 3 Capsules",
        category: "Vitamins",
        price: 21,
        image:
            "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 8,
        name: "Hydra Cream",
        category: "Beauty",
        price: 16,
        image:
            "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 9,
        name: "Energy Drink Mix",
        category: "Sports",
        price: 13,
        image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 10,
        name: "Air Freshener",
        category: "Home Care",
        price: 10,
        image:
            "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 11,
        name: "Diaper Pack",
        category: "Baby Care",
        price: 19,
        image:
            "https://images.unsplash.com/photo-1515488764276-beab7607c1e8?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 12,
        name: "Cold & Flu Relief",
        category: "Medicines",
        price: 12,
        image:
            "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
    },


    {
        id: 1,
        name: "Panadol Extra",
        category: "Medicines",
        brand: "GSK",
        price: 15.5,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500"
    },
    {
        id: 2,
        name: "Brufen Syrup",
        category: "Medicines",
        brand: "Abbott",
        price: 18,
        image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=500"
    },
    {
        id: 3,
        name: "Vitamin C",
        category: "Nutrition & Supplements",
        brand: "Getz",
        price: 21,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500"
    },
    {
        id: 4,
        name: "Protein Powder",
        category: "Sports Nutrition",
        brand: "Abbott",
        price: 65,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500"
    },
    {
        id: 5,
        name: "Baby Lotion",
        category: "Mother & Baby Care",
        brand: "Unilever",
        price: 14,
        image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=500"
    },
    {
        id: 6,
        name: "Face Wash",
        category: "Beauty Care",
        brand: "Unilever",
        price: 11,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500"
    },
    {
        id: 7,
        name: "Blood Pressure Monitor",
        category: "Home Healthcare",
        brand: "Methocare",
        price: 48,
        image: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=500"
    },
    {
        id: 8,
        name: "Baby Shampoo",
        category: "Mother & Baby Care",
        brand: "Unilever",
        price: 12,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500"
    },
    {
        id: 9,
        name: "Pain Relief Gel",
        category: "Medicines",
        brand: "Hashmi",
        price: 13,
        image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500"
    },
    {
        id: 10,
        name: "Omega 3",
        category: "Nutrition & Supplements",
        brand: "Hemani",
        price: 19,
        image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=500"
    },
    {
        id: 11,
        name: "Hair Oil",
        category: "Beauty Care",
        brand: "Hemani",
        price: 16,
        image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500"
    },
    {
        id: 12,
        name: "Multivitamins",
        category: "Nutrition & Supplements",
        brand: "Getz",
        price: 27,
        image: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6a?w=500"
    },
    {
        id: 13,
        name: "Massage Cream",
        category: "Personal Care",
        brand: "Hashmi",
        price: 10,
        image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=500"
    },
    {
        id: 14,
        name: "Protein Bar",
        category: "Sports Nutrition",
        brand: "Abbott",
        price: 8,
        image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=500"
    },
    {
        id: 15,
        name: "Thermometer",
        category: "Home Healthcare",
        brand: "Methocare",
        price: 22,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500"
    },
    {
        id: 16,
        name: "Hand Sanitizer",
        category: "Personal Care",
        brand: "Getz",
        price: 7,
        image: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=500"
    },
    {
        id: 17,
        name: "Face Cream",
        category: "Beauty Care",
        brand: "Unilever",
        price: 18,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500"
    },
    {
        id: 18,
        name: "Vitamin D3",
        category: "Nutrition & Supplements",
        brand: "Abbott",
        price: 23,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500"
    },
    {
        id: 19,
        name: "Baby Powder",
        category: "Mother & Baby Care",
        brand: "GSK",
        price: 15,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500"
    },
    {
        id: 20,
        name: "Cough Syrup",
        category: "Medicines",
        brand: "GSK",
        price: 17,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500"
    }

    ,
    {
        id: 1,
        name: "Brufen 100mg / 5ml Syrup",
        price: 15.5,
        category: "Medicines",
        brand: "GSK",
        image: "https://via.placeholder.com/150",
    },
    {
        id: 2,
        name: "Panadol Extra",
        price: 12.0,
        category: "Medicines",
        brand: "GSK",
        image: "https://via.placeholder.com/150",
    },
    {
        id: 3,
        name: "Vitamin C Tablets",
        price: 20.0,
        category: "Sports Nutrition",
        brand: "Abbott",
        image: "https://via.placeholder.com/150",
    },
    {
        id: 4,
        name: "Baby Lotion Soft",
        price: 18.0,
        category: "Mother & Baby Care",
        brand: "Himani",
        image: "https://via.placeholder.com/150",
    },
    {
        id: 5,
        name: "Hand Sanitizer",
        price: 5.0,
        category: "Home Healthcare",
        brand: "Unilever",
        image: "https://via.placeholder.com/150",
    }
];

export default products;

