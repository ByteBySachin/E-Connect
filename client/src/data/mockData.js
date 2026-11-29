// Initial mock data for MarketConnect classifieds portal

export const CATEGORIES = [
  {
    id: 'mobiles',
    name: 'Mobiles',
    slug: 'mobiles',
    icon: 'Smartphone',
    count: 42,
    description: 'Smartphones, feature phones, tablets, and accessories',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Brand', type: 'text', placeholder: 'e.g. Apple, Samsung' },
      { key: 'Model', label: 'Model', type: 'text', placeholder: 'e.g. iPhone 15 Pro, Galaxy S24' },
      { key: 'RAM', label: 'RAM', type: 'select', options: ['4GB', '6GB', '8GB', '12GB', '16GB', '24GB'] },
      { key: 'Storage', label: 'Internal Storage', type: 'select', options: ['64GB', '128GB', '256GB', '512GB', '1TB'] },
      { key: 'Battery', label: 'Battery Capacity / Health', type: 'text', placeholder: 'e.g. 4500mAh / 98% Health' },
      { key: 'Color', label: 'Color', type: 'text', placeholder: 'e.g. Titanium Blue, Phantom Black' },
      { key: 'Screen Size', label: 'Display Size', type: 'text', placeholder: 'e.g. 6.7 inch OLED' }
    ]
  },
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    icon: 'Laptop',
    count: 65,
    description: 'Laptops, desktop PCs, cameras, audio gear, and gaming consoles',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Brand', type: 'text', placeholder: 'e.g. Apple, Sony, Dell' },
      { key: 'Model', label: 'Model / Variant', type: 'text', placeholder: 'e.g. MacBook Pro M3, WH-1000XM5' },
      { key: 'Processor', label: 'Processor / Chipset', type: 'text', placeholder: 'e.g. Apple M3 Pro, Intel Core i7' },
      { key: 'RAM', label: 'Memory (RAM)', type: 'select', options: ['8GB', '16GB', '32GB', '64GB'] },
      { key: 'Storage', label: 'Storage Drive', type: 'text', placeholder: 'e.g. 1TB NVMe SSD' },
      { key: 'Warranty', label: 'Warranty Status', type: 'select', options: ['Active Manufacturer Warranty', 'Store Warranty', 'Expired', 'None'] }
    ]
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    slug: 'vehicles',
    icon: 'Car',
    count: 38,
    description: 'Sedans, SUVs, electric vehicles, motorbikes, and commercial rides',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Make / Brand', type: 'text', placeholder: 'e.g. Honda, Tesla, Toyota' },
      { key: 'Model', label: 'Model', type: 'text', placeholder: 'e.g. Civic EX, Model 3 Long Range' },
      { key: 'Manufacturing Year', label: 'Manufacturing Year', type: 'number', placeholder: 'e.g. 2022' },
      { key: 'Kilometers Driven', label: 'Kilometers Driven (Mileage)', type: 'text', placeholder: 'e.g. 24,000 km' },
      { key: 'Fuel Type', label: 'Fuel Type', type: 'select', options: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'] },
      { key: 'Transmission', label: 'Transmission', type: 'select', options: ['Automatic', 'Manual', 'Dual-Clutch'] }
    ]
  },
  {
    id: 'furniture',
    name: 'Furniture',
    slug: 'furniture',
    icon: 'Armchair',
    count: 29,
    description: 'Home & office furniture, living room sets, dining tables, ergonomic chairs',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Material', label: 'Primary Material', type: 'text', placeholder: 'e.g. Solid White Oak, Walnut, Leather' },
      { key: 'Dimensions', label: 'Dimensions (LxWxH)', type: 'text', placeholder: 'e.g. 72" x 36" x 30"' },
      { key: 'Color', label: 'Color / Finish', type: 'text', placeholder: 'e.g. Natural Oak, Charcoal Gray' },
      { key: 'Age', label: 'Item Age', type: 'text', placeholder: 'e.g. 1 year, 6 months' },
      { key: 'Assembly Required', label: 'Assembly Required', type: 'select', options: ['Yes', 'No', 'Partially Assembled'] }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    icon: 'Shirt',
    count: 51,
    description: 'Designer apparel, luxury watches, sneakers, vintage wear, and accessories',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Brand / Label', type: 'text', placeholder: 'e.g. Tag Heuer, Schott NYC, Nike' },
      { key: 'Size', label: 'Size', type: 'text', placeholder: 'e.g. M, L, US 10.5, 42mm' },
      { key: 'Material', label: 'Material', type: 'text', placeholder: 'e.g. Full-grain Cowhide, Stainless Steel' },
      { key: 'Gender', label: 'Department', type: 'select', options: ['Men', 'Women', 'Unisex'] },
      { key: 'Authenticity', label: 'Authenticity Guarantee', type: 'select', options: ['Original with Box & Papers', 'Original Verified', 'Vintage Authentic'] }
    ]
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    slug: 'real-estate',
    icon: 'Home',
    count: 24,
    description: 'Apartments for rent & sale, suburban homes, studio lofts, and commercial spaces',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Property Type', label: 'Property Type', type: 'select', options: ['Apartment / Condo', 'Single Family Home', 'Townhouse', 'Studio Loft', 'Commercial'] },
      { key: 'Bedrooms', label: 'Bedrooms', type: 'select', options: ['1 BHK / Studio', '2 BHK', '3 BHK', '4+ BHK'] },
      { key: 'Bathrooms', label: 'Bathrooms', type: 'select', options: ['1', '2', '2.5', '3+'] },
      { key: 'Area (sq ft)', label: 'Total Area', type: 'text', placeholder: 'e.g. 1,250 sq ft' },
      { key: 'Furnishing', label: 'Furnishing State', type: 'select', options: ['Fully Furnished', 'Semi-Furnished', 'Unfurnished'] },
      { key: 'Parking', label: 'Parking Spaces', type: 'select', options: ['Dedicated Garage', 'Covered Spot', 'Street Parking', 'None'] }
    ]
  },
  {
    id: 'books',
    name: 'Books',
    slug: 'books',
    icon: 'BookOpen',
    count: 33,
    description: 'Rare first editions, textbooks, box sets, comics, and graphic novels',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Author', label: 'Author', type: 'text', placeholder: 'e.g. J.R.R. Tolkien, Frank Herbert' },
      { key: 'Edition', label: 'Edition / Volume', type: 'text', placeholder: 'e.g. 50th Anniversary Collector’s Edition' },
      { key: 'Binding', label: 'Binding Format', type: 'select', options: ['Hardcover', 'Paperback', 'Leather-bound', 'Box Set'] },
      { key: 'Language', label: 'Language', type: 'text', placeholder: 'e.g. English' },
      { key: 'Publication Year', label: 'Year Published', type: 'number', placeholder: 'e.g. 2020' }
    ]
  },
  {
    id: 'services',
    name: 'Services',
    slug: 'services',
    icon: 'Wrench',
    count: 19,
    description: 'Expert home improvement, automotive repairs, IT & software consulting, tutoring',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Service Type', label: 'Service Category', type: 'text', placeholder: 'e.g. UI/UX Consulting, Solar Electric' },
      { key: 'Experience', label: 'Years of Experience', type: 'text', placeholder: 'e.g. 8+ Years Certified' },
      { key: 'Service Location', label: 'Availability', type: 'select', options: ['At Client Location', 'Remote / Online', 'At Workshop / Office'] },
      { key: 'License / Insured', label: 'Licensed & Insured', type: 'select', options: ['Fully Licensed & Bonded', 'Certified Specialist', 'Independent Contractor'] }
    ]
  }
];

export const INITIAL_LISTINGS = [
  {
    id: 'prod-001',
    title: 'Apple iPhone 15 Pro Max - 256GB Natural Titanium (Unlocked)',
    price: 980,
    category: 'Mobiles',
    subcategory: 'Smartphones',
    condition: 'Like New',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Pristine condition iPhone 15 Pro Max in Natural Titanium. Battery health is at an outstanding 99%. Used with a Spigen rugged case and tempered glass screen protector from day one. Includes original USB-C braided cable, original box, and an extra magnetic wireless charger.\n\nFactory unlocked for all carriers (Verizon, AT&T, T-Mobile, International). Zero scratches, dents, or signs of wear.',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Apple',
      'Model': 'iPhone 15 Pro Max',
      'RAM': '8GB',
      'Storage': '256GB',
      'Battery': '4422mAh / 99% Health',
      'Color': 'Natural Titanium',
      'Screen Size': '6.7 inch Super Retina XDR OLED 120Hz'
    },
    seller: {
      id: 'seller-alex',
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'alex.rivera@marketconnect.test',
      phone: '+1 (512) 555-0198',
      location: 'Austin, TX',
      rating: 4.9,
      reviewCount: 38,
      memberSince: 'March 2022',
      verified: true,
      responseRate: '98%',
      responseTime: 'Under 15 mins'
    },
    featured: true,
    createdAt: '2026-11-20T10:30:00.000Z',
    status: 'active',
    views: 342
  },
  {
    id: 'prod-002',
    title: 'Samsung Galaxy S24 Ultra - 512GB Titanium Black (AI Enabled)',
    price: 1040,
    category: 'Mobiles',
    subcategory: 'Smartphones',
    condition: 'Brand New',
    location: 'Dallas, TX',
    city: 'Dallas',
    state: 'Texas',
    description: 'Brand new, sealed in original factory box. Samsung Galaxy S24 Ultra with Snapdragon 8 Gen 3 for Galaxy, built-in S Pen, and 200MP quad-telephoto optical zoom system.\n\nComes with standard 1-year Samsung warranty. Factory unlocked.',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Samsung',
      'Model': 'Galaxy S24 Ultra',
      'RAM': '12GB',
      'Storage': '512GB',
      'Battery': '5000mAh / 100% Health (New)',
      'Color': 'Titanium Black',
      'Screen Size': '6.8 inch Dynamic AMOLED 2X 120Hz'
    },
    seller: {
      id: 'seller-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      email: 'sarah.c@marketconnect.test',
      phone: '+1 (214) 555-0812',
      location: 'Dallas, TX',
      rating: 5.0,
      reviewCount: 64,
      memberSince: 'January 2021',
      verified: true,
      responseRate: '100%',
      responseTime: 'Under 10 mins'
    },
    featured: true,
    createdAt: '2026-11-24T14:15:00.000Z',
    status: 'active',
    views: 489
  },
  {
    id: 'prod-003',
    title: 'Google Pixel 8 Pro - 128GB Obsidian Black (Tensor G3)',
    price: 680,
    category: 'Mobiles',
    subcategory: 'Smartphones',
    condition: 'Used - Excellent',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Excellent condition Google Pixel 8 Pro. Features Google Tensor G3 chip, amazing camera processing, temperature sensor, and pure Android experience.\n\nScreen has zero scratches. Minor cosmetic mark near charging port otherwise pristine. Includes original box and Pixel Stand charging pad.',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Google',
      'Model': 'Pixel 8 Pro',
      'RAM': '12GB',
      'Storage': '128GB',
      'Battery': '5050mAh / 95% Health',
      'Color': 'Obsidian Black',
      'Screen Size': '6.7 inch LTPO OLED 120Hz'
    },
    seller: {
      id: 'seller-marcus',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      email: 'marcus.v@marketconnect.test',
      phone: '+1 (512) 555-4421',
      location: 'Austin, TX',
      rating: 4.8,
      reviewCount: 19,
      memberSince: 'August 2023',
      verified: true,
      responseRate: '95%',
      responseTime: 'Within an hour'
    },
    featured: false,
    createdAt: '2026-11-18T09:20:00.000Z',
    status: 'active',
    views: 215
  },
  {
    id: 'prod-004',
    title: 'OnePlus 12 5G - 256GB Silky Black (Snapdragon 8 Gen 3)',
    price: 620,
    category: 'Mobiles',
    subcategory: 'Smartphones',
    condition: 'Like New',
    location: 'Houston, TX',
    city: 'Houston',
    state: 'Texas',
    description: 'OnePlus 12 in Silky Black. Includes monstrous 80W SUPERVOOC fast wall charger (charges to 100% in 30 minutes). Hasselblad 4th-Gen camera array.\n\nOnly 3 months old, kept as a secondary phone. Full packaging and original accessories included.',
    images: [
      'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'OnePlus',
      'Model': 'OnePlus 12',
      'RAM': '12GB',
      'Storage': '256GB',
      'Battery': '5400mAh / 99% Health',
      'Color': 'Silky Black',
      'Screen Size': '6.82 inch 2K ProXDR Display'
    },
    seller: {
      id: 'seller-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      email: 'sarah.c@marketconnect.test',
      phone: '+1 (214) 555-0812',
      location: 'Dallas, TX',
      rating: 5.0,
      reviewCount: 64,
      memberSince: 'January 2021',
      verified: true,
      responseRate: '100%',
      responseTime: 'Under 10 mins'
    },
    featured: false,
    createdAt: '2026-11-22T16:45:00.000Z',
    status: 'active',
    views: 180
  },
  {
    id: 'prod-005',
    title: 'Apple MacBook Pro 16" M3 Pro - 36GB RAM / 512GB SSD Space Black',
    price: 2150,
    category: 'Electronics',
    subcategory: 'Laptops',
    condition: 'Used - Excellent',
    location: 'San Francisco, CA',
    city: 'San Francisco',
    state: 'California',
    description: 'Immaculate 16-inch Space Black MacBook Pro with Apple M3 Pro 12-core CPU, 18-core GPU, and upgraded 36GB unified memory.\n\nBattery cycle count: 48 (100% maximum capacity). Kept on desk docking station. Includes original MagSafe 3 braided cable and 140W USB-C power brick.',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Apple',
      'Model': 'MacBook Pro 16" (M3 Pro)',
      'Processor': 'Apple M3 Pro 12-Core',
      'RAM': '36GB Unified Memory',
      'Storage': '512GB PCIe 4.0 SSD',
      'Warranty': 'Active Manufacturer Warranty (AppleCare+ through Nov 2027)'
    },
    seller: {
      id: 'seller-elena',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      email: 'elena.r@marketconnect.test',
      phone: '+1 (415) 555-9011',
      location: 'San Francisco, CA',
      rating: 4.95,
      reviewCount: 42,
      memberSince: 'May 2021',
      verified: true,
      responseRate: '99%',
      responseTime: 'Under 30 mins'
    },
    featured: true,
    createdAt: '2026-11-23T11:00:00.000Z',
    status: 'active',
    views: 612
  },
  {
    id: 'prod-006',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones - Silver',
    price: 240,
    category: 'Electronics',
    subcategory: 'Audio',
    condition: 'Like New',
    location: 'Seattle, WA',
    city: 'Seattle',
    state: 'Washington',
    description: 'Industry-leading noise cancelling wireless headphones. Purchased 4 months ago for international travel, used on two flights.\n\nIncludes original magnetic hardshell carrying case, 3.5mm gold-plated audio cable, airline adapter, and USB-C charging cord.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Sony',
      'Model': 'WH-1000XM5',
      'Processor': 'HD Noise Cancelling Processor QN1 & V1',
      'RAM': 'N/A',
      'Storage': '30 Hours Battery with ANC',
      'Warranty': 'Store Warranty (8 months remaining)'
    },
    seller: {
      id: 'seller-marcus',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      email: 'marcus.v@marketconnect.test',
      phone: '+1 (512) 555-4421',
      location: 'Austin, TX',
      rating: 4.8,
      reviewCount: 19,
      memberSince: 'August 2023',
      verified: true,
      responseRate: '95%',
      responseTime: 'Within an hour'
    },
    featured: false,
    createdAt: '2026-11-19T13:40:00.000Z',
    status: 'active',
    views: 195
  },
  {
    id: 'prod-007',
    title: 'Dell XPS 15 9530 - Core i9, 32GB RAM, 1TB SSD, RTX 4070, 3.5K OLED',
    price: 1850,
    category: 'Electronics',
    subcategory: 'Laptops',
    condition: 'Used - Excellent',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Powerful creative workstation laptop with breathtaking 3.5K OLED touchscreen display. Intel Core i9-13900H and NVIDIA RTX 4070 (8GB).\n\nIdeal for 4K video rendering, CAD, and AAA gaming. Carbon fiber palm rest is spotless.',
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Dell',
      'Model': 'XPS 15 9530',
      'Processor': 'Intel Core i9-13900H (14-Core)',
      'RAM': '32GB DDR5 4800MHz',
      'Storage': '1TB NVMe M.2 SSD',
      'Warranty': 'Active Manufacturer Warranty'
    },
    seller: {
      id: 'seller-alex',
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'alex.rivera@marketconnect.test',
      phone: '+1 (512) 555-0198',
      location: 'Austin, TX',
      rating: 4.9,
      reviewCount: 38,
      memberSince: 'March 2022',
      verified: true,
      responseRate: '98%',
      responseTime: 'Under 15 mins'
    },
    featured: false,
    createdAt: '2026-11-25T15:10:00.000Z',
    status: 'active',
    views: 310
  },
  {
    id: 'prod-008',
    title: '2022 Tesla Model 3 Long Range AWD - Full Self Driving (FSD)',
    price: 29500,
    category: 'Vehicles',
    subcategory: 'Electric Cars',
    condition: 'Used - Excellent',
    location: 'Denver, CO',
    city: 'Denver',
    state: 'Colorado',
    description: 'Single owner 2022 Tesla Model 3 Long Range Dual Motor All-Wheel Drive. Pearl White Multi-Coat exterior with all-black premium interior.\n\nEquipped with paid outright Full Self-Driving capability package (valued at $12,000). Always garaged, charged primarily between 20-80% on level 2 home charger. Brand new Michelin CrossClimate 2 all-season tires installed 2,000 miles ago. Clean title in hand with zero accident history.',
    images: [
      'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Tesla',
      'Model': 'Model 3 Long Range Dual Motor',
      'Manufacturing Year': 2022,
      'Kilometers Driven': '34,500 km (21,400 miles)',
      'Fuel Type': 'Electric',
      'Transmission': 'Automatic (Direct Drive)'
    },
    seller: {
      id: 'seller-elena',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      email: 'elena.r@marketconnect.test',
      phone: '+1 (415) 555-9011',
      location: 'San Francisco, CA',
      rating: 4.95,
      reviewCount: 42,
      memberSince: 'May 2021',
      verified: true,
      responseRate: '99%',
      responseTime: 'Under 30 mins'
    },
    featured: true,
    createdAt: '2026-11-21T08:30:00.000Z',
    status: 'active',
    views: 890
  },
  {
    id: 'prod-009',
    title: '2021 Honda Civic EX Sedan - One Owner, Clean CarFax',
    price: 18900,
    category: 'Vehicles',
    subcategory: 'Sedans',
    condition: 'Used - Excellent',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: '2021 Honda Civic EX in Sonic Gray Pearl with black cloth upholstery. 1.5L Turbocharged 4-cylinder engine offering 38 MPG highway.\n\nFeatures Honda Sensing safety suite, power moonroof, Apple CarPlay / Android Auto, heated front seats, and remote engine start. Full dealer maintenance history records available.',
    images: [
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Honda',
      'Model': 'Civic EX Sedan',
      'Manufacturing Year': 2021,
      'Kilometers Driven': '46,000 km (28,500 miles)',
      'Fuel Type': 'Petrol',
      'Transmission': 'Automatic (CVT)'
    },
    seller: {
      id: 'seller-marcus',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      email: 'marcus.v@marketconnect.test',
      phone: '+1 (512) 555-4421',
      location: 'Austin, TX',
      rating: 4.8,
      reviewCount: 19,
      memberSince: 'August 2023',
      verified: true,
      responseRate: '95%',
      responseTime: 'Within an hour'
    },
    featured: false,
    createdAt: '2026-11-15T12:00:00.000Z',
    status: 'active',
    views: 450
  },
  {
    id: 'prod-010',
    title: '2020 Hyundai Tucson Limited AWD - Panoramic Sunroof, Leather',
    price: 17200,
    category: 'Vehicles',
    subcategory: 'SUVs',
    condition: 'Used - Good',
    location: 'Chicago, IL',
    city: 'Chicago',
    state: 'Illinois',
    description: 'Top-tier Limited trim Hyundai Tucson with HTRAC All-Wheel Drive. Features heated and ventilated leather seats, Infinity premium sound, 360-degree camera, and smart power liftgate.\n\nMinor door ding on passenger rear door, mechanical condition is 100%. Regular oil changes at authorized dealership.',
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Hyundai',
      'Model': 'Tucson Limited AWD',
      'Manufacturing Year': 2020,
      'Kilometers Driven': '68,000 km (42,200 miles)',
      'Fuel Type': 'Petrol',
      'Transmission': 'Automatic'
    },
    seller: {
      id: 'seller-alex',
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'alex.rivera@marketconnect.test',
      phone: '+1 (512) 555-0198',
      location: 'Austin, TX',
      rating: 4.9,
      reviewCount: 38,
      memberSince: 'March 2022',
      verified: true,
      responseRate: '98%',
      responseTime: 'Under 15 mins'
    },
    featured: false,
    createdAt: '2026-11-14T10:15:00.000Z',
    status: 'active',
    views: 320
  },
  {
    id: 'prod-011',
    title: 'Herman Miller Aeron Ergonomic Office Chair - Size B (Fully Loaded)',
    price: 650,
    category: 'Furniture',
    subcategory: 'Office Chairs',
    condition: 'Like New',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Authentic Herman Miller Aeron remastered chair in Mineral with satin aluminum base. Fully optioned with PostureFit SL back support, fully adjustable arms with leather armpads, forward tilt limiter, and hardwood floor quiet-roll casters.\n\nRetail price is over $1,600. Extremely clean and functioning like brand new.',
    images: [
      'https://images.unsplash.com/photo-1580481077195-c3a821a58875?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Material': 'Pellicle 8Z breathable elastomer mesh',
      'Dimensions': '41" H x 27" W x 16.75" D',
      'Color': 'Mineral / Polished Satin',
      'Age': '8 months',
      'Assembly Required': 'No'
    },
    seller: {
      id: 'seller-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      email: 'sarah.c@marketconnect.test',
      phone: '+1 (214) 555-0812',
      location: 'Dallas, TX',
      rating: 5.0,
      reviewCount: 64,
      memberSince: 'January 2021',
      verified: true,
      responseRate: '100%',
      responseTime: 'Under 10 mins'
    },
    featured: true,
    createdAt: '2026-11-23T17:20:00.000Z',
    status: 'active',
    views: 540
  },
  {
    id: 'prod-012',
    title: 'West Elm Mid-Century Expandable Dining Table - Walnut (72" - 92")',
    price: 780,
    category: 'Furniture',
    subcategory: 'Dining Tables',
    condition: 'Used - Excellent',
    location: 'Seattle, WA',
    city: 'Seattle',
    state: 'Washington',
    description: 'Solid FSC-certified eucalyptus wood and acacia veneer in walnut finish with antique bronze finished metal hardware.\n\nSeats 6 comfortably unexpanded, expands via a drop-in center leaf to seat 8-10 people. No water rings or gouges; treated with beeswax conditioner.',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Material': 'Solid FSC-Certified Walnut / Acacia',
      'Dimensions': '72"-92" L x 38" W x 30" H',
      'Color': 'Rich Walnut',
      'Age': '1.5 years',
      'Assembly Required': 'Partially Assembled'
    },
    seller: {
      id: 'seller-elena',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      email: 'elena.r@marketconnect.test',
      phone: '+1 (415) 555-9011',
      location: 'San Francisco, CA',
      rating: 4.95,
      reviewCount: 42,
      memberSince: 'May 2021',
      verified: true,
      responseRate: '99%',
      responseTime: 'Under 30 mins'
    },
    featured: false,
    createdAt: '2026-11-17T14:00:00.000Z',
    status: 'active',
    views: 280
  },
  {
    id: 'prod-013',
    title: 'Scandinavian Modern L-Shaped Sectional Sofa - Charcoal Fabric',
    price: 890,
    category: 'Furniture',
    subcategory: 'Sofas',
    condition: 'Used - Excellent',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Stunning minimalist L-shaped corner sectional sofa with high-density foam cushions and solid oak tapered feet. Pet-free and smoke-free home.\n\nCovers are removable and machine washable. Selling only because we are relocating.',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Material': 'Performance Weave Linen Blend & Solid Oak',
      'Dimensions': '108" W x 64" Chaise Depth x 34" H',
      'Color': 'Charcoal Slate Gray',
      'Age': '1 year',
      'Assembly Required': 'No'
    },
    seller: {
      id: 'seller-alex',
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'alex.rivera@marketconnect.test',
      phone: '+1 (512) 555-0198',
      location: 'Austin, TX',
      rating: 4.9,
      reviewCount: 38,
      memberSince: 'March 2022',
      verified: true,
      responseRate: '98%',
      responseTime: 'Under 15 mins'
    },
    featured: false,
    createdAt: '2026-11-22T08:45:00.000Z',
    status: 'active',
    views: 395
  },
  {
    id: 'prod-014',
    title: 'Tag Heuer Carrera Automatic Chronograph 42mm - Blue Dial',
    price: 3200,
    category: 'Fashion',
    subcategory: 'Luxury Watches',
    condition: 'Used - Excellent',
    location: 'New York, NY',
    city: 'New York',
    state: 'New York',
    description: 'Exquisite Swiss luxury timepiece. Calibre Heuer 02 automatic movement with 80-hour power reserve. Deep blue sunray brushed dial with rhodium plated indexes and stainless steel bracelet.\n\nComes complete with outer box, wooden presentation box, warranty card, instruction manual, and extra links.',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Tag Heuer',
      'Size': '42mm Case Diameter',
      'Material': 'Polished Stainless Steel & Sapphire Crystal',
      'Gender': 'Men',
      'Authenticity': 'Original with Box & Papers'
    },
    seller: {
      id: 'seller-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      email: 'sarah.c@marketconnect.test',
      phone: '+1 (214) 555-0812',
      location: 'Dallas, TX',
      rating: 5.0,
      reviewCount: 64,
      memberSince: 'January 2021',
      verified: true,
      responseRate: '100%',
      responseTime: 'Under 10 mins'
    },
    featured: true,
    createdAt: '2026-11-20T16:15:00.000Z',
    status: 'active',
    views: 512
  },
  {
    id: 'prod-015',
    title: 'Schott NYC Classic Vintage Leather Perfecto Motorcycle Jacket',
    price: 490,
    category: 'Fashion',
    subcategory: 'Jackets & Outerwear',
    condition: 'Used - Good',
    location: 'Chicago, IL',
    city: 'Chicago',
    state: 'Illinois',
    description: 'The definitive American biker jacket hand-cut in Union, New Jersey. Heavyweight full-grain steerhide with asymmetrical brass zip closure and insulated quilted lining.\n\nDeveloped a gorgeous, rich vintage patina. Size 40 (US Medium). Hardware all in 100% working order.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Schott NYC',
      'Size': 'US 40 (Medium)',
      'Material': 'Full-grain Heavy Steerhide Leather',
      'Gender': 'Unisex',
      'Authenticity': 'Vintage Authentic'
    },
    seller: {
      id: 'seller-marcus',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      email: 'marcus.v@marketconnect.test',
      phone: '+1 (512) 555-4421',
      location: 'Austin, TX',
      rating: 4.8,
      reviewCount: 19,
      memberSince: 'August 2023',
      verified: true,
      responseRate: '95%',
      responseTime: 'Within an hour'
    },
    featured: false,
    createdAt: '2026-11-16T11:20:00.000Z',
    status: 'active',
    views: 184
  },
  {
    id: 'prod-016',
    title: 'Downtown Austin Luxury 2-Bedroom High-Rise Condo (Rainey District)',
    price: 485000,
    category: 'Real Estate',
    subcategory: 'Condos & Apartments',
    condition: 'Brand New',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Spectacular 28th-floor corner condo overlooking Lady Bird Lake and downtown Austin skyline. Floor-to-ceiling glass windows, automated motorized shades, European quartz island kitchen, Bosch appliances.\n\nBuilding amenities include 24/7 concierge, infinity rooftop pool, dog park, and private secure 2-car tandem parking with EV charger.',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Property Type': 'Apartment / Condo',
      'Bedrooms': '2 BHK',
      'Bathrooms': '2',
      'Area (sq ft)': '1,320 sq ft',
      'Furnishing': 'Semi-Furnished',
      'Parking': 'Dedicated Garage'
    },
    seller: {
      id: 'seller-elena',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      email: 'elena.r@marketconnect.test',
      phone: '+1 (415) 555-9011',
      location: 'San Francisco, CA',
      rating: 4.95,
      reviewCount: 42,
      memberSince: 'May 2021',
      verified: true,
      responseRate: '99%',
      responseTime: 'Under 30 mins'
    },
    featured: true,
    createdAt: '2026-11-19T09:30:00.000Z',
    status: 'active',
    views: 1240
  },
  {
    id: 'prod-017',
    title: 'Modern Suburban 3-Bedroom Villa with Private Pool & Solar System',
    price: 540000,
    category: 'Real Estate',
    subcategory: 'Single Family Home',
    condition: 'Used - Excellent',
    location: 'Denver, CO',
    city: 'Denver',
    state: 'Colorado',
    description: 'Stunning craftsman architectural home on a 0.35-acre landscaped lot with panoramic Rocky Mountain views. 10.4kW rooftop solar system with Tesla Powerwall backup completely offsets electricity bills.\n\nOpen-concept floor plan, outdoor kitchen pergola, heated salt-water plunge pool, and oversized 2-car attached garage.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Property Type': 'Single Family Home',
      'Bedrooms': '3 BHK',
      'Bathrooms': '2.5',
      'Area (sq ft)': '2,450 sq ft',
      'Furnishing': 'Unfurnished',
      'Parking': 'Dedicated Garage'
    },
    seller: {
      id: 'seller-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      email: 'sarah.c@marketconnect.test',
      phone: '+1 (214) 555-0812',
      location: 'Dallas, TX',
      rating: 5.0,
      reviewCount: 64,
      memberSince: 'January 2021',
      verified: true,
      responseRate: '100%',
      responseTime: 'Under 10 mins'
    },
    featured: false,
    createdAt: '2026-11-21T15:20:00.000Z',
    status: 'active',
    views: 920
  },
  {
    id: 'prod-018',
    title: 'J.R.R. Tolkien Deluxe Hardcover Collector’s Set (The Lord of the Rings & Hobbit)',
    price: 180,
    category: 'Books',
    subcategory: 'Collectibles',
    condition: 'Brand New',
    location: 'Seattle, WA',
    city: 'Seattle',
    state: 'Washington',
    description: 'Factory sealed HarperCollins Deluxe Edition illustrated slipcased box set. Illustrated in full color by Alan Lee with fold-out maps, gilded page edges, and ribbon bookmarks.\n\nA centerpiece collection for any fantasy literature enthusiast or bibliophile.',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Author': 'J.R.R. Tolkien (Illustrated by Alan Lee)',
      'Edition': 'Deluxe Slipcased Illustrated Edition',
      'Binding': 'Hardcover',
      'Language': 'English',
      'Publication Year': 2020
    },
    seller: {
      id: 'seller-marcus',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      email: 'marcus.v@marketconnect.test',
      phone: '+1 (512) 555-4421',
      location: 'Austin, TX',
      rating: 4.8,
      reviewCount: 19,
      memberSince: 'August 2023',
      verified: true,
      responseRate: '95%',
      responseTime: 'Within an hour'
    },
    featured: false,
    createdAt: '2026-11-23T18:00:00.000Z',
    status: 'active',
    views: 145
  },
  {
    id: 'prod-019',
    title: 'Full-Stack React & Node.js MVP Development / UI Design Consulting',
    price: 85,
    category: 'Services',
    subcategory: 'IT & Software',
    condition: 'N/A',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: 'Senior full-stack engineer and product designer with 8+ years experience building scalable SaaS and marketplace web applications.\n\nOffering hourly consulting or fixed-bid milestone development for React, Node.js, Tailwind CSS, REST APIs, and database architecture. 100% 5-star client satisfaction record.',
    images: [
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Service Type': 'React, Node.js, UI/UX Design Consulting',
      'Experience': '8+ Years Professional Experience',
      'Service Location': 'Remote / Online',
      'License / Insured': 'Certified Specialist'
    },
    seller: {
      id: 'seller-alex',
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'alex.rivera@marketconnect.test',
      phone: '+1 (512) 555-0198',
      location: 'Austin, TX',
      rating: 4.9,
      reviewCount: 38,
      memberSince: 'March 2022',
      verified: true,
      responseRate: '98%',
      responseTime: 'Under 15 mins'
    },
    featured: false,
    createdAt: '2026-11-24T09:00:00.000Z',
    status: 'active',
    views: 310
  },
  {
    id: 'prod-020',
    title: 'Sony Alpha 7 IV Full-Frame Mirrorless Camera (Body Only)',
    price: 1850,
    category: 'Electronics',
    subcategory: 'Cameras',
    condition: 'Like New',
    location: 'San Francisco, CA',
    city: 'San Francisco',
    state: 'California',
    description: '33MP full-frame Exmor R back-illuminated CMOS sensor with BIONZ XR processing. Shutter count is only 2,150. 4K 60p 10-bit 4:2:2 video recording capability.\n\nClean sensor, flawless display screen, includes 2 original Sony NP-FZ100 batteries, dual battery dock, strap, and box.',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Sony',
      'Model': 'Alpha 7 IV (ILCE-7M4)',
      'Processor': 'BIONZ XR / 33MP Exmor R CMOS',
      'RAM': 'Dual Card Slots (CFexpress Type A & SD)',
      'Storage': 'N/A (Uses SD/CFexpress)',
      'Warranty': 'Store Warranty'
    },
    seller: {
      id: 'seller-elena',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      email: 'elena.r@marketconnect.test',
      phone: '+1 (415) 555-9011',
      location: 'San Francisco, CA',
      rating: 4.95,
      reviewCount: 42,
      memberSince: 'May 2021',
      verified: true,
      responseRate: '99%',
      responseTime: 'Under 30 mins'
    },
    featured: true,
    createdAt: '2026-11-25T11:40:00.000Z',
    status: 'active',
    views: 470
  },
  {
    id: 'prod-021',
    title: 'Yamaha MT-07 Naked Sport Motorcycle (ABS, Akrapovic Exhaust)',
    price: 6400,
    category: 'Vehicles',
    subcategory: 'Motorcycles',
    condition: 'Used - Excellent',
    location: 'Austin, TX',
    city: 'Austin',
    state: 'Texas',
    description: '2021 Yamaha MT-07 in Storm Fluo livery. 689cc CP2 liquid-cooled inline twin engine famed for its punchy linear torque.\n\nFitted with full titanium Akrapovic racing exhaust, R&G tail tidy, and frame sliders. Kept in climate-controlled garage. Title clean in hand.',
    images: [
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Yamaha',
      'Model': 'MT-07 (FZ-07)',
      'Manufacturing Year': 2021,
      'Kilometers Driven': '9,200 km (5,700 miles)',
      'Fuel Type': 'Petrol',
      'Transmission': 'Manual (6-Speed)'
    },
    seller: {
      id: 'seller-marcus',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      email: 'marcus.v@marketconnect.test',
      phone: '+1 (512) 555-4421',
      location: 'Austin, TX',
      rating: 4.8,
      reviewCount: 19,
      memberSince: 'August 2023',
      verified: true,
      responseRate: '95%',
      responseTime: 'Within an hour'
    },
    featured: false,
    createdAt: '2026-11-20T13:10:00.000Z',
    status: 'active',
    views: 388
  },
  {
    id: 'prod-022',
    title: 'Canon EOS R6 Mark II Mirrorless Camera + 24-105mm F4 L IS USM Kit',
    price: 2490,
    category: 'Electronics',
    subcategory: 'Cameras',
    condition: 'Like New',
    location: 'Dallas, TX',
    city: 'Dallas',
    state: 'Texas',
    description: 'Purchased for a corporate event and barely used since. 24.2 MP full frame sensor, up to 40 fps electronic shutter, 6K oversampled 4K 60p without crop.\n\nPaired with the professional red-ring 24-105mm F4 L-series zoom lens with image stabilization. Includes UV filter, hood, battery, charger and original boxes.',
    images: [
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: {
      'Brand': 'Canon',
      'Model': 'EOS R6 Mark II',
      'Processor': 'DIGIC X / 24.2MP CMOS',
      'RAM': 'Dual UHS-II SD Slots',
      'Storage': 'N/A',
      'Warranty': 'Active Manufacturer Warranty (6 months)'
    },
    seller: {
      id: 'seller-sarah',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      email: 'sarah.c@marketconnect.test',
      phone: '+1 (214) 555-0812',
      location: 'Dallas, TX',
      rating: 5.0,
      reviewCount: 64,
      memberSince: 'January 2021',
      verified: true,
      responseRate: '100%',
      responseTime: 'Under 10 mins'
    },
    featured: false,
    createdAt: '2026-11-26T08:15:00.000Z',
    status: 'active',
    views: 290
  }
];

export const INITIAL_USERS = [
  {
    id: 'user-current',
    name: 'Sachin Verma',
    email: 'user@marketconnect.com',
    phone: '+1 (512) 488-2910',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    location: 'Austin, TX',
    role: 'user', // Can act as both buyer and seller
    memberSince: 'April 2023',
    bio: 'Tech enthusiast, occasional vintage furniture restorer, and verified buyer/seller on MarketConnect.',
    rating: 4.9,
    reviewCount: 22,
    verified: true
  },
  {
    id: 'user-admin',
    name: 'Admin Supervisor',
    email: 'admin@marketconnect.com',
    phone: '+1 (800) 555-0199',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    location: 'San Francisco, CA',
    role: 'admin',
    memberSince: 'January 2020',
    bio: 'Platform trust & safety administrator for MarketConnect.',
    rating: 5.0,
    reviewCount: 150,
    verified: true
  }
];

export const INITIAL_ENQUIRIES = [
  {
    id: 'enq-001',
    productId: 'prod-001',
    productTitle: 'Apple iPhone 15 Pro Max - 256GB Natural Titanium (Unlocked)',
    productPrice: 980,
    productImage: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80',
    buyer: {
      id: 'user-current',
      name: 'Sachin Verma',
      email: 'user@marketconnect.com',
      phone: '+1 (512) 488-2910'
    },
    seller: {
      id: 'seller-alex',
      name: 'Alex Rivera',
      email: 'alex.rivera@marketconnect.test'
    },
    type: 'sent', // from perspective of current user
    message: 'Hi Alex, I am very interested in this iPhone 15 Pro Max. Are you available for an in-person meetup around The Domain in North Austin this Saturday? Also, does it have AppleCare warranty remaining?',
    createdAt: '2026-11-26T14:30:00.000Z',
    status: 'responded',
    response: 'Hi Sachin, thanks for reaching out! Yes, I can meet at The Domain on Saturday morning around 11 AM near Starbucks. Yes, standard Apple warranty is active until March.'
  },
  {
    id: 'enq-002',
    productId: 'prod-008',
    productTitle: '2022 Tesla Model 3 Long Range AWD - Full Self Driving (FSD)',
    productPrice: 29500,
    productImage: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=400&q=80',
    buyer: {
      id: 'user-current',
      name: 'Sachin Verma',
      email: 'user@marketconnect.com',
      phone: '+1 (512) 488-2910'
    },
    seller: {
      id: 'seller-elena',
      name: 'Elena Rostova',
      email: 'elena.r@marketconnect.test'
    },
    type: 'sent',
    message: 'Hello Elena, could you clarify whether the FSD is transferable to the next buyer account? And are the service records from Tesla available?',
    createdAt: '2026-11-25T19:15:00.000Z',
    status: 'pending',
    response: null
  },
  {
    id: 'enq-003',
    productId: 'prod-007',
    productTitle: 'Dell XPS 15 9530 - Core i9, 32GB RAM, 1TB SSD, RTX 4070, 3.5K OLED',
    productPrice: 1850,
    productImage: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80',
    buyer: {
      id: 'buyer-jordan',
      name: 'Jordan Miller',
      email: 'jordan.m@example.com',
      phone: '+1 (512) 789-3321'
    },
    seller: {
      id: 'user-current', // user is seller here
      name: 'Sachin Verma',
      email: 'user@marketconnect.com'
    },
    type: 'received', // from perspective of current user
    message: 'Hello! Would you consider $1,750 cash if I pick it up tomorrow afternoon? I am in South Congress.',
    createdAt: '2026-11-27T11:00:00.000Z',
    status: 'pending',
    response: null
  },
  {
    id: 'enq-004',
    productId: 'prod-011',
    productTitle: 'Herman Miller Aeron Ergonomic Office Chair - Size B',
    productPrice: 650,
    productImage: 'https://images.unsplash.com/photo-1580481077195-c3a821a58875?auto=format&fit=crop&w=400&q=80',
    buyer: {
      id: 'buyer-claire',
      name: 'Claire Dupont',
      email: 'claire.d@example.com',
      phone: '+1 (512) 670-9944'
    },
    seller: {
      id: 'user-current',
      name: 'Sachin Verma',
      email: 'user@marketconnect.com'
    },
    type: 'received',
    message: 'Hi there, is the Aeron chair still available? Can you confirm if all tilt locks function without squeaks?',
    createdAt: '2026-11-26T09:45:00.000Z',
    status: 'responded',
    response: 'Hello Claire! Yes, it is available. The forward and back tilt mechanisms were thoroughly inspected and work completely smooth and silent.'
  }
];

export const INITIAL_REPORTS = [
  {
    id: 'rep-001',
    listingId: 'prod-003',
    listingTitle: 'Google Pixel 8 Pro - 128GB Obsidian Black',
    reportedBy: 'user-safety@marketconnect.test',
    reason: 'Suspiciously low price / possible counterfeit',
    status: 'investigating',
    date: '2026-11-27T16:20:00.000Z',
    notes: 'Seller provided invoice proof, verifying IMEI.'
  },
  {
    id: 'rep-002',
    listingId: 'prod-010',
    listingTitle: '2020 Hyundai Tucson Limited AWD',
    reportedBy: 'buyer-carl@example.com',
    reason: 'Duplicate listing detected across multiple cities',
    status: 'resolved',
    date: '2026-11-25T11:10:00.000Z',
    notes: 'Seller mistakenly created two ads. Duplicate closed.'
  }
];
