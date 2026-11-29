require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Listing = require('../models/Listing');

const seedRemaining = async () => {
  try {
    await connectDB();
    const categories = await Category.find();
    const catMap = {};
    categories.forEach((c) => {
      catMap[c.name.toLowerCase()] = c._id;
    });

    const userMap = {};
    const users = await User.find();
    users.forEach((u) => {
      userMap[u.email.toLowerCase()] = u._id;
    });

    const defaultUserId = users[0]._id;

    // Additional listings to reach 22+ items
    const extraListings = [
      {
        userId: userMap['marcus.v@marketconnect.test'] || defaultUserId,
        title: 'Google Pixel 8 Pro - 128GB Obsidian Black (Tensor G3)',
        price: 680,
        category: catMap['mobiles'],
        categoryName: 'Mobiles',
        subcategory: 'Smartphones',
        condition: 'Used - Excellent',
        location: 'Austin, TX',
        city: 'Austin',
        state: 'Texas',
        description: 'Excellent condition Google Pixel 8 Pro. Features Google Tensor G3 chip, amazing camera processing, temperature sensor, and pure Android experience.\n\nScreen has zero scratches. Includes original box.',
        images: [
          'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Google',
          'Model': 'Pixel 8 Pro',
          'RAM': '12GB',
          'Storage': '128GB',
          'Battery': '5050mAh / 95% Health',
          'Color': 'Obsidian Black',
          'Screen Size': '6.7 inch LTPO OLED 120Hz',
        },
        featured: false,
        status: 'active',
        views: 215,
      },
      {
        userId: userMap['sarah.c@marketconnect.test'] || defaultUserId,
        title: 'OnePlus 12 5G - 256GB Silky Black (Snapdragon 8 Gen 3)',
        price: 620,
        category: catMap['mobiles'],
        categoryName: 'Mobiles',
        subcategory: 'Smartphones',
        condition: 'Like New',
        location: 'Houston, TX',
        city: 'Houston',
        state: 'Texas',
        description: 'OnePlus 12 in Silky Black. Includes monstrous 80W SUPERVOOC fast wall charger. Hasselblad 4th-Gen camera array.',
        images: [
          'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'OnePlus',
          'Model': 'OnePlus 12',
          'RAM': '12GB',
          'Storage': '256GB',
          'Battery': '5400mAh / 99% Health',
          'Color': 'Silky Black',
          'Screen Size': '6.82 inch 2K ProXDR Display',
        },
        featured: false,
        status: 'active',
        views: 180,
      },
      {
        userId: userMap['alex.rivera@marketconnect.test'] || defaultUserId,
        title: 'Dell XPS 15 9530 - Core i9, 32GB RAM, 1TB SSD, RTX 4070, 3.5K OLED',
        price: 1850,
        category: catMap['electronics'],
        categoryName: 'Electronics',
        subcategory: 'Laptops',
        condition: 'Used - Excellent',
        location: 'Austin, TX',
        city: 'Austin',
        state: 'Texas',
        description: 'Powerful creative workstation laptop with breathtaking 3.5K OLED touchscreen display. Intel Core i9-13900H and NVIDIA RTX 4070.',
        images: [
          'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Dell',
          'Model': 'XPS 15 9530',
          'Processor': 'Intel Core i9-13900H (14-Core)',
          'RAM': '32GB DDR5 4800MHz',
          'Storage': '1TB NVMe M.2 SSD',
          'Warranty': 'Active Manufacturer Warranty',
        },
        featured: false,
        status: 'active',
        views: 310,
      },
      {
        userId: userMap['marcus.v@marketconnect.test'] || defaultUserId,
        title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones - Silver',
        price: 240,
        category: catMap['electronics'],
        categoryName: 'Electronics',
        subcategory: 'Audio',
        condition: 'Like New',
        location: 'Seattle, WA',
        city: 'Seattle',
        state: 'Washington',
        description: 'Industry-leading noise cancelling wireless headphones. Includes original magnetic hardshell carrying case, 3.5mm audio cable.',
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Sony',
          'Model': 'WH-1000XM5',
          'Processor': 'HD Noise Cancelling Processor QN1 & V1',
          'RAM': 'N/A',
          'Storage': '30 Hours Battery with ANC',
          'Warranty': 'Store Warranty (8 months remaining)',
        },
        featured: false,
        status: 'active',
        views: 195,
      },
      {
        userId: userMap['marcus.v@marketconnect.test'] || defaultUserId,
        title: '2021 Honda Civic EX Sedan - One Owner, Clean CarFax',
        price: 18900,
        category: catMap['vehicles'],
        categoryName: 'Vehicles',
        subcategory: 'Sedans',
        condition: 'Used - Excellent',
        location: 'Austin, TX',
        city: 'Austin',
        state: 'Texas',
        description: '2021 Honda Civic EX in Sonic Gray Pearl with black cloth upholstery. 1.5L Turbocharged 4-cylinder engine offering 38 MPG highway.',
        images: [
          'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Honda',
          'Model': 'Civic EX Sedan',
          'Manufacturing Year': '2021',
          'Kilometers Driven': '46,000 km',
          'Fuel Type': 'Petrol',
          'Transmission': 'Automatic (CVT)',
        },
        featured: false,
        status: 'active',
        views: 450,
      },
      {
        userId: userMap['alex.rivera@marketconnect.test'] || defaultUserId,
        title: '2020 Hyundai Tucson Limited AWD - Panoramic Sunroof, Leather',
        price: 17200,
        category: catMap['vehicles'],
        categoryName: 'Vehicles',
        subcategory: 'SUVs',
        condition: 'Used - Good',
        location: 'Chicago, IL',
        city: 'Chicago',
        state: 'Illinois',
        description: 'Top-tier Limited trim Hyundai Tucson with HTRAC All-Wheel Drive. Heated and ventilated leather seats, Infinity sound, 360 camera.',
        images: [
          'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Hyundai',
          'Model': 'Tucson Limited AWD',
          'Manufacturing Year': '2020',
          'Kilometers Driven': '68,000 km',
          'Fuel Type': 'Petrol',
          'Transmission': 'Automatic',
        },
        featured: false,
        status: 'active',
        views: 320,
      },
      {
        userId: userMap['elena.r@marketconnect.test'] || defaultUserId,
        title: 'West Elm Mid-Century Expandable Dining Table - Walnut (72" - 92")',
        price: 780,
        category: catMap['furniture'],
        categoryName: 'Furniture',
        subcategory: 'Dining Tables',
        condition: 'Used - Excellent',
        location: 'Seattle, WA',
        city: 'Seattle',
        state: 'Washington',
        description: 'Solid FSC-certified eucalyptus wood and acacia veneer in walnut finish with antique bronze finished metal hardware.',
        images: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Material': 'Solid FSC-Certified Walnut / Acacia',
          'Dimensions': '72"-92" L x 38" W x 30" H',
          'Color': 'Rich Walnut',
          'Age': '1.5 years',
          'Assembly Required': 'Partially Assembled',
        },
        featured: false,
        status: 'active',
        views: 280,
      },
      {
        userId: userMap['alex.rivera@marketconnect.test'] || defaultUserId,
        title: 'Scandinavian Modern L-Shaped Sectional Sofa - Charcoal Fabric',
        price: 890,
        category: catMap['furniture'],
        categoryName: 'Furniture',
        subcategory: 'Sofas',
        condition: 'Used - Excellent',
        location: 'Austin, TX',
        city: 'Austin',
        state: 'Texas',
        description: 'Stunning minimalist L-shaped corner sectional sofa with high-density foam cushions and solid oak tapered feet.',
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Material': 'Performance Weave Linen Blend & Solid Oak',
          'Dimensions': '108" W x 64" Chaise Depth x 34" H',
          'Color': 'Charcoal Slate Gray',
          'Age': '1 year',
          'Assembly Required': 'No',
        },
        featured: false,
        status: 'active',
        views: 395,
      },
      {
        userId: userMap['marcus.v@marketconnect.test'] || defaultUserId,
        title: 'Schott NYC Classic Vintage Leather Perfecto Motorcycle Jacket',
        price: 490,
        category: catMap['fashion'],
        categoryName: 'Fashion',
        subcategory: 'Jackets & Outerwear',
        condition: 'Used - Good',
        location: 'Chicago, IL',
        city: 'Chicago',
        state: 'Illinois',
        description: 'The definitive American biker jacket hand-cut in Union, New Jersey. Heavyweight full-grain steerhide with asymmetrical brass zip closure.',
        images: [
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Schott NYC',
          'Size': 'US 40 (Medium)',
          'Material': 'Full-grain Heavy Steerhide Leather',
          'Gender': 'Unisex',
          'Authenticity': 'Vintage Authentic',
        },
        featured: false,
        status: 'active',
        views: 184,
      },
      {
        userId: userMap['sarah.c@marketconnect.test'] || defaultUserId,
        title: 'Modern Suburban 3-Bedroom Villa with Private Pool & Solar System',
        price: 540000,
        category: catMap['real estate'],
        categoryName: 'Real Estate',
        subcategory: 'Single Family Home',
        condition: 'Used - Excellent',
        location: 'Denver, CO',
        city: 'Denver',
        state: 'Colorado',
        description: 'Stunning craftsman architectural home on a 0.35-acre landscaped lot with panoramic Rocky Mountain views. 10.4kW rooftop solar system.',
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Property Type': 'Single Family Home',
          'Bedrooms': '3 BHK',
          'Bathrooms': '2.5',
          'Area (sq ft)': '2,450 sq ft',
          'Furnishing': 'Unfurnished',
          'Parking': 'Dedicated Garage',
        },
        featured: false,
        status: 'active',
        views: 920,
      },
      {
        userId: userMap['marcus.v@marketconnect.test'] || defaultUserId,
        title: 'J.R.R. Tolkien Deluxe Hardcover Collector’s Set (Lord of the Rings & Hobbit)',
        price: 180,
        category: catMap['books'],
        categoryName: 'Books',
        subcategory: 'Collectibles',
        condition: 'Brand New',
        location: 'Seattle, WA',
        city: 'Seattle',
        state: 'Washington',
        description: 'Factory sealed HarperCollins Deluxe Edition illustrated slipcased box set. Illustrated in full color by Alan Lee with fold-out maps.',
        images: [
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Author': 'J.R.R. Tolkien',
          'Edition': 'Deluxe Slipcased Illustrated Edition',
          'Binding': 'Hardcover',
          'Language': 'English',
          'Publication Year': '2020',
        },
        featured: false,
        status: 'active',
        views: 145,
      },
      {
        userId: userMap['elena.r@marketconnect.test'] || defaultUserId,
        title: 'Sony Alpha 7 IV Full-Frame Mirrorless Camera (Body Only)',
        price: 1850,
        category: catMap['electronics'],
        categoryName: 'Electronics',
        subcategory: 'Cameras',
        condition: 'Like New',
        location: 'San Francisco, CA',
        city: 'San Francisco',
        state: 'California',
        description: '33MP full-frame Exmor R back-illuminated CMOS sensor with BIONZ XR processing. Shutter count is only 2,150. 4K 60p video recording.',
        images: [
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Sony',
          'Model': 'Alpha 7 IV (ILCE-7M4)',
          'Processor': 'BIONZ XR / 33MP Exmor R CMOS',
          'RAM': 'Dual Card Slots',
          'Storage': 'SD / CFexpress',
          'Warranty': 'Store Warranty',
        },
        featured: true,
        status: 'active',
        views: 470,
      },
      {
        userId: userMap['marcus.v@marketconnect.test'] || defaultUserId,
        title: 'Yamaha MT-07 Naked Sport Motorcycle (ABS, Akrapovic Exhaust)',
        price: 6400,
        category: catMap['vehicles'],
        categoryName: 'Vehicles',
        subcategory: 'Motorcycles',
        condition: 'Used - Excellent',
        location: 'Austin, TX',
        city: 'Austin',
        state: 'Texas',
        description: '2021 Yamaha MT-07 in Storm Fluo livery. 689cc CP2 liquid-cooled inline twin engine famed for its punchy linear torque.',
        images: [
          'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Yamaha',
          'Model': 'MT-07 (FZ-07)',
          'Manufacturing Year': '2021',
          'Kilometers Driven': '9,200 km',
          'Fuel Type': 'Petrol',
          'Transmission': 'Manual (6-Speed)',
        },
        featured: false,
        status: 'active',
        views: 388,
      },
      {
        userId: userMap['sarah.c@marketconnect.test'] || defaultUserId,
        title: 'Canon EOS R6 Mark II Mirrorless Camera + 24-105mm F4 L IS USM Kit',
        price: 2490,
        category: catMap['electronics'],
        categoryName: 'Electronics',
        subcategory: 'Cameras',
        condition: 'Like New',
        location: 'Dallas, TX',
        city: 'Dallas',
        state: 'Texas',
        description: 'Purchased for a corporate event and barely used since. 24.2 MP full frame sensor, 6K oversampled 4K 60p without crop.',
        images: [
          'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80',
        ],
        specifications: {
          'Brand': 'Canon',
          'Model': 'EOS R6 Mark II',
          'Processor': 'DIGIC X / 24.2MP CMOS',
          'RAM': 'Dual UHS-II SD Slots',
          'Storage': 'SD Card',
          'Warranty': 'Active Manufacturer Warranty (6 months)',
        },
        featured: false,
        status: 'active',
        views: 290,
      },
    ];

    for (const item of extraListings) {
      const exists = await Listing.findOne({ title: item.title });
      if (!exists) {
        await Listing.create(item);
        console.log(`+ Added listing: ${item.title}`);
      }
    }

    const totalNow = await Listing.countDocuments();
    console.log(`✓ Total advertisements in database: ${totalNow}`);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding extra listings:', err);
    process.exit(1);
  }
};

seedRemaining();
