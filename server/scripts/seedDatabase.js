require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

// Models
const User = require('../models/User');
const Category = require('../models/Category');
const Listing = require('../models/Listing');
const Enquiry = require('../models/Enquiry');
const Report = require('../models/Report');
const Favorite = require('../models/Favorite');

const SEED_CATEGORIES = [
  {
    name: 'Mobiles',
    slug: 'mobiles',
    icon: 'Smartphone',
    description: 'Smartphones, feature phones, tablets, and mobile accessories',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Brand', type: 'text', placeholder: 'e.g. Apple, Samsung' },
      { key: 'Model', label: 'Model', type: 'text', placeholder: 'e.g. iPhone 15 Pro, Galaxy S24' },
      { key: 'RAM', label: 'RAM', type: 'select', options: ['4GB', '6GB', '8GB', '12GB', '16GB', '24GB'] },
      { key: 'Storage', label: 'Internal Storage', type: 'select', options: ['64GB', '128GB', '256GB', '512GB', '1TB'] },
      { key: 'Battery', label: 'Battery Capacity / Health', type: 'text', placeholder: 'e.g. 4500mAh / 98% Health' },
      { key: 'Color', label: 'Color', type: 'text', placeholder: 'e.g. Titanium Blue, Phantom Black' },
      { key: 'Screen Size', label: 'Display Size', type: 'text', placeholder: 'e.g. 6.7 inch OLED' },
    ],
  },
  {
    name: 'Electronics',
    slug: 'electronics',
    icon: 'Laptop',
    description: 'Laptops, desktop PCs, cameras, audio gear, and gaming consoles',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Brand', type: 'text', placeholder: 'e.g. Apple, Sony, Dell' },
      { key: 'Model', label: 'Model / Variant', type: 'text', placeholder: 'e.g. MacBook Pro M3, WH-1000XM5' },
      { key: 'Processor', label: 'Processor / Chipset', type: 'text', placeholder: 'e.g. Apple M3 Pro, Intel Core i7' },
      { key: 'RAM', label: 'Memory (RAM)', type: 'select', options: ['8GB', '16GB', '32GB', '64GB'] },
      { key: 'Storage', label: 'Storage Drive', type: 'text', placeholder: 'e.g. 1TB NVMe SSD' },
      { key: 'Warranty', label: 'Warranty Status', type: 'select', options: ['Active Manufacturer Warranty', 'Store Warranty', 'Expired', 'None'] },
    ],
  },
  {
    name: 'Vehicles',
    slug: 'vehicles',
    icon: 'Car',
    description: 'Sedans, SUVs, electric vehicles, motorbikes, and commercial rides',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Make / Brand', type: 'text', placeholder: 'e.g. Honda, Tesla, Toyota' },
      { key: 'Model', label: 'Model', type: 'text', placeholder: 'e.g. Civic EX, Model 3 Long Range' },
      { key: 'Manufacturing Year', label: 'Manufacturing Year', type: 'number', placeholder: 'e.g. 2022' },
      { key: 'Kilometers Driven', label: 'Kilometers Driven (Mileage)', type: 'text', placeholder: 'e.g. 24,000 km' },
      { key: 'Fuel Type', label: 'Fuel Type', type: 'select', options: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'] },
      { key: 'Transmission', label: 'Transmission', type: 'select', options: ['Automatic', 'Manual', 'Dual-Clutch'] },
    ],
  },
  {
    name: 'Furniture',
    slug: 'furniture',
    icon: 'Armchair',
    description: 'Home & office furniture, living room sets, dining tables, ergonomic chairs',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Material', label: 'Primary Material', type: 'text', placeholder: 'e.g. Solid White Oak, Walnut, Leather' },
      { key: 'Dimensions', label: 'Dimensions (LxWxH)', type: 'text', placeholder: 'e.g. 72" x 36" x 30"' },
      { key: 'Color', label: 'Color / Finish', type: 'text', placeholder: 'e.g. Natural Oak, Charcoal Gray' },
      { key: 'Age', label: 'Item Age', type: 'text', placeholder: 'e.g. 1 year, 6 months' },
      { key: 'Assembly Required', label: 'Assembly Required', type: 'select', options: ['Yes', 'No', 'Partially Assembled'] },
    ],
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    icon: 'Shirt',
    description: 'Designer apparel, luxury watches, sneakers, vintage wear, and accessories',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Brand', label: 'Brand / Label', type: 'text', placeholder: 'e.g. Tag Heuer, Schott NYC, Nike' },
      { key: 'Size', label: 'Size', type: 'text', placeholder: 'e.g. M, L, US 10.5, 42mm' },
      { key: 'Material', label: 'Material', type: 'text', placeholder: 'e.g. Full-grain Cowhide, Stainless Steel' },
      { key: 'Gender', label: 'Department', type: 'select', options: ['Men', 'Women', 'Unisex'] },
      { key: 'Authenticity', label: 'Authenticity Guarantee', type: 'select', options: ['Original with Box & Papers', 'Original Verified', 'Vintage Authentic'] },
    ],
  },
  {
    name: 'Real Estate',
    slug: 'real-estate',
    icon: 'Home',
    description: 'Apartments for rent & sale, suburban homes, studio lofts, and commercial spaces',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Property Type', label: 'Property Type', type: 'select', options: ['Apartment / Condo', 'Single Family Home', 'Townhouse', 'Studio Loft', 'Commercial'] },
      { key: 'Bedrooms', label: 'Bedrooms', type: 'select', options: ['1 BHK / Studio', '2 BHK', '3 BHK', '4+ BHK'] },
      { key: 'Bathrooms', label: 'Bathrooms', type: 'select', options: ['1', '2', '2.5', '3+'] },
      { key: 'Area (sq ft)', label: 'Total Area', type: 'text', placeholder: 'e.g. 1,250 sq ft' },
      { key: 'Furnishing', label: 'Furnishing State', type: 'select', options: ['Fully Furnished', 'Semi-Furnished', 'Unfurnished'] },
      { key: 'Parking', label: 'Parking Spaces', type: 'select', options: ['Dedicated Garage', 'Covered Spot', 'Street Parking', 'None'] },
    ],
  },
  {
    name: 'Books',
    slug: 'books',
    icon: 'BookOpen',
    description: 'Rare first editions, textbooks, box sets, comics, and graphic novels',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Author', label: 'Author', type: 'text', placeholder: 'e.g. J.R.R. Tolkien, Frank Herbert' },
      { key: 'Edition', label: 'Edition / Volume', type: 'text', placeholder: 'e.g. 50th Anniversary Collector’s Edition' },
      { key: 'Binding', label: 'Binding Format', type: 'select', options: ['Hardcover', 'Paperback', 'Leather-bound', 'Box Set'] },
      { key: 'Language', label: 'Language', type: 'text', placeholder: 'e.g. English' },
      { key: 'Publication Year', label: 'Year Published', type: 'number', placeholder: 'e.g. 2020' },
    ],
  },
  {
    name: 'Services',
    slug: 'services',
    icon: 'Wrench',
    description: 'Expert home improvement, automotive repairs, IT & software consulting, tutoring',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    specFields: [
      { key: 'Service Type', label: 'Service Category', type: 'text', placeholder: 'e.g. UI/UX Consulting, Solar Electric' },
      { key: 'Experience', label: 'Years of Experience', type: 'text', placeholder: 'e.g. 8+ Years Certified' },
      { key: 'Service Location', label: 'Availability', type: 'select', options: ['At Client Location', 'Remote / Online', 'At Workshop / Office'] },
      { key: 'License / Insured', label: 'Licensed & Insured', type: 'select', options: ['Fully Licensed & Bonded', 'Certified Specialist', 'Independent Contractor'] },
    ],
  },
];

const seedData = async () => {
  try {
    await connectDB();
    console.log('--- Commencing Database Seeding for MarketConnect ---');

    // 1. Seed Categories (Avoid duplicates)
    const categoryMap = {};
    for (const cat of SEED_CATEGORIES) {
      let existing = await Category.findOne({ name: cat.name });
      if (!existing) {
        existing = await Category.create(cat);
        console.log(`+ Category created: ${cat.name}`);
      } else {
        // Update spec fields if needed
        existing.specFields = cat.specFields;
        existing.icon = cat.icon;
        await existing.save();
        console.log(`= Category updated: ${cat.name}`);
      }
      categoryMap[cat.name] = existing._id;
    }

    // 2. Seed Users
    // A. Regular Buyer & Seller User
    let regularUser = await User.findOne({ email: 'user@marketconnect.com' });
    if (!regularUser) {
      regularUser = await User.create({
        name: 'Sachin Verma',
        email: 'user@marketconnect.com',
        password: 'password123',
        phone: '+1 (512) 488-2910',
        city: 'Austin',
        state: 'Texas',
        role: 'user',
        profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        bio: 'Tech enthusiast, vintage furniture restorer, and active buyer/seller.',
        rating: 4.9,
        reviewCount: 22,
        verified: true,
      });
      console.log('+ Regular User seeded: user@marketconnect.com (password: password123)');
    }

    // B. Admin Supervisor
    let adminUser = await User.findOne({ email: process.env.ADMIN_EMAIL || 'admin@marketconnect.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: process.env.ADMIN_NAME || 'Admin Supervisor',
        email: process.env.ADMIN_EMAIL || 'admin@marketconnect.com',
        password: process.env.ADMIN_PASSWORD || 'adminpass123',
        phone: '+1 (800) 555-0199',
        city: 'San Francisco',
        state: 'California',
        role: 'admin',
        profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
        bio: 'Platform trust & safety administrator for MarketConnect.',
        rating: 5.0,
        reviewCount: 150,
        verified: true,
      });
      console.log('+ Admin User seeded: admin@marketconnect.com (password: adminpass123)');
    }

    // C. Additional Sellers for realistic marketplace
    let sellerAlex = await User.findOne({ email: 'alex.rivera@marketconnect.test' });
    if (!sellerAlex) {
      sellerAlex = await User.create({
        name: 'Alex Rivera',
        email: 'alex.rivera@marketconnect.test',
        password: 'password123',
        phone: '+1 (512) 555-0198',
        city: 'Austin',
        state: 'Texas',
        role: 'user',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        bio: 'Apple certified technician and audio gear hobbyist.',
        rating: 4.9,
        reviewCount: 38,
        verified: true,
      });
    }

    let sellerSarah = await User.findOne({ email: 'sarah.c@marketconnect.test' });
    if (!sellerSarah) {
      sellerSarah = await User.create({
        name: 'Sarah Chen',
        email: 'sarah.c@marketconnect.test',
        password: 'password123',
        phone: '+1 (214) 555-0812',
        city: 'Dallas',
        state: 'Texas',
        role: 'user',
        profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
        bio: 'Designer, photographer, and luxury timepiece collector.',
        rating: 5.0,
        reviewCount: 64,
        verified: true,
      });
    }

    let sellerElena = await User.findOne({ email: 'elena.r@marketconnect.test' });
    if (!sellerElena) {
      sellerElena = await User.create({
        name: 'Elena Rostova',
        email: 'elena.r@marketconnect.test',
        password: 'password123',
        phone: '+1 (415) 555-9011',
        city: 'San Francisco',
        state: 'California',
        role: 'user',
        profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        bio: 'Electric vehicle enthusiast and interior designer.',
        rating: 4.95,
        reviewCount: 42,
        verified: true,
      });
    }

    // 3. Seed Sample Classified Listings
    const existingListingsCount = await Listing.countDocuments();
    if (existingListingsCount === 0) {
      const sampleListings = [
        {
          userId: sellerAlex._id,
          title: 'Apple iPhone 15 Pro Max - 256GB Natural Titanium (Unlocked)',
          price: 980,
          category: categoryMap['Mobiles'],
          categoryName: 'Mobiles',
          subcategory: 'Smartphones',
          condition: 'Like New',
          location: 'Austin, TX',
          city: 'Austin',
          state: 'Texas',
          description: 'Pristine condition iPhone 15 Pro Max in Natural Titanium. Battery health is at an outstanding 99%. Used with a Spigen rugged case and tempered glass screen protector from day one. Includes original USB-C braided cable, original box, and an extra magnetic wireless charger.\n\nFactory unlocked for all carriers (Verizon, AT&T, T-Mobile, International). Zero scratches, dents, or signs of wear.',
          images: [
            'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Brand': 'Apple',
            'Model': 'iPhone 15 Pro Max',
            'RAM': '8GB',
            'Storage': '256GB',
            'Battery': '4422mAh / 99% Health',
            'Color': 'Natural Titanium',
            'Screen Size': '6.7 inch Super Retina XDR OLED 120Hz',
          },
          featured: true,
          status: 'active',
          views: 342,
        },
        {
          userId: sellerSarah._id,
          title: 'Samsung Galaxy S24 Ultra - 512GB Titanium Black (AI Enabled)',
          price: 1040,
          category: categoryMap['Mobiles'],
          categoryName: 'Mobiles',
          subcategory: 'Smartphones',
          condition: 'Brand New',
          location: 'Dallas, TX',
          city: 'Dallas',
          state: 'Texas',
          description: 'Brand new, sealed in original factory box. Samsung Galaxy S24 Ultra with Snapdragon 8 Gen 3 for Galaxy, built-in S Pen, and 200MP quad-telephoto optical zoom system.\n\nComes with standard 1-year Samsung warranty. Factory unlocked.',
          images: [
            'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Brand': 'Samsung',
            'Model': 'Galaxy S24 Ultra',
            'RAM': '12GB',
            'Storage': '512GB',
            'Battery': '5000mAh / 100% Health (New)',
            'Color': 'Titanium Black',
            'Screen Size': '6.8 inch Dynamic AMOLED 2X 120Hz',
          },
          featured: true,
          status: 'active',
          views: 489,
        },
        {
          userId: sellerElena._id,
          title: 'Apple MacBook Pro 16" M3 Pro - 36GB RAM / 512GB SSD Space Black',
          price: 2150,
          category: categoryMap['Electronics'],
          categoryName: 'Electronics',
          subcategory: 'Laptops',
          condition: 'Used - Excellent',
          location: 'San Francisco, CA',
          city: 'San Francisco',
          state: 'California',
          description: 'Immaculate 16-inch Space Black MacBook Pro with Apple M3 Pro 12-core CPU, 18-core GPU, and upgraded 36GB unified memory.\n\nBattery cycle count: 48 (100% maximum capacity). Kept on desk docking station. Includes original MagSafe 3 braided cable and 140W USB-C power brick.',
          images: [
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Brand': 'Apple',
            'Model': 'MacBook Pro 16" (M3 Pro)',
            'Processor': 'Apple M3 Pro 12-Core',
            'RAM': '36GB Unified Memory',
            'Storage': '512GB PCIe 4.0 SSD',
            'Warranty': 'Active Manufacturer Warranty',
          },
          featured: true,
          status: 'active',
          views: 612,
        },
        {
          userId: sellerElena._id,
          title: '2022 Tesla Model 3 Long Range AWD - Full Self Driving (FSD)',
          price: 29500,
          category: categoryMap['Vehicles'],
          categoryName: 'Vehicles',
          subcategory: 'Electric Cars',
          condition: 'Used - Excellent',
          location: 'Denver, CO',
          city: 'Denver',
          state: 'Colorado',
          description: 'Single owner 2022 Tesla Model 3 Long Range Dual Motor All-Wheel Drive. Pearl White Multi-Coat exterior with all-black premium interior.\n\nEquipped with paid outright Full Self-Driving capability package (valued at $12,000). Always garaged, charged primarily between 20-80% on level 2 home charger.',
          images: [
            'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Brand': 'Tesla',
            'Model': 'Model 3 Long Range Dual Motor',
            'Manufacturing Year': '2022',
            'Kilometers Driven': '34,500 km',
            'Fuel Type': 'Electric',
            'Transmission': 'Automatic',
          },
          featured: true,
          status: 'active',
          views: 890,
        },
        {
          userId: regularUser._id,
          title: 'Herman Miller Aeron Ergonomic Office Chair - Size B (Fully Loaded)',
          price: 650,
          category: categoryMap['Furniture'],
          categoryName: 'Furniture',
          subcategory: 'Office Chairs',
          condition: 'Like New',
          location: 'Austin, TX',
          city: 'Austin',
          state: 'Texas',
          description: 'Authentic Herman Miller Aeron remastered chair in Mineral with satin aluminum base. Fully optioned with PostureFit SL back support, fully adjustable arms with leather armpads, forward tilt limiter, and hardwood floor quiet-roll casters.',
          images: [
            'https://images.unsplash.com/photo-1580481077195-c3a821a58875?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Material': 'Pellicle 8Z breathable elastomer mesh',
            'Dimensions': '41" H x 27" W x 16.75" D',
            'Color': 'Mineral / Polished Satin',
            'Age': '8 months',
            'Assembly Required': 'No',
          },
          featured: true,
          status: 'active',
          views: 540,
        },
        {
          userId: sellerSarah._id,
          title: 'Tag Heuer Carrera Automatic Chronograph 42mm - Blue Dial',
          price: 3200,
          category: categoryMap['Fashion'],
          categoryName: 'Fashion',
          subcategory: 'Luxury Watches',
          condition: 'Used - Excellent',
          location: 'New York, NY',
          city: 'New York',
          state: 'New York',
          description: 'Exquisite Swiss luxury timepiece. Calibre Heuer 02 automatic movement with 80-hour power reserve. Deep blue sunray brushed dial with rhodium plated indexes and stainless steel bracelet.',
          images: [
            'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Brand': 'Tag Heuer',
            'Size': '42mm Case Diameter',
            'Material': 'Polished Stainless Steel & Sapphire Crystal',
            'Gender': 'Men',
            'Authenticity': 'Original with Box & Papers',
          },
          featured: true,
          status: 'active',
          views: 512,
        },
        {
          userId: sellerElena._id,
          title: 'Downtown Austin Luxury 2-Bedroom High-Rise Condo (Rainey District)',
          price: 485000,
          category: categoryMap['Real Estate'],
          categoryName: 'Real Estate',
          subcategory: 'Condos & Apartments',
          condition: 'Brand New',
          location: 'Austin, TX',
          city: 'Austin',
          state: 'Texas',
          description: 'Spectacular 28th-floor corner condo overlooking Lady Bird Lake and downtown Austin skyline. Floor-to-ceiling glass windows, automated motorized shades, European quartz island kitchen, Bosch appliances.',
          images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Property Type': 'Apartment / Condo',
            'Bedrooms': '2 BHK',
            'Bathrooms': '2',
            'Area (sq ft)': '1,320 sq ft',
            'Furnishing': 'Semi-Furnished',
            'Parking': 'Dedicated Garage',
          },
          featured: true,
          status: 'active',
          views: 1240,
        },
        {
          userId: regularUser._id,
          title: 'Full-Stack React & Node.js MVP Development / UI Design Consulting',
          price: 85,
          category: categoryMap['Services'],
          categoryName: 'Services',
          subcategory: 'IT & Software',
          condition: 'N/A',
          location: 'Austin, TX',
          city: 'Austin',
          state: 'Texas',
          description: 'Senior full-stack engineer and product designer with 8+ years experience building scalable SaaS and marketplace web applications.\n\nOffering hourly consulting or fixed-bid milestone development for React, Node.js, Tailwind CSS, REST APIs, and database architecture.',
          images: [
            'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80',
          ],
          specifications: {
            'Service Type': 'React, Node.js, UI/UX Design Consulting',
            'Experience': '8+ Years Professional Experience',
            'Service Location': 'Remote / Online',
            'License / Insured': 'Certified Specialist',
          },
          featured: false,
          status: 'active',
          views: 310,
        },
      ];

      const inserted = await Listing.insertMany(sampleListings);
      console.log(`+ Seeded ${inserted.length} classified advertisements.`);

      // 4. Seed initial favorite
      await Favorite.create({
        userId: regularUser._id,
        listingId: inserted[0]._id,
      });
      console.log('+ Seeded sample favorite.');

      // 5. Seed initial enquiry
      await Enquiry.create({
        listingId: inserted[0]._id,
        buyerId: regularUser._id,
        sellerId: sellerAlex._id,
        message: 'Hi Alex, is the iPhone 15 Pro Max still available? Would you accept $950 cash meetup?',
        status: 'responded',
        responseMessage: 'Hi Sachin! Yes, it is still available. $950 works for me if we can meet at The Domain on Saturday.',
        respondedAt: new Date(),
      });
      console.log('+ Seeded sample enquiry.');

      // 6. Seed initial report
      await Report.create({
        listingId: inserted[1]._id,
        reportedBy: regularUser._id,
        reason: 'Price verification check',
        description: 'Verifying warranty coverage details.',
        status: 'pending',
      });
      console.log('+ Seeded sample report.');
    }

    console.log('✓ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seeding:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedData();
}

module.exports = seedData;
