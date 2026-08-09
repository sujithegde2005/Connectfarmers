import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting ConnectFarmer database seeding...');

  // Clear existing data
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.farmerDocument.deleteMany();
  await prisma.farmerProfile.deleteMany();
  await prisma.customerProfile.deleteMany();
  await prisma.address.deleteMany();
  await prisma.oldUrlRedirect.deleteMany();
  await prisma.user.deleteMany();

  const commonPasswordHash = await bcrypt.hash('Password123!', 10);

  // 1. Create Admin User
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@connectfarmer.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPassword123!';
  const adminPasswordHash = await bcrypt.hash(adminPassword, 10);

  const adminUser = await prisma.user.create({
    data: {
      email: adminEmail,
      passwordHash: adminPasswordHash,
      fullName: 'ConnectFarmer Platform Administrator',
      phone: '+91 9876543210',
      role: 'ADMIN',
      isVerified: true,
    },
  });
  console.log(`✅ Admin created: ${adminUser.email}`);

  // 2. Create Categories
  const categoriesData = [
    { name: 'Fruits & Vegetables', slug: 'fruits-vegetables', icon: '🥬', description: 'Freshly harvested fruits and vegetables directly from local farms.' },
    { name: 'Fruits', slug: 'fruits', icon: '🍎', description: 'Sun-ripened organic fruits packed with natural vitamins.' },
    { name: 'Vegetables', slug: 'vegetables', icon: '🥕', description: 'Chemical-free fresh farm vegetables.' },
    { name: 'Dairy Products', slug: 'dairy-products', icon: '🥛', description: 'Pure A2 milk, ghee, paneer, and natural butter.' },
    { name: 'Grocery', slug: 'grocery', icon: '🌾', description: 'Essential staple grains, unpolished rice, and flours.' },
    { name: 'Spices & Herbs', slug: 'spices-herbs', icon: '🌶️', description: 'Aromatic single-origin spices from Western Ghats.' },
    { name: 'Millets', slug: 'millets', icon: '🌾', description: 'Nutrient-rich ancient Indian grains like Ragi, Foxtail & Bajra.' },
    { name: 'Pulses & Dals', slug: 'pulses-dals', icon: '🫘', description: 'Unpolished traditional unrefined lentils.' },
    { name: 'Dry Fruits', slug: 'dry-fruits', icon: '🥜', description: 'Organic cashews, almonds, and dried farm figs.' },
    { name: 'Honey', slug: 'honey', icon: '🍯', description: 'Raw, unpasteurized forest and farm flower honey.' },
    { name: 'Jams & Squashes', slug: 'jams-squashes', icon: '🫙', description: 'Artisanal fruit preserves made without preservatives.' },
    { name: 'Beverages', slug: 'beverages', icon: '☕', description: 'Single-estate Coorg coffee, Wayanad tea, and herbal infusions.' },
    { name: 'Jackfruit Products', slug: 'jackfruit-products', icon: '🍈', description: 'Jackfruit chips, raw flour, preserves, and papads.' },
    { name: 'Papads', slug: 'papads', icon: '🍘', description: 'Hand-rolled sun-dried papads and vadams.' },
    { name: 'Forest Products', slug: 'forest-products', icon: '🌿', description: 'Wild honey, bamboo shoot, and herbal forest produce.' },
    { name: 'Handmade / Artisan Products', slug: 'handmade-artisan', icon: '🧺', description: 'Handcrafted terracotta, coconut shell crafts, and natural soaps.' },
    { name: 'Other Farm Products', slug: 'other-farm-products', icon: '🌻', description: 'Natural compost, wood-pressed oils, and seeds.' },
  ];

  const categoryMap = new Map<string, string>();
  for (let i = 0; i < categoriesData.length; i++) {
    const cat = categoriesData[i];
    const createdCat = await prisma.category.create({
      data: {
        ...cat,
        sortOrder: i,
        imageUrl: `https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80`,
      },
    });
    categoryMap.set(cat.slug, createdCat.id);
  }
  console.log(`✅ ${categoriesData.length} categories created`);

  // 3. Create 10 Farmers
  const farmersList = [
    {
      fullName: 'Ravi Kumar',
      email: 'ravi.organic@connectfarmer.com',
      farmName: 'Ravi Organic Farm',
      slug: 'ravi-organic-farm',
      story: 'Growing naturally produced spices, cardamom, black pepper, and raw honey in the lush hills of Coorg for over 18 years.',
      farmingPractices: '100% Certified Organic, Jeevamrutha soil enrichment, Zero Chemical Pesticides, Rainwater harvesting.',
      farmingType: 'Organic & Biodynamic',
      locationState: 'Karnataka',
      district: 'Coorg',
      village: 'Madikeri',
      fullAddress: 'Post Box 12, Near Abbey Falls Road, Madikeri, Coorg, Karnataka - 571201',
      pincode: '571201',
      profileImage: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=80',
        'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1000&q=80',
      ],
    },
    {
      fullName: 'Lakshmi Amma',
      email: 'lakshmi.wayanad@connectfarmer.com',
      farmName: 'Green Valley Spices & Tea',
      slug: 'green-valley-spices-tea',
      story: 'Traditional family-owned estate producing single-estate CTC & orthodox tea leaves, clove, and wild forest honey.',
      farmingPractices: 'Natural farming, Shade-grown plantation, Zero Synthetic Fertilizers.',
      farmingType: 'Natural Farming',
      locationState: 'Kerala',
      district: 'Wayanad',
      village: 'Kalpetta',
      fullAddress: 'Green Valley Estate, Meppadi Road, Wayanad, Kerala - 673121',
      pincode: '673121',
      profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=1000&q=80',
      ],
    },
    {
      fullName: 'Suresh Patil',
      email: 'suresh.patil@connectfarmer.com',
      farmName: 'Sahyadri Organic Orchard',
      slug: 'sahyadri-organic-orchard',
      story: 'Passionate Alphonso mango and jackfruit grower cultivating indigenous fruit varieties in coastal Maharashtra.',
      farmingPractices: 'Gau-Adharit Krishi (Cow-based natural farming), Drip Irrigation, Mulching.',
      farmingType: 'Subhash Palekar Natural Farming',
      locationState: 'Maharashtra',
      district: 'Ratnagiri',
      village: 'Devgad',
      fullAddress: 'Gat No 142, Devgad Coastal Road, Ratnagiri, Maharashtra - 416613',
      pincode: '416613',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1592417817098-8f3d6eb19757?w=1000&q=80',
      ],
    },
    {
      fullName: 'Mani Gounder',
      email: 'mani.millets@connectfarmer.com',
      farmName: 'Kongu Traditional Millets',
      slug: 'kongu-traditional-millets',
      story: 'Pioneer in rain-fed ancient millet farming including Ragi, Kodo, Barnyard, and Foxtail millets.',
      farmingPractices: 'Rainfed Dryland Agriculture, Traditional Seed Saving, Natural Pest Controls.',
      farmingType: 'Traditional Heritage Farming',
      locationState: 'Tamil Nadu',
      district: 'Erode',
      village: 'Perundurai',
      fullAddress: '45 Millet Farm Road, Perundurai, Erode, Tamil Nadu - 638052',
      pincode: '638052',
      profileImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=1000&q=80',
      ],
    },
    {
      fullName: 'Anita Gowda',
      email: 'anita.gowda@connectfarmer.com',
      farmName: 'Mandya Sugarcane & Jaggery Works',
      slug: 'mandya-sugarcane-jaggery',
      story: 'Handcrafting pure chemical-free organic jaggery powder and jaggery blocks from sugarcane grown along Cauvery basin.',
      farmingPractices: 'Organic Sugarcane cultivation, Wood-fired boiling without clarifyers.',
      farmingType: 'Organic Processing',
      locationState: 'Karnataka',
      district: 'Mandya',
      village: 'Srirangapatna',
      fullAddress: 'Cauvery River Bank Road, Mandya, Karnataka - 571438',
      pincode: '571438',
      profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1000&q=80',
      ],
    },
    {
      fullName: 'Ganesh Bhatt',
      email: 'ganesh.bhatt@connectfarmer.com',
      farmName: 'Malnad Heritage Products',
      slug: 'malnad-heritage-products',
      story: 'Specializing in raw jackfruit chips, kokum butter, wild honey, and sun-dried papads from Shimoga.',
      farmingPractices: 'Agroforestry, Permaculture, Solar drying.',
      farmingType: 'Permaculture',
      locationState: 'Karnataka',
      district: 'Shimoga',
      village: 'Thirthahalli',
      fullAddress: 'Main Road, Thirthahalli, Shimoga, Karnataka - 577432',
      pincode: '577432',
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=80',
      ],
    },
    {
      fullName: 'Mathew Thomas',
      email: 'mathew.thomas@connectfarmer.com',
      farmName: 'Highrange Spice Garden',
      slug: 'highrange-spice-garden',
      story: 'Third generation spice cultivators producing high-curcumin Lakadong turmeric and Malabar black pepper.',
      farmingPractices: 'Organic certified, Soil conservation, Organic mulching.',
      farmingType: 'Organic Certified',
      locationState: 'Kerala',
      district: 'Idukki',
      village: 'Kattappana',
      fullAddress: 'Cardamom Hill Reserve Road, Idukki, Kerala - 685508',
      pincode: '685508',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1000&q=80',
      ],
    },
    {
      fullName: 'Savita Deshmukh',
      email: 'savita.deshmukh@connectfarmer.com',
      farmName: 'Godavari Natural Pulses',
      slug: 'godavari-natural-pulses',
      story: 'Women-led collective growing unpolished Tur Dal, Chana Dal, and native Gir cow ghee.',
      farmingPractices: 'Natural farming, Gir cow A2 dairy management.',
      farmingType: 'A2 Natural Farming',
      locationState: 'Maharashtra',
      district: 'Nashik',
      village: 'Niphad',
      fullAddress: 'Godavari Valley Farms, Niphad, Nashik, Maharashtra - 422303',
      pincode: '422303',
      profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=1000&q=80',
      ],
    },
    {
      fullName: 'Karthik Raja',
      email: 'karthik.raja@connectfarmer.com',
      farmName: 'Nilgiri Organic Honey & Herbs',
      slug: 'nilgiri-organic-honey-herbs',
      story: 'Sustainably harvesting forest honey and cultivating medicinal herbs high up in the Nilgiri hills.',
      farmingPractices: 'Sustainable Wild Crafting & Organic Herb Gardens.',
      farmingType: 'Wildcrafting & Organic',
      locationState: 'Tamil Nadu',
      district: 'Nilgiris',
      village: 'Coonoor',
      fullAddress: 'Upper Coonoor Estate Road, Nilgiris, Tamil Nadu - 643101',
      pincode: '643101',
      profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=1000&q=80',
      ],
    },
    {
      fullName: 'Basavarajappa H',
      email: 'basava.farm@connectfarmer.com',
      farmName: 'Kaveri Native Rice & Grains',
      slug: 'kaveri-native-rice-grains',
      story: 'Preserving heirloom Indian rice varieties like Rajamudi, Mysuru Mallige, and Black Rice.',
      farmingPractices: 'SRI (System of Rice Intensification), Organic Manure.',
      farmingType: 'Heirloom Organic Rice',
      locationState: 'Karnataka',
      district: 'Mysuru',
      village: 'Nanjangud',
      fullAddress: 'Kaveri Delta Road, Nanjangud, Mysuru, Karnataka - 571301',
      pincode: '571301',
      profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
      farmImages: [
        'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1000&q=80',
      ],
    },
  ];

  const farmerProfiles = [];
  for (const f of farmersList) {
    const user = await prisma.user.create({
      data: {
        email: f.email,
        passwordHash: commonPasswordHash,
        fullName: f.fullName,
        phone: '+91 9' + Math.floor(100000000 + Math.random() * 900000000),
        role: 'FARMER',
        isVerified: true,
      },
    });

    const profile = await prisma.farmerProfile.create({
      data: {
        userId: user.id,
        farmName: f.farmName,
        slug: f.slug,
        story: f.story,
        farmingPractices: f.farmingPractices,
        farmingType: f.farmingType,
        profileImage: f.profileImage,
        farmImages: JSON.stringify(f.farmImages),
        locationState: f.locationState,
        district: f.district,
        village: f.village,
        fullAddress: f.fullAddress,
        pincode: f.pincode,
        status: 'APPROVED',
      },
    });
    farmerProfiles.push(profile);
  }
  console.log(`✅ 10 Farmer accounts and profiles created`);

  // 4. Create Products & Variants
  const productsData = [
    {
      name: 'Organic Coorg Forest Honey',
      slug: 'organic-coorg-forest-honey',
      categorySlug: 'honey',
      farmerIndex: 0,
      price: 450,
      discountPrice: 420,
      unit: '500g',
      stockQuantity: 45,
      isOrganic: true,
      isFeatured: true,
      description: 'Raw, unheated wild forest honey sustainably harvested from deep Coorg forests. Rich in natural enzymes and antioxidants.',
      tags: ['raw honey', 'organic', 'coorg', 'forest honey', 'natural sweetener'],
      images: [
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80',
        'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=80',
      ],
      variants: [
        { variantName: '250g Glass Jar', price: 240, discountPrice: 220, stockQuantity: 30 },
        { variantName: '500g Glass Jar', price: 450, discountPrice: 420, stockQuantity: 45 },
        { variantName: '1kg Eco Pack', price: 850, discountPrice: 790, stockQuantity: 20 },
      ],
    },
    {
      name: 'Coorg Black Pepper Whole (Malabar Special)',
      slug: 'coorg-black-pepper-whole',
      categorySlug: 'spices-herbs',
      farmerIndex: 0,
      price: 320,
      discountPrice: 290,
      unit: '250g',
      stockQuantity: 60,
      isOrganic: true,
      isFeatured: true,
      description: 'Sun-dried bold black pepper corns grown under teak canopy. High piperine content with intense aroma.',
      tags: ['black pepper', 'spices', 'coorg', 'whole spices'],
      images: [
        'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=800&q=80',
      ],
      variants: [
        { variantName: '250g Pack', price: 320, discountPrice: 290, stockQuantity: 60 },
        { variantName: '500g Pack', price: 620, discountPrice: 560, stockQuantity: 40 },
      ],
    },
    {
      name: 'Organic Green Cardamom Pods (8mm+)',
      slug: 'organic-green-cardamom-pods',
      categorySlug: 'spices-herbs',
      farmerIndex: 0,
      price: 680,
      discountPrice: 650,
      unit: '100g',
      stockQuantity: 25,
      isOrganic: true,
      isFeatured: false,
      description: 'Jumbo 8mm green cardamom pods full of essential oils. Hand-picked from Coorg plantations.',
      tags: ['cardamom', 'elaichi', 'spices'],
      images: [
        'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'Single Estate Orthodox Black Tea',
      slug: 'single-estate-black-tea',
      categorySlug: 'beverages',
      farmerIndex: 1,
      price: 280,
      discountPrice: 250,
      unit: '250g',
      stockQuantity: 80,
      isOrganic: true,
      isFeatured: true,
      description: 'Hand-plucked whole leaf black tea from misty Wayanad hills. Rich amber liquor with floral notes.',
      tags: ['tea', 'black tea', 'wayanad', 'orthodox tea'],
      images: [
        'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'Organic Whole Cloves (Laung)',
      slug: 'organic-whole-cloves',
      categorySlug: 'spices-herbs',
      farmerIndex: 1,
      price: 220,
      discountPrice: 199,
      unit: '100g',
      stockQuantity: 50,
      isOrganic: true,
      isFeatured: false,
      description: 'Aromatic hand-selected whole cloves with high oil content.',
      tags: ['clove', 'laung', 'spices'],
      images: [
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'Devgad Ratnagiri Alphonso Mangoes (GI Tagged)',
      slug: 'devgad-ratnagiri-alphonso-mangoes',
      categorySlug: 'fruits',
      farmerIndex: 2,
      price: 1200,
      discountPrice: 1050,
      unit: '1 Dozen (approx 2.8kg)',
      stockQuantity: 35,
      isOrganic: false,
      isFeatured: true,
      description: 'Authentic Devgad Alphonso mangoes, naturally tree-ripened in grass. Unbeatable saffron color and sweet aroma.',
      tags: ['alphonso mango', 'devgad', 'ratnagiri', 'fruits', 'mangoes'],
      images: [
        'https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'Crispy Salted Jackfruit Chips',
      slug: 'crispy-salted-jackfruit-chips',
      categorySlug: 'jackfruit-products',
      farmerIndex: 2,
      price: 180,
      discountPrice: 165,
      unit: '250g',
      stockQuantity: 100,
      isOrganic: true,
      isFeatured: true,
      description: 'Traditional Konkan jackfruit chips fried in pure cold-pressed coconut oil and lightly salted.',
      tags: ['jackfruit chips', 'snacks', 'konkan', 'coconut oil'],
      images: [
        'https://images.unsplash.com/photo-1621996346565-e3d5d6281270?w=800&q=80',
      ],
      variants: [
        { variantName: '250g Pack', price: 180, discountPrice: 165, stockQuantity: 100 },
        { variantName: '500g Value Pack', price: 340, discountPrice: 310, stockQuantity: 50 },
      ],
    },
    {
      name: 'Finger Millet (Ragi Whole)',
      slug: 'finger-millet-ragi-whole',
      categorySlug: 'millets',
      farmerIndex: 3,
      price: 80,
      discountPrice: 75,
      unit: '1kg',
      stockQuantity: 200,
      isOrganic: true,
      isFeatured: true,
      description: 'Traditional nutrient-dense Ragi grain grown in rainfed Tamil Nadu drylands. Excellent for porridge and roti.',
      tags: ['ragi', 'millets', 'gluten free', 'calcium rich'],
      images: [
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80',
      ],
      variants: [
        { variantName: '1kg Bag', price: 80, discountPrice: 75, stockQuantity: 200 },
        { variantName: '5kg Value Bag', price: 380, discountPrice: 350, stockQuantity: 50 },
      ],
    },
    {
      name: 'Organic Foxtail Millet (Navane / Thinai)',
      slug: 'organic-foxtail-millet',
      categorySlug: 'millets',
      farmerIndex: 3,
      price: 110,
      discountPrice: 99,
      unit: '1kg',
      stockQuantity: 150,
      isOrganic: true,
      isFeatured: false,
      description: 'Unpolished Foxtail millet rich in dietary fiber and low glycemic index.',
      tags: ['foxtail millet', 'navane', 'thinai', 'millets'],
      images: [
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'Chemical-Free Organic Jaggery Powder',
      slug: 'chemical-free-jaggery-powder',
      categorySlug: 'grocery',
      farmerIndex: 4,
      price: 130,
      discountPrice: 115,
      unit: '1kg',
      stockQuantity: 120,
      isOrganic: true,
      isFeatured: true,
      description: 'Pure Mandya sugarcane jaggery powder processed without lime or synthetic chemicals. Rich in iron.',
      tags: ['jaggery', 'mandya', 'organic sugar', 'natural sweetener'],
      images: [
        'https://images.unsplash.com/photo-1610450949065-2f22e847c20c?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'High Curcumin Lakadong Turmeric Powder',
      slug: 'lakadong-turmeric-powder',
      categorySlug: 'spices-herbs',
      farmerIndex: 6,
      price: 260,
      discountPrice: 235,
      unit: '250g',
      stockQuantity: 70,
      isOrganic: true,
      isFeatured: true,
      description: 'Vibrant golden turmeric powder with >7% natural curcumin content. Powerful immunity builder.',
      tags: ['turmeric', 'haldi', 'curcumin', 'organic spices'],
      images: [
        'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80',
      ],
      variants: [],
    },
    {
      name: 'A2 Vedic Bilona Gir Cow Ghee',
      slug: 'a2-vedic-bilona-gir-cow-ghee',
      categorySlug: 'dairy-products',
      farmerIndex: 7,
      price: 1450,
      discountPrice: 1350,
      unit: '500ml Glass Jar',
      stockQuantity: 40,
      isOrganic: true,
      isFeatured: true,
      description: 'Pure golden A2 ghee prepared using traditional wooden Bilona method from free-range Gir cow curd.',
      tags: ['a2 ghee', 'gir cow ghee', 'bilona ghee', 'dairy'],
      images: [
        'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=800&q=80',
      ],
      variants: [
        { variantName: '250ml Glass Jar', price: 780, discountPrice: 720, stockQuantity: 30 },
        { variantName: '500ml Glass Jar', price: 1450, discountPrice: 1350, stockQuantity: 40 },
        { variantName: '1 Litre Glass Jar', price: 2750, discountPrice: 2550, stockQuantity: 15 },
      ],
    },
    {
      name: 'Organic Rajamudi Heirloom Rice',
      slug: 'organic-rajamudi-heirloom-rice',
      categorySlug: 'grocery',
      farmerIndex: 9,
      price: 140,
      discountPrice: 125,
      unit: '1kg',
      stockQuantity: 140,
      isOrganic: true,
      isFeatured: true,
      description: 'Royal unpolished red-streaked heirloom rice historically favored by Mysuru Wodeyar royalty.',
      tags: ['rajamudi rice', 'heirloom rice', 'red rice', 'mysuru'],
      images: [
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80',
      ],
      variants: [
        { variantName: '1kg Eco Bag', price: 140, discountPrice: 125, stockQuantity: 140 },
        { variantName: '5kg Eco Bag', price: 680, discountPrice: 610, stockQuantity: 40 },
      ],
    },
  ];

  for (const p of productsData) {
    const categoryId = categoryMap.get(p.categorySlug);
    const farmer = farmerProfiles[p.farmerIndex];

    if (!categoryId || !farmer) continue;

    const createdProduct = await prisma.product.create({
      data: {
        farmerId: farmer.id,
        categoryId: categoryId,
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price,
        discountPrice: p.discountPrice,
        unit: p.unit,
        stockQuantity: p.stockQuantity,
        tags: JSON.stringify(p.tags),
        isOrganic: p.isOrganic,
        isFeatured: p.isFeatured,
        status: 'APPROVED',
        seoTitle: `${p.name} - Direct from ${farmer.farmName}`,
        seoDescription: p.description.slice(0, 150),
        images: {
          create: p.images.map((url, idx) => ({
            url,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        },
        variants: {
          create: p.variants.map((v) => ({
            variantName: v.variantName,
            price: v.price,
            discountPrice: v.discountPrice,
            stockQuantity: v.stockQuantity,
            sku: `${p.slug}-${v.variantName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
          })),
        },
      },
    });
    console.log(`📦 Product created: ${createdProduct.name}`);
  }

  // 5. Create 10 Customer Users with Addresses
  const customersList = [
    { name: 'Ananya Rao', email: 'ananya.rao@example.com', city: 'Bengaluru', state: 'Karnataka' },
    { name: 'Vikram Hegde', email: 'vikram.hegde@example.com', city: 'Mangaluru', state: 'Karnataka' },
    { name: 'Priya Nair', email: 'priya.nair@example.com', city: 'Kochi', state: 'Kerala' },
    { name: 'Karthik Subbaraj', email: 'karthik.s@example.com', city: 'Chennai', state: 'Tamil Nadu' },
    { name: 'Rohit Kulkarni', email: 'rohit.k@example.com', city: 'Pune', state: 'Maharashtra' },
  ];

  for (const c of customersList) {
    await prisma.user.create({
      data: {
        email: c.email,
        passwordHash: commonPasswordHash,
        fullName: c.name,
        phone: '+91 98' + Math.floor(10000000 + Math.random() * 90000000),
        role: 'CUSTOMER',
        isVerified: true,
        customerProfile: {
          create: {
            bio: 'Passionate about organic and local farm-fresh food.',
          },
        },
        addresses: {
          create: {
            fullName: c.name,
            phone: '+91 9876543210',
            street: '102 Green Acres Apartment, 4th Main Road',
            city: c.city,
            state: c.state,
            pincode: '560001',
            country: 'India',
            isDefault: true,
          },
        },
      },
    });
  }
  console.log(`✅ Customers created with addresses`);

  // 6. Create Legacy ConnectFarmer 301 URL Redirect Mappings
  const oldUrlRedirects = [
    { sourcePath: '/product.php?id=1', targetPath: '/products/organic-coorg-forest-honey' },
    { sourcePath: '/product.php?id=2', targetPath: '/products/coorg-black-pepper-whole' },
    { sourcePath: '/product.php?id=3', targetPath: '/products/a2-vedic-bilona-gir-cow-ghee' },
    { sourcePath: '/farmer.php?id=1', targetPath: '/farmers/ravi-organic-farm' },
    { sourcePath: '/farmer.php?id=2', targetPath: '/farmers/green-valley-spices-tea' },
  ];

  for (const red of oldUrlRedirects) {
    await prisma.oldUrlRedirect.create({
      data: red,
    });
  }
  console.log(`✅ Legacy ConnectFarmer 301 URL redirect mappings created`);

  console.log('🎉 ConnectFarmer database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
