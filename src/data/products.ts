export interface Product {
    id: string;
    name: string;
    category: 'MULTI-VITAMIN' | 'PHARMACEUTICAL' | 'VETERINARY';
    packSize?: string;
    description: string;
    imageUrl: string;
    productUrl: string;
}

export const products: Product[] = [
    // MULTI-VITAMIN
    {
        id: 'ferrogud-tonic-capsules',
        name: 'Ferrogud Tonic & Capsules',
        category: 'MULTI-VITAMIN',
        packSize: 'Tonic & Capsules',
        description: 'A high-yield iron supplement designed to combat fatigue. Promotes healthy red blood cell formation.',
        imageUrl: '/cat-multivitamin.png',
        productUrl: 'https://stmamanigltd.com/product/ferrogud-tonic-capsules/',
    },
    {
        id: 'fynmum-softgel-capsules',
        name: 'FynMum Softgel Capsules',
        category: 'MULTI-VITAMIN',
        packSize: 'Softgel Capsules',
        description: 'Comprehensive maternal multivitamin complex to support wellness throughout pregnancy.',
        imageUrl: '/cat-multivitamin.png',
        productUrl: 'https://stmamanigltd.com/product/fynmum-softgel-capsules/',
    },
    {
        id: 'kiddymin-syrup',
        name: 'Kiddymin Syrup',
        category: 'MULTI-VITAMIN',
        packSize: 'Syrup',
        description: 'Delicious daily multivitamin syrup formulated to support healthy growth and development in children.',
        imageUrl: '/cat-multivitamin.png',
        productUrl: 'https://stmamanigltd.com/product/kiddymin-syrup/',
    },
    {
        id: 'mamamin-haematinic-syrup',
        name: 'Mamamin Haematinic Syrup',
        category: 'MULTI-VITAMIN',
        packSize: 'Syrup',
        description: 'Formulated to prevent and treat iron deficiency disorders. Highly bioavailable syrup.',
        imageUrl: '/cat-multivitamin.png',
        productUrl: 'https://stmamanigltd.com/product/mamamin-haematinic-syrup/',
    },
    {
        id: 'mymu-with-omega-3',
        name: 'Mymu with Omega-3',
        category: 'MULTI-VITAMIN',
        description: 'Advanced brain and heart support supplement enriched with essential Omega-3 fatty acids.',
        imageUrl: '/cat-multivitamin.png',
        productUrl: 'https://stmamanigltd.com/product/mymu-with-omega-3/',
    },
    {
        id: 'saintaga-h3-omega-3',
        name: 'Saintaga-H3 Omega 3',
        category: 'MULTI-VITAMIN',
        description: 'High-purity Omega 3 formula promoting cardiovascular health, joint flexibility, and cognitive function.',
        imageUrl: '/cat-multivitamin.png',
        productUrl: 'https://stmamanigltd.com/product/saintaga-h3-omega-3/',
    },

    // PHARMACEUTICAL
    {
        id: 'mama-vive',
        name: 'Mama vive',
        category: 'PHARMACEUTICAL',
        description: 'Revitalizing pharmaceutical formulation. (Product description pending clinical update).',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/mama-vive/',
    },
    {
        id: 'mamacod-liver-oil-syrup',
        name: 'Mamacod Liver Oil Syrup',
        category: 'PHARMACEUTICAL',
        packSize: 'Syrup',
        description: 'Traditional cod liver oil syrup enriched with Vitamin A and D to support bone health and immunity.',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/mamacod-liver-oil-syrup/',
    },
    {
        id: 'mamasea-codliver-oil-syrup',
        name: 'Mamasea Codliver oil syrup',
        category: 'PHARMACEUTICAL',
        packSize: 'Syrup',
        description: 'Premium triple-distilled cod liver oil for enhanced absorption and pure essential nutrients.',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/mamasea-codliver-oil-syrup/',
    },
    {
        id: 'mamasteo-tablet',
        name: 'Mamasteo Tablet',
        category: 'PHARMACEUTICAL',
        packSize: 'Tablet',
        description: 'Targeted bone-density support tablets. Excellent for calcium integration and skeletal health.',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/mamasteo-tablet/',
    },
    {
        id: 'mamax-inhaler',
        name: 'Mamax Inhaler',
        category: 'PHARMACEUTICAL',
        packSize: 'Inhaler',
        description: 'Fast-acting menthol inhaler providing instant, targeted relief for nasal congestion and minor respiratory issues.',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/mamax-inhaler/',
    },
    {
        id: 'rite-joint-softgel-capsules',
        name: 'Rite Joint Softgel Capsules',
        category: 'PHARMACEUTICAL',
        packSize: 'Softgel Capsules',
        description: 'Advanced joint lubrication formulation. Eases stiffness and supports mobility and active lifestyles.',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/rite-joint-softgel-capsules/',
    },
    {
        id: 'st-mama-deep-pain-relief-cream',
        name: 'St Mama Deep Pain Relief Cream',
        category: 'PHARMACEUTICAL',
        packSize: 'Cream',
        description: 'Soothing topical analgesic. Penetrates deeply to relieve muscle aches, arthritis, and back pain.',
        imageUrl: '/cat-pharma.png',
        productUrl: 'https://stmamanigltd.com/product/st-mama-deep-pain-relief-cream/',
    },

    // VETERINARY
    {
        id: 'b-plus-e-vitasaint',
        name: 'B plus E Vitasaint',
        category: 'VETERINARY',
        description: 'Broad-spectrum Vitamin B & E complex for livestock wellness and enhanced stress response.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/b-plus-e-vitasaint/',
    },
    {
        id: 'mamamidium',
        name: 'Mamamidium',
        category: 'VETERINARY',
        description: 'Potent veterinary solution for managing gastrointestinal health in ruminants.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/mamamidium/',
    },
    {
        id: 'mamazene-plus',
        name: 'Mamazene Plus',
        category: 'VETERINARY',
        description: 'High-efficacy internal parasite control treatment for broad agricultural use.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/mamazene-plus/',
    },
    {
        id: 'mamazole',
        name: 'Mamazole',
        category: 'VETERINARY',
        description: 'Reliable broad-spectrum anthelminthic for sheep, cattle, and poultry.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/mamazole/',
    },
    {
        id: 'oxysaint-wsp',
        name: 'Oxysaint Wsp',
        category: 'VETERINARY',
        description: 'Water-soluble oxytetracycline powder. Effective antibiotic therapy against bacterial infections.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/oxysaint-wsp/',
    },
    {
        id: 'st-mama-estradiol',
        name: 'St Mama Estradiol',
        category: 'VETERINARY',
        description: 'Veterinary reproductive management solution to support estrus synchronization.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/st-mama-estradiol/',
    },
    {
        id: 'stmama-tylosin-bolus',
        name: 'Stmama Tylosin Bolus',
        category: 'VETERINARY',
        packSize: 'Bolus',
        description: 'Oral macrolide antibiotic boluses targeted for severe respiratory and intestinal conditions in large animals.',
        imageUrl: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=800&q=80',
        productUrl: 'https://stmamanigltd.com/product/stmama-tylosin-bolus/',
    },
];
