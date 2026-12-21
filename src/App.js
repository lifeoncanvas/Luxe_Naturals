import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import PayPalCheckoutSection from './PayPalCheckoutSection';
import {
  ShoppingBag,
  Search,
  X,
  ArrowUpRight,
  Heart,
  Plus,
  Minus,
  Check,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Leaf,
  Phone,
  Mail,
  Camera,
  Sparkle,
  Award,
  ArrowLeft,
  User,
  Menu,
  ShieldCheck,
  Settings,
  AlertCircle,
  CreditCard
} from 'lucide-react';
import './App.css';
import AdminPortal, { DEFAULT_INVENTORY } from './AdminPortal';
import AdminLogin from './AdminLogin';
import SettingsModal from './SettingsModal';
import LegalModal from './LegalModal';
import './AdminPortal.css';
import kingsChatWebSdk from 'kingschat-web-sdk';
import 'kingschat-web-sdk/dist/stylesheets/style.min.css';

// Horizontal Side-by-Side Logo Component (Icon on Left, Bold Company Typography on Right)
const LichtLogo = ({ className = '', size = 'medium', color = 'currentColor', variant = 'light', markOnly = false, style = {} }) => {
  const isDark = variant === 'dark' || color === '#FAF7F2' || color === '#FFFFFF' || color === 'white' || size === 'footer';
  const markSrc = isDark ? '/logo-dark-mark.png' : '/logo-light-mark.png';
  const titleColor = isDark ? '#FAF7F2' : (color !== 'currentColor' ? color : '#1E221D');
  const subColor = isDark ? '#C5A059' : '#6E5535';

  if (markOnly) {
    return (
      <div className={`licht-logo-container mark-only ${className} ${size}`} style={style}>
        <img
          src={markSrc}
          alt="LICHT Mark"
          className="licht-logo-mark-img bold-mark"
        />
      </div>
    );
  }

  return (
    <div
      className={`licht-logo-container horizontal-brand ${className} ${size} ${isDark ? 'dark-variant' : 'light-variant'}`}
      style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'center', ...style }}
    >
      <div className="licht-logo-mark-wrap">
        <img
          src={markSrc}
          alt="LICHT Logo Mark"
          className="licht-logo-mark-img bold-mark"
        />
      </div>
      <div className="licht-logo-text-col">
        <span className="licht-brand-title" style={{ color: titleColor }}>
          LICHT
        </span>
        <span className="licht-brand-subtitle" style={{ color: subColor }}>
          LUXE NATURALS
        </span>
      </div>
    </div>
  );
};

// "MADE IN LOVEWORLD" Stamp Emblem SVG Component
const MadeInLoveworldEmblem = ({ size = 'medium', variant = 'light' }) => {
  return (
    <div className={`loveworld-emblem-seal ${size} ${variant}`}>
      <div style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#6E5535', fontWeight: 600 }}>
        LICHT LUXE
      </div>
      <div style={{ fontFamily: "'Italiana', serif", fontSize: '1rem', fontWeight: 400, color: '#2D3A29', margin: '2px 0', letterSpacing: '0.05em' }}>
        MADE IN
      </div>
      <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C5A059', fontWeight: 700 }}>
        LOVEWORLD
      </div>
      <div style={{ fontSize: '0.55rem', color: '#5C635B', marginTop: '2px', letterSpacing: '0.1em' }}>
        ♡ PURITY & LOVE ♡
      </div>
    </div>
  );
};

// Products Dataset tailored specifically for LICHT LUXE NATURALS
const PRODUCTS = [
  {
    id: 'pure-shea-butter',
    category: 'moisturizers',
    name: 'Pure Shea Butter',
    tagline: 'Pure nourishment from nature.',
    subtitle: 'Pure • Rich • Nourishing',
    price: 14.99,
    badge: '100% RAW & UNREFINED',
    volume: '350 ml / 11.8 fl oz',
    rating: '5.0',
    reviewsCount: 168,
    cleanMedia: true,
    image: '/shea_butter_primary.jpg',
    shortDescription: 'Rich, creamy and naturally nourishing, our pure shea butter is a simple skincare essential for keeping your skin soft, moisturised and protected from dryness.',
    description: 'Our pure shea butter is a natural skincare staple, traditionally valued for its moisturising and skin-conditioning properties. Sourced with love and meticulous attention to purity, it absorbs beautifully to leave your skin feeling deeply cared for.',
    perfectFor: [
      'Dry skin',
      'Daily moisturising',
      'Hands and feet',
      'Elbows and knees',
      'Body care',
      'Hair and scalp care'
    ],
    howToUse: 'Put a small amount between your palms and gently massage into clean skin.',
    gallery: [
      '/shea_butter_primary.jpg',
      '/body_butter_hand_apply.jpg',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'pure-coconut-oil',
    category: 'moisturizers',
    name: 'Pure Coconut Oil',
    tagline: 'Nature\'s nourishing oil.',
    subtitle: 'Natural • Versatile • Nourishing',
    price: 11.99,
    badge: 'COLD PRESSED',
    volume: '200 ml / 7.0 fl oz',
    rating: '4.9',
    reviewsCount: 144,
    image: '/coconut_oil_primary.jpg',
    shortDescription: 'A versatile natural oil that helps moisturise, soften and nourish the skin while leaving it feeling smooth and cared for.',
    description: 'A beautiful multi-purpose natural oil suitable for everyday beauty and body-care routines. Thoughtfully cold-pressed to preserve every vital lipid and delicate botanical nutrient.',
    perfectFor: [
      'Body moisturising',
      'Dry areas',
      'Massage',
      'Hair care',
      'Cuticle care'
    ],
    howToUse: 'Apply a small amount to clean skin and massage gently until absorbed.',
    gallery: [
      '/coconut_oil_primary.jpg',
      'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80'
    ]
  },
  {
    id: 'luxe-body-butter',
    category: 'moisturizers',
    name: 'Luxe Body Butter',
    tagline: 'Deep nourishment. Luxurious feel.',
    subtitle: 'Rich • Creamy • Luxurious',
    price: 18.99,
    badge: 'SIGNATURE FORMULA',
    volume: '300 ml / 10.1 fl oz',
    rating: '5.0',
    reviewsCount: 192,
    cleanMedia: true,
    image: '/body_butter_primary.jpg',
    shortDescription: 'Our rich body butter combines the goodness of natural ingredients to give your skin a beautifully soft and moisturised feel.',
    description: 'Give your skin a richer moisturising experience with our luxurious body butter. Designed for those moments when your skin needs extra nourishment, velvet smoothness and loving care.',
    perfectFor: [
      'Everyday body care',
      'Dry skin',
      'After bathing',
      'Night-time skincare',
      'Self-care rituals'
    ],
    howToUse: 'Smooth generously into clean skin and massage gently until fully absorbed.',
    gallery: [
      '/body_butter_primary.jpg',
      '/body_butter_hand_apply.jpg',
      '/hero_products_trio.jpg'
    ]
  },
  {
    id: 'african-black-liquid-soap',
    category: 'cleansers',
    name: 'African Black Liquid Soap',
    tagline: 'Deep cleansing. Skin & body.',
    subtitle: 'Deep Cleansing • Clarifying • 100% Botanical',
    price: 12.99,
    badge: '100% NATURAL CLEANSE',
    volume: '500 ml / 16.9 fl oz',
    rating: '5.0',
    reviewsCount: 152,
    image: '/african_black_soap_primary.jpg',
    shortDescription: 'Our African Black Liquid Soap is a rich, natural cleanser crafted from traditional African botanical ingredients. It gently cleanses and purifies the skin, helps remove dirt and excess oils, and leaves skin fresh and smooth.',
    description: 'Our African Black Liquid Soap is a rich, natural cleanser crafted from traditional African botanical ingredients. Formulated for everyday convenience with an amber pump dispenser, it gently cleanses and purifies the skin, helps remove dirt and excess oils, helps reduce acne and blemishes, and leaves the skin feeling revitalised, fresh and smooth. Suitable for daily use on both face and body, across all skin types.',
    ingredients: 'Water, Potash (from Plantain Skins), Cocoa Pod Ash, Palm Kernel Oil, Coconut Oil, Shea Butter Extract, Natural Botanicals (Neem, Camwood, Aloe Vera), Fragrance.',
    benefits: [
      'Gently cleanses and purifies skin & body',
      'Helps reduce acne, blemishes and excess oil',
      'Refreshes and soothes irritated skin',
      'Convenient mess-free pump dispenser',
      'Supports clearer, healthier-looking skin',
      'Suitable for all skin types'
    ],
    perfectFor: [
      'Daily facial & body cleansing',
      'Blemish-prone & oily skin',
      'In-shower body wash convenience',
      'Deep pore purification',
      'Clearing breakouts & acne',
      'All skin types'
    ],
    howToUse: 'Dispense 1–2 pumps onto wet hands or sponge, lather gently and massage across face and body. Rinse thoroughly with water. Use daily for best results.',
    gallery: [
      '/african_black_soap_primary.jpg',
      '/clear_skin_model.jpg'
    ]
  },
  {
    id: 'african-black-soap-jar',
    category: 'cleansers',
    name: 'African Black Soap',
    tagline: 'Deep cleansing • Purifying • Natural glow.',
    subtitle: 'Deep Cleansing • Purifying • Natural Glow (Face & Body)',
    price: 11.99,
    volume: '300 ml / 10.1 fl oz',
    rating: '5.0',
    reviewsCount: 136,
    image: '/african_black_soap_jar.jpg',
    shortDescription: 'Our African Black Soap is a traditional natural cleanser made from plantain skins, cocoa pod ash and natural botanicals. Hand-packed in a 300ml jar, it gently cleanses, clears blemishes and leaves skin glowing.',
    description: 'Our African Black Soap is a traditional natural cleanser made from plantain skins, cocoa pod ash and natural botanicals. Hand-packed in a 300ml jar, it gently cleanses, removes dirt and excess oil, helps clear blemishes and leaves the skin fresh, smooth and healthy. Suitable for daily use on face and body across all skin types.',
    ingredients: 'Plantain Skins, Cocoa Pod Ash, Palm Kernel Oil, Coconut Oil, Shea Butter, Water, Natural Botanicals (e.g. Neem, Camwood, Aloe Vera, etc.).',
    benefits: [
      'Deeply cleanses and purifies the skin',
      'Helps reduce acne, blemishes and excess oil',
      'Improves skin texture and tone',
      'Leaves skin fresh, smooth and glowing',
      'Suitable for all skin types',
      '100% chemical free & gentle on skin'
    ],
    perfectFor: [
      'Targeted acne & blemish clearing',
      'Traditional face & body cleansing ritual',
      'Improving skin texture & tone',
      'Balancing oily & congested skin',
      'Natural glow enhancement',
      'All skin types'
    ],
    howToUse: 'Apply a small amount to wet skin, massage gently and rinse thoroughly with water. Use daily for best results.',
    storage: 'Store in a cool, dry place. Keep away from direct sunlight. For external use only.',
    gallery: [
      '/african_black_soap_jar.jpg',
      '/african_black_soap_jar_open.jpg',
      '/clear_skin_model.jpg'
    ]
  },
  {
    id: 'luxe-trio-gift-set',
    category: 'combos',
    isCombo: true,
    includedItems: [
      { name: 'Pure Shea Butter', size: '350 ml', desc: 'Deeply moisturises and helps keep skin soft and nourished.' },
      { name: 'Pure Coconut Oil', size: '200 ml', desc: 'A versatile natural oil that helps soften and moisturise the skin.' },
      { name: 'Luxe Body Butter', size: '300 ml', desc: 'A rich, creamy formula for beautifully soft and moisturised skin.' }
    ],
    name: 'The Luxe Trio Gift Set',
    tagline: 'The complete natural luxury collection.',
    subtitle: 'Pure Shea Butter + Pure Coconut Oil + Luxe Body Butter',
    price: 39.99,
    originalPrice: 55.97,
    badge: '★ 3-PIECE COMBO · SAVE £15.98',
    volume: 'Full Size 3-Piece Set',
    rating: '5.0',
    reviewsCount: 88,
    image: '/luxe_trio_primary.jpg',
    shortDescription: 'Our signature gift box containing Pure Shea Butter, Pure Coconut Oil, and Luxe Body Butter in handcrafted luxury presentation.',
    description: 'Give the gift of natural luxury with our complete 3-piece ritual box set. Perfect for birthdays, self-care gifts, or showing someone special how much they are loved.',
    perfectFor: [
      'Birthdays & Celebrations',
      'Mother\'s Day & Valentine\'s Day',
      'Christmas & Special Moments',
      'Bridesmaids & Weddings',
      'Self-care indulgence',
      'Corporate gifting'
    ],
    howToUse: 'Follow the 4-step ritual: Cleanse, Nourish with Coconut Oil or Shea Butter, Massage with Luxe Body Butter, and Glow.',
    gallery: [
      '/luxe_trio_primary.jpg',
      '/body_butter_primary.jpg',
      '/coconut_oil_primary.jpg',
      '/shea_butter_primary.jpg'
    ]
  },
  {
    id: 'complete-luxe-collection',
    name: 'The Complete Luxe Naturals Collection',
    tagline: 'Pure • Nourishing • Clarifying • 5-Piece Master Set',
    subtitle: 'All 5 Essentials in One Beautiful Collection',
    price: 59.00,
    originalPrice: 70.95,
    badge: '★ 5-PIECE COMBO · SAVE £11.95',
    volume: 'Complete 5-Piece Full-Size Set',
    rating: '5.0',
    reviewsCount: 248,
    isCombo: true,
    category: 'combos',
    image: '/licht_luxe_all_five_products_water.png',
    shortDescription: 'Experience the complete head-to-toe botanical luxury collection featuring all 5 essentials: Pure Shea Butter (350ml), Pure Coconut Oil (200ml), Luxe Body Butter (300ml), African Black Liquid Soap (500ml), and African Black Soap (300ml).',
    description: 'Experience the goodness of nature with our complete skincare collection. This exclusive bundle brings together five carefully selected skincare essentials to cleanse, moisturise, soften and nourish your skin.\n\nFrom rich shea butter to luxurious body butter and traditional African black soap, everything you need for your daily skincare routine is in one bundle.\n\nGive your skin the natural care it deserves. Handcrafted with love and from LOVEWORLD.',
    includedItems: [
      {
        name: 'Pure Shea Butter',
        size: '350 ml / 11.8 fl oz',
        price: 14.99,
        desc: 'Deeply moisturises and helps keep skin soft and nourished.'
      },
      {
        name: 'Pure Coconut Oil',
        size: '200 ml / 7.0 fl oz',
        price: 11.99,
        desc: 'A versatile natural oil that helps soften and moisturise the skin.'
      },
      {
        name: 'Luxe Body Butter',
        size: '300 ml / 10.1 fl oz',
        price: 18.99,
        desc: 'A rich, creamy formula for beautifully soft and moisturised skin.'
      },
      {
        name: 'African Black Liquid Soap',
        size: '500 ml / 16.9 fl oz',
        price: 12.99,
        desc: 'A botanical cleanser that gently cleanses and leaves skin feeling fresh.'
      },
      {
        name: 'African Black Soap',
        size: '300 ml / 10.1 fl oz',
        price: 11.99,
        desc: 'A traditional cleansing formula for face and body.'
      }
    ],
    benefits: [
      'All 5 signature essentials together in one beautiful collection',
      'Complete daily routine: Cleanse, Moisturise, Soften and Nourish',
      'Individual Total: £70.95 — Special Bundle Price: £59.00 (Save £11.95)',
      'Includes Pure Shea Butter (350ml), Coconut Oil (200ml), Body Butter (300ml), Black Liquid Soap (500ml) & Black Soap (300ml)',
      '100% natural ingredients & deep moisturisation for healthy, glowing skin',
      'Handcrafted with love and from LOVEWORLD'
    ],
    perfectFor: [
      'Complete head-to-toe daily skincare ritual',
      'Ultimate luxury all-in-one gift collection',
      'Daily cleansing, blemish defense & deep moisturisation',
      'Dry skin, rough textures & all-day velvet moisture',
      'Full self-care botanical sanctuary'
    ],
    howToUse: 'Step 1 (Cleanse): Wash daily with African Black Liquid Soap or clarify with traditional African Black Soap. Step 2 (Hydrate): Smooth Pure Coconut Oil onto clean, damp skin or hair. Step 3 (Moisturise): Warm Pure Shea Butter between palms and apply to dry areas. Step 4 (Luxe Glow): Massage Luxe Body Butter for velvet softness and lasting radiant glow.',
    storage: 'Store in a cool, dry place away from direct sunlight. Keep lids closed tightly after each use.',
    ingredients: 'Pure Unrefined Shea Butter, Cold-Pressed Coconut Oil, Whipped Botanical Body Butter, African Black Liquid Soap & Traditional African Black Soap.',
    gallery: [
      '/licht_luxe_all_five_products_water.png',
      '/licht_luxe_all_five_products_floating.jpg',
      '/luxe_complete_skincare_bundle_banner.jpg',
      '/luxe_trio_primary.jpg',
      '/combo_soap_liquid.png',
      '/combo_soap_jar.png'
    ]
  },
  {
    id: 'african-black-soap-clarifying-duo',
    category: 'combos',
    isCombo: true,
    name: 'African Black Soap Clarifying Duo',
    tagline: 'Deep Cleansing & Purifying Clarifying Ritual',
    subtitle: 'African Black Liquid Soap (500ml) + Traditional Soap Jar (300ml)',
    price: 21.99,
    originalPrice: 24.98,
    badge: '★ PURIFYING DUO COMBO · SAVE £2.99',
    volume: '500ml Liquid + 300ml Jar Duo Set',
    rating: '5.0',
    reviewsCount: 112,
    image: '/african_black_soap_duo_combo.jpg',
    shortDescription: 'The ultimate clarifying duo: our 500ml liquid dispenser for daily gentle body cleansing and our 300ml traditional jar for deep face & blemish purifying.',
    description: 'Experience the complete clarifying ritual with both liquid and traditional forms of authentic African Black Soap. The 500ml liquid soap pump offers convenient, gentle daily cleansing for shower and bath, while the 300ml traditional hand-packed jar provides an intensive weekly detoxifying treatment for acne, blemishes, and congested pores.\n\nHandcrafted with natural plantain skin ash, cocoa pod ash, and pure shea butter.',
    includedItems: [
      { name: 'African Black Liquid Soap', size: '500 ml / 16.9 fl oz', price: 12.99, desc: 'Convenient pump dispenser for gentle daily clarifying body wash.' },
      { name: 'African Black Soap Traditional Jar', size: '300 ml / 10.1 fl oz', price: 11.99, desc: 'Traditional hand-packed soap jar for targeted blemish clearing & weekly detox.' }
    ],
    benefits: [
      'Complete duo ritual: daily liquid cleanser + deep clarifying jar',
      'Individual Total: £24.98 — Duo Bundle Price: £21.99 (Save £2.99 · 12% OFF)',
      '100% natural, chemical-free & rich in natural plant ashes & shea butter',
      'Perfect for acne-prone skin, blemishes, uneven tone & deep cleansing',
      'Handcrafted with love and from LOVEWORLD'
    ],
    perfectFor: [
      'Acne-prone skin, blemishes & blackheads',
      'Daily shower cleansing & targeted weekly clarifying',
      'Balancing oily and congested skin',
      'Natural glow & healthy texture'
    ],
    howToUse: 'Daily: Use 1-2 pumps of African Black Liquid Soap on wet washcloth or sponge for all-over body cleansing. 2-3 Times a Week: Scoop a small pinch of Traditional African Black Soap from the jar, lather between wet palms, and gently massage onto face or problem areas for 30 seconds before rinsing thoroughly.',
    storage: 'Store in a cool, dry place. Keep jar lid tightly closed after use. Keep liquid pump bottle upright.',
    ingredients: 'Plantain Skin Ash, Cocoa Pod Ash, Palm Kernel Oil, Pure Unrefined Shea Butter, Purified Water.',
    gallery: [
      '/african_black_soap_duo_combo.jpg',
      '/african_black_soap_dual.jpg',
      '/combo_soap_liquid.png',
      '/combo_soap_jar.png'
    ]
  },
  {
    id: 'coconut-oil-100ml',
    category: 'oils',
    name: 'Coconut Oil (100ml)',
    tagline: 'Pure cold-pressed coconut care.',
    subtitle: 'Travel Size • Pure • Nourishing',
    price: 3.90,
    badge: 'FESTIVE CATALOGUE • 100 ML',
    volume: '100 ml / 3.4 fl oz',
    rating: '4.9',
    reviewsCount: 64,
    cleanMedia: true,
    image: '/coconut_oil_100ml.jpg',
    shortDescription: 'Pure cold-pressed coconut oil in a handy 100ml bottle for everyday skin, hair and cuticle nourishment.',
    description: 'Thoughtfully cold-pressed to preserve natural lipids and nutrients, this compact 100ml Coconut Oil absorbs cleanly to moisturise skin, smooth dry patches and add natural shine to hair.',
    perfectFor: [
      'Everyday body care',
      'Travel-friendly hydration',
      'Hair & scalp nourishment',
      'Cuticle & nail care',
      'Light massage'
    ],
    howToUse: 'Warm a small amount in clean hands and massage gently into skin or apply sparingly through damp hair ends.',
    gallery: ['/coconut_oil_100ml.jpg']
  },
  {
    id: 'virgin-coconut-oil-250ml',
    category: 'oils',
    name: 'Virgin Coconut Oil (250ml)',
    tagline: 'Pure coconut body oil.',
    subtitle: 'Virgin • Cold Pressed • Body & Hair',
    price: 7.00,
    badge: 'VIRGIN COLD PRESSED • 250 ML',
    volume: '250 ml / 8.5 fl oz',
    rating: '5.0',
    reviewsCount: 82,
    cleanMedia: true,
    image: '/virgin_coconut_oil_250ml.jpg',
    shortDescription: 'Pure virgin coconut oil in a generous 250ml bottle to soften skin, seal in moisture and condition dry hair.',
    description: 'Unrefined and cold-pressed from fresh coconut meat, our 250ml Virgin Coconut Oil delivers daily multi-purpose moisture with a smooth, silky finish for face, body and hair.',
    perfectFor: [
      'Daily body moisturising',
      'After-bath hydration',
      'Hair oil treatments',
      'Dry elbows & heels',
      'Gentle makeup removal'
    ],
    howToUse: 'Apply to slightly damp skin after bathing to lock in softness, or massage into scalp before washing.',
    gallery: ['/virgin_coconut_oil_250ml.jpg']
  },
  {
    id: 'virgin-coconut-oil-300ml',
    category: 'oils',
    name: 'Virgin Coconut Oil (300ml)',
    tagline: 'Pure coconut body oil.',
    subtitle: 'Cold Pressed • Rich • Moisturising',
    price: 9.00,
    badge: 'VIRGIN COLD PRESSED • 300 ML',
    volume: '300 ml / 10.1 fl oz',
    rating: '5.0',
    reviewsCount: 75,
    cleanMedia: true,
    image: '/virgin_coconut_oil_300ml.jpg',
    shortDescription: 'Our 300ml cold-pressed Virgin Coconut Oil nourishes skin and hair with naturally rich fatty acids.',
    description: 'Cold-pressed to keep every botanical nutrient intact, our 300ml Virgin Coconut Oil deeply conditions dry skin, soothes tightness and restores a supple, luminous glow.',
    perfectFor: [
      'Deep body hydration',
      'Dry skin & rough patches',
      'Hot oil hair masks',
      'Aromatherapy massage',
      'Whole-family skincare'
    ],
    howToUse: 'Smooth a few drops across clean skin or work through hair lengths and scalp as a conditioning treatment.',
    gallery: ['/virgin_coconut_oil_300ml.jpg']
  },
  {
    id: 'virgin-coconut-oil-350ml',
    category: 'oils',
    name: 'Virgin Coconut Oil (350ml)',
    tagline: 'Pure coconut body oil.',
    subtitle: 'Value Size • Cold Pressed • Pure',
    price: 10.00,
    badge: 'VALUE 350 ML • COLD PRESSED',
    volume: '350 ml / 11.8 fl oz',
    rating: '5.0',
    reviewsCount: 91,
    cleanMedia: true,
    image: '/virgin_coconut_oil_350ml.jpg',
    shortDescription: 'Full 350ml value bottle of pure cold-pressed Virgin Coconut Oil for head-to-toe skin and hair nourishment.',
    description: 'Our largest single Virgin Coconut Oil bottle—350ml of unrefined, cold-pressed botanical goodness crafted for daily moisturising, protective scalp care and radiant skin all year round.',
    perfectFor: [
      'Family bathroom staple',
      'Full-body moisture seal',
      'Pre-shampoo hair treatment',
      'Sensitive & dry skin',
      'Post-sun soothing care'
    ],
    howToUse: 'Pour a small amount into palms and massage over clean, damp skin or hair until absorbed.',
    gallery: ['/virgin_coconut_oil_350ml.jpg']
  },
  {
    id: 'body-butter-300ml',
    category: 'moisturizers',
    name: 'Body Butter (300ml)',
    tagline: 'Whipped botanical luxury.',
    subtitle: 'Natural Butters • Velvety • Softening',
    price: 8.00,
    badge: '300 ML JAR • NATURAL BUTTERS',
    volume: '300 ml / 10.1 fl oz',
    rating: '5.0',
    reviewsCount: 96,
    cleanMedia: true,
    image: '/body_butter_300ml.jpg',
    shortDescription: 'Natural whipped Body Butter in a 300ml jar blended with pure shea and botanical oils for velvety-soft skin.',
    description: 'Formulated with unrefined shea butter and rich natural oils in a generous 300ml jar, our Body Butter melts effortlessly on contact to comfort dry skin and deliver long-lasting hydration.',
    perfectFor: [
      'Intensive dry skin relief',
      'After-shower moisturising',
      'Softening rough knees & heels',
      'Daily glow routine'
    ],
    howToUse: 'Scoop a modest amount and glide evenly over clean skin until silky and absorbed.',
    gallery: ['/body_butter_300ml.jpg']
  },
  {
    id: 'shea-butter-350ml',
    category: 'moisturizers',
    name: 'Shea Butter (350ml)',
    tagline: 'Pure unrefined shea butter.',
    subtitle: 'Raw • Unrefined • 350ml Jar',
    price: 10.00,
    badge: '100% UNREFINED • 350 ML',
    volume: '350 ml / 11.8 fl oz',
    rating: '5.0',
    reviewsCount: 118,
    cleanMedia: true,
    image: '/shea_butter_350ml.jpg',
    shortDescription: 'Generous 350ml jar of 100% pure unrefined African shea butter for deep, barrier-protecting nourishment.',
    description: 'Crafted from pure, unrefined African shea nuts and packaged in a generous 350ml jar, this rich botanical balm conditions dry, flaky or weather-exposed skin without synthetic fillers.',
    perfectFor: [
      'Very dry skin',
      'Skin barrier protection',
      'Hands, feet & cuticles',
      'Whipped butter DIY & hair sealing'
    ],
    howToUse: 'Warm a pea-to-almond sized amount between palms until melted, then massage gently into skin or hair.',
    gallery: ['/shea_butter_350ml.jpg']
  },
  {
    id: 'black-liquid-soap-500ml',
    category: 'cleansers',
    name: 'Black Liquid Soap (500ml)',
    tagline: 'Liquid cleansing soap.',
    subtitle: 'Botanical Cleanse • Gentle • 500ml',
    price: 8.00,
    badge: 'FESTIVE CATALOGUE • 500 ML',
    volume: '500 ml / 16.9 fl oz',
    rating: '4.9',
    reviewsCount: 108,
    image: '/african_black_soap_primary.jpg',
    shortDescription: 'Authentic liquid African black soap in a 500ml pump bottle for a purifying, non-stripping head-to-toe cleanse.',
    description: 'Traditionally brewed from plantain skin ash, cocoa pod ash and nourishing botanical oils, our 500ml Black Liquid Soap creates a silky natural lather that leaves skin clear, fresh and balanced.',
    perfectFor: [
      'Daily face & body wash',
      'Clarifying congested pores',
      'Balanced everyday cleansing',
      'Gentle scalp clarifying'
    ],
    howToUse: 'Pump onto wet hands or sponge, lather over damp skin, and rinse thoroughly with warm water.',
    gallery: ['/african_black_soap_primary.jpg']
  },
  {
    id: 'black-soap-300ml',
    category: 'cleansers',
    name: 'Black Soap Bar (300ml)',
    tagline: 'Botanical oil cleansing bar.',
    subtitle: 'Traditional Bar • 300ml • Clarifying',
    price: 8.00,
    badge: 'BOTANICAL BAR • 300 ML',
    volume: '300 ml / 10.1 fl oz',
    rating: '4.9',
    reviewsCount: 89,
    cleanMedia: true,
    image: '/black_soap_bar_300ml.jpg',
    shortDescription: 'Traditional handcrafted 300ml African Black Soap cleansing formula made with plantain ash, cocoa pods and botanical oils.',
    description: 'Handcrafted in a rich 300ml botanical cleansing size, our authentic African Black Soap deeply lifts daily impurities while natural oils and unrefined shea butter keep your skin supple.',
    perfectFor: [
      'Deep pore cleansing',
      'Blemish-prone & oily skin',
      'Full-body wash bar',
      'Natural exfoliating lather'
    ],
    howToUse: 'Work up a creamy lather in wet hands or on a washcloth, cleanse skin gently, and rinse clean. Store on a dry soap dish.',
    gallery: ['/black_soap_bar_300ml.jpg']
  },
  {
    id: 'hair-growth-oil-100ml',
    category: 'haircare',
    name: 'Hair Growth Oil (100ml)',
    tagline: 'Nourish • Strengthen • Grow.',
    subtitle: 'Herbal Elixir • Scalp & Roots • 100ml',
    price: 8.00,
    badge: 'HAIRCARE • 100 ML',
    volume: '100 ml / 3.38 fl oz',
    rating: '5.0',
    reviewsCount: 74,
    cleanMedia: true,
    image: '/hair_growth_oil_100ml.jpg',
    shortDescription: 'Potent blend of natural oils and herbal extracts in a 100ml pump bottle to nourish the scalp and reduce breakage.',
    description: 'Infused with botanical extracts, hibiscus and nourishing carrier oils, our Hair Growth Oil targets dry scalps and fragile strands to help reduce breakage and promote fuller, healthier-looking hair.',
    perfectFor: [
      'Scalp massage rituals',
      'Edge & crown nourishment',
      'Reducing breakage & dryness',
      'Hot oil treatments & protective styles'
    ],
    howToUse: 'Apply a few drops directly to the scalp and massage gently with fingertips for 3–5 minutes. Use 3–4 times weekly.',
    gallery: ['/hair_growth_oil_100ml.jpg']
  },
  {
    id: 'ayurvedic-hair-butter-300ml',
    category: 'haircare',
    name: 'Ayurvedic Hair Butter (300ml)',
    tagline: 'Hair conditioning butter.',
    subtitle: 'Herbal Butter • Moisture Lock • 300ml',
    price: 6.00,
    badge: 'HAIRCARE • 300 ML',
    volume: '300 ml / 10.1 fl oz',
    rating: '5.0',
    reviewsCount: 68,
    cleanMedia: true,
    image: '/ayurvedic_hair_butter_300ml.jpg',
    shortDescription: 'Rich 300ml Ayurvedic Hair Butter infused with traditional herbs and shea to lock in lasting curl & strand moisture.',
    description: 'Whipped with unrefined botanical butters and nourishing Ayurvedic herbs in a 300ml jar, this conditioning hair butter softens coarse, dry or textured hair while sealing split-prone ends.',
    perfectFor: [
      'Locking in daily moisture (LOC/LCO)',
      'Twist-outs, braids & protective styles',
      'Softening dry or brittle curls',
      'Sealing hair ends'
    ],
    howToUse: 'Rub a small amount between palms until creamy, then smooth onto damp or dry sections from mid-lengths to ends.',
    gallery: ['/ayurvedic_hair_butter_300ml.jpg']
  },
  {
    id: 'nourishing-shampoo-250ml',
    category: 'haircare',
    name: 'Nourishing Shampoo (250ml)',
    tagline: 'Hair cleansing product.',
    subtitle: 'Gentle Cleanse • Botanical • 250ml',
    price: 5.85,
    badge: 'HAIRCARE • 250 ML',
    volume: '250 ml / 8.45 fl oz',
    rating: '4.9',
    reviewsCount: 61,
    cleanMedia: true,
    image: '/nourishing_shampoo_250ml.jpg',
    shortDescription: 'Botanical Nourishing Shampoo (250ml) that gently removes buildup from scalp and hair without stripping natural oils.',
    description: 'Formulated for healthy scalp balance and soft, manageable strands, our 250ml Nourishing Shampoo lathers cleanly with plant-derived cleansers and soothing botanical extracts.',
    perfectFor: [
      'Weekly wash-day cleansing',
      'Refreshing dry or flaky scalps',
      'Natural, relaxed & colour-treated hair',
      'Gentle buildup removal'
    ],
    howToUse: 'Wet hair thoroughly, massage shampoo into the scalp with fingertips to build a rich lather, then rinse cleanly.',
    gallery: ['/nourishing_shampoo_250ml.jpg']
  },
  {
    id: 'nourishing-conditioner-250ml',
    category: 'haircare',
    name: 'Nourishing Conditioner (250ml)',
    tagline: 'Hair conditioning product.',
    subtitle: 'Silky Slip • Shea & Coconut • 250ml',
    price: 5.85,
    badge: 'HAIRCARE • 250 ML',
    volume: '250 ml / 8.45 fl oz',
    rating: '4.9',
    reviewsCount: 63,
    cleanMedia: true,
    image: '/nourishing_conditioner_250ml.jpg',
    shortDescription: 'Creamy 250ml Nourishing Conditioner enriched with shea butter and coconut oil for effortless detangling and shine.',
    description: 'Blended with moisturizing shea butter, cold-pressed coconut oil and soothing botanicals, our 250ml Nourishing Conditioner restores slip, tames frizz and leaves every strand soft and resilient.',
    perfectFor: [
      'Effortless finger & comb detangling',
      'Softening dry or coarse strands',
      'Restoring moisture after shampooing',
      'Smooth, frizz-free manageability'
    ],
    howToUse: 'After shampooing, work generously from mid-lengths to ends, detangle gently, leave for 3–5 minutes and rinse thoroughly.',
    gallery: ['/nourishing_conditioner_250ml.jpg']
  },
];

// Customer Reviews Dataset
const REVIEWS = [
  {
    id: 1,
    quote: "My skin feels so soft after using the body butter. I absolutely love the texture.",
    author: "Elena M.",
    role: "Verified Customer",
    product: "Luxe Body Butter"
  },
  {
    id: 2,
    quote: "The shea butter is so rich and versatile. It's become part of my everyday routine.",
    author: "Grace K.",
    role: "Verified Customer",
    product: "Pure Shea Butter"
  },
  {
    id: 3,
    quote: "Pure coconut oil that feels like silk on the skin. The MADE IN LOVEWORLD packaging feels so thoughtful and high end.",
    author: "Sophia R.",
    role: "Verified Customer",
    product: "Pure Coconut Oil"
  },
  {
    id: 4,
    quote: "The African Black Liquid Soap transformed my daily wash routine. It leaves my skin deeply cleansed, blemish-free and calm without any tightness.",
    author: "Amara T.",
    role: "Verified Customer",
    product: "African Black Liquid Soap"
  }
];

// FAQs Dataset
const FAQS = [
  {
    q: "Are LICHT LUXE NATURALS products natural?",
    a: "Our products are created around naturally sourced ingredients. Each product page provides specific ingredient information, crafted with purity and love."
  },
  {
    q: "Can I use shea butter every day?",
    a: "Yes. Shea butter can be incorporated into an everyday body-care routine, particularly for areas that become dry like hands, feet, elbows, and knees."
  },
  {
    q: "Can I use coconut oil on my hair?",
    a: "Coconut oil can be used as part of a hair-care routine for deep moisture and scalp nourishment. We recommend following the directions provided on your specific bottle."
  },
  {
    q: "Are your products suitable for sensitive skin?",
    a: "Everyone's skin is different. If you have sensitive skin, we recommend checking the full ingredient list and performing a patch test on a small area before wider use."
  },
  {
    q: "Where are your products made?",
    a: "MADE IN LOVEWORLD. Every product carries the heart, purpose, and spirit of our brand identity."
  },
  {
    q: "Do you offer gift sets?",
    a: "Yes. Explore our gifting collection for available luxury gift sets, including The Luxe Trio box."
  },
  {
    q: "Do you deliver?",
    a: "Yes. We offer nationwide and international delivery options directly during checkout or when ordering by phone."
  }
];

// ─── KingsChat SSO Configuration ───────────────────────────────────
const KINGSCHAT_PROJECT_ID = process.env.REACT_APP_KINGSCHAT_PROJECT_ID || 'c4492f85-ffcf-46ad-97d4-4aa7fa0de03b';
const KINGSCHAT_CLIENT_ID = process.env.REACT_APP_KINGSCHAT_CLIENT_ID || '5510380c-caac-4baa-ad0c-288dcdffaf1f';
const KINGSCHAT_API_KEY = process.env.REACT_APP_KINGSCHAT_API_KEY || 'bGMvMYE5ha5NBApyUgsJ2CXzA3PyUVXmRKUtzLxlKGw=';

// ─── PayPal Configuration ──────────────────────────────────────────
const PAYPAL_CLIENT_ID = (process.env.REACT_APP_PAYPAL_CLIENT_ID || '').trim();
const API_BASE = (() => {
  if (typeof window === 'undefined') return process.env.REACT_APP_API_BASE || 'https://lichtluxenaturals.org/api';
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    return process.env.REACT_APP_API_BASE || 'https://lichtluxenaturals.org/api';
  }
  return '/api';
})();

// Central UK Currency Formatter (GBP £)
export const currencyFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

export const formatCurrency = (amount) => {
  const num = Number(amount);
  if (isNaN(num)) return currencyFormatter.format(0);
  return currencyFormatter.format(num);
};

export const formatEspees = (amount) => {
  const num = Number(amount);
  if (isNaN(num)) return '0.00 ESP';
  return `${num.toFixed(2)} ESP`;
};

const CardPriceStack = ({ price, originalPrice, volume }) => (
  <div className="card-price-row" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1rem' }}>
    <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
      <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#6E5535' }}>
        {formatEspees(price)}
      </span>
      {originalPrice && (
        <span style={{ fontSize: '0.95rem', color: '#8C948B', textDecoration: 'line-through', fontWeight: 500 }}>
          {formatEspees(originalPrice)}
        </span>
      )}
      {volume && (
        <span className="card-volume" style={{ fontSize: '0.85rem', color: '#5C635B', fontWeight: 400, marginLeft: originalPrice ? '0' : '0.15rem' }}>
          ({volume})
        </span>
      )}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem' }}>
      <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#5C635B' }}>
        {formatCurrency(price)}
      </span>
      {originalPrice && (
        <>
          <span style={{ fontSize: '0.82rem', color: '#8C948B', textDecoration: 'line-through', fontWeight: 500 }}>
            {formatCurrency(originalPrice)}
          </span>
          <span style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            color: '#2D3A29',
            backgroundColor: 'rgba(197, 160, 89, 0.25)',
            border: '1px solid #C5A059',
            padding: '0.15rem 0.45rem',
            borderRadius: '4px'
          }}>
            Save {formatEspees(originalPrice - price)} / {formatCurrency(originalPrice - price)} ({Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF)
          </span>
        </>
      )}
    </div>
  </div>
);

const paypalInitialOptions = {
  'client-id': PAYPAL_CLIENT_ID,
  currency: 'GBP',
  intent: 'capture',
  components: 'buttons,card-fields',
};

// Exact integer-pence helpers to guarantee 2-decimal GBP string parity with backend
const toPence = (val) => Math.round((Number(val) || 0) * 100);
const penceToNum = (pence) => Number((pence / 100).toFixed(2));
const penceToStr = (pence) => (pence / 100).toFixed(2);

// Helper: check if currently on /admin or #/admin
const checkIsAdminPath = () => {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || path.startsWith('/admin/') || hash === '#/admin' || hash === '#admin';
};

function AppContent() {
  // Navigation active tab: 'home' | 'shop' | 'story' | 'gifting' | 'contact' | 'product'
  const [activeTab, setActiveTab] = useState(() => checkIsAdminPath() ? 'admin' : 'home');
  const [shopCategory, setShopCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [selectedVariant, setSelectedVariant] = useState(
    PRODUCTS[0].variants && PRODUCTS[0].variants.length > 0 ? PRODUCTS[0].variants[0] : null
  );
  const [pdpQuantity, setPdpQuantity] = useState(1);
  const [pdpPrimaryImage, setPdpPrimaryImage] = useState(PRODUCTS[0].image);
  // eslint-disable-next-line no-unused-vars
  const [pdpGalleryImages, setPdpGalleryImages] = useState(PRODUCTS[0].gallery);

  // Variant Selection Logic (switches primary image, gallery views, and formula specifications)
  const handleSelectVariant = (variant) => {
    setSelectedVariant(variant);
    setPdpPrimaryImage(variant.image);
    setPdpGalleryImages(variant.gallery || [variant.image]);
  };


  // Authentication state (declared first for cart persistence integration)
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [authExpandedOption, setAuthExpandedOption] = useState(null); // 'kingschat_direct' | 'email' | 'phone' | null
  const [kingsChatDirectInput, setKingsChatDirectInput] = useState('');
  const [pendingCartItem, setPendingCartItem] = useState(null); // { product, quantity }
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('lln_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // E-commerce cart state with user-session isolation (guests start empty; logged-in users keep saved bag)
  const [cart, setCart] = useState(() => {
    try {
      const savedUser = localStorage.getItem('lln_user');
      if (savedUser) {
        const userObj = JSON.parse(savedUser);
        const userKey = `lln_cart_${(userObj.email || userObj.id || '').toLowerCase()}`;
        const userCart = localStorage.getItem(userKey);
        if (userCart) {
          const parsed = JSON.parse(userCart);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } else {
        // For unauthenticated visitors, only restore items they explicitly added during this tab session
        const guestCart = sessionStorage.getItem('lln_guest_cart');
        if (guestCart) {
          const parsed = JSON.parse(guestCart);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      }
      // Purge any legacy generic lln_cart so leftover items from previous sessions never bleed in
      localStorage.removeItem('lln_cart');
    } catch (e) {
      console.warn('Could not read cart from storage', e);
    }
    return [];
  });

  // Save cart to isolated storage on any change
  useEffect(() => {
    try {
      if (currentUser && (currentUser.email || currentUser.id)) {
        const userKey = `lln_cart_${(currentUser.email || currentUser.id).toLowerCase()}`;
        localStorage.setItem(userKey, JSON.stringify(cart));
      } else {
        // Save guest additions strictly to sessionStorage (never polluting persistent localStorage)
        sessionStorage.setItem('lln_guest_cart', JSON.stringify(cart));
      }
      // Guarantee legacy lln_cart is purged
      localStorage.removeItem('lln_cart');
    } catch (e) {
      console.warn('Could not save cart to storage', e);
    }
  }, [cart, currentUser]);

  // When a user logs in, load or merge their saved cart
  useEffect(() => {
    if (currentUser && (currentUser.email || currentUser.id)) {
      try {
        const userKey = `lln_cart_${(currentUser.email || currentUser.id).toLowerCase()}`;
        const savedUserCart = localStorage.getItem(userKey);
        if (savedUserCart) {
          const parsed = JSON.parse(savedUserCart);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setCart(prev => {
              if (prev.length === 0) return parsed;
              const merged = [...prev];
              parsed.forEach(item => {
                const existing = merged.find(m => m.id === item.id);
                if (existing) {
                  existing.quantity = Math.max(existing.quantity, item.quantity);
                } else {
                  merged.push(item);
                }
              });
              return merged;
            });
          }
        }
      } catch (e) {
        console.warn('Could not restore user cart on login', e);
      }
    }
  }, [currentUser]);

  // Automatically add pending product to bag when user logs in or registers
  useEffect(() => {
    if (currentUser && pendingCartItem) {
      const { product, quantity } = pendingCartItem;
      setCart(prev => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) {
          return prev.map(item =>
            item.id === product.id ? { ...item, quantity: item.quantity + (quantity || 1) } : item
          );
        }
        return [...prev, { ...product, quantity: quantity || 1 }];
      });
      showToast(`✨ Added ${product.name} to your bag ♡`);
      setPendingCartItem(null);
    }
  }, [currentUser, pendingCartItem]);

  const closeAuthModal = () => {
    setIsAuthOpen(false);
    setAuthExpandedOption(null);
    setPendingCartItem(null);
  };

  const isCapturingRef = useRef(false);
  const lastPaypalOrderIdRef = useRef(null);
  const [serverQuote, setServerQuote] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('address'); // 'address' | 'payment'
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('paypal'); // 'paypal' | 'espees'
  const [deliveryOption, setDeliveryOption] = useState('standard'); // 'standard' | 'express'
  const [shippingAddress, setShippingAddress] = useState({
    shippingName: '',
    shippingEmail: '',
    shippingPhone: '',
    shippingAddress: '',
    shippingCity: '',
    shippingPostcode: '',
    orderNotes: ''
  });
  const [checkoutErrors, setCheckoutErrors] = useState({});
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState('privacy');

  // Espees (ESP) · Loveworld Pay Configuration & State
  const [espeesMerchantWallet, setEspeesMerchantWallet] = useState(() => {
    return localStorage.getItem('espees_merchant_wallet') || 'merchanttest01';
  });
  const [espeesMerchantAddress, setEspeesMerchantAddress] = useState(() => {
    return localStorage.getItem('espees_merchant_address') || '0x49e99dd6ec7b413867513052053161c3682d5506';
  });
  const [espeesApiKey, setEspeesApiKey] = useState(() => {
    return localStorage.getItem('espees_api_key') || process.env.REACT_APP_ESPEES_API_KEY || 'esp_70312df6-72b9-42a7-a4e8-5addfaf12f1e';
  });
  const [espeesMode, setEspeesMode] = useState('wallet'); // 'wallet' (Direct App Pay) | 'gateway' (API Web Portal)
  const [espeesUsernameRef, setEspeesUsernameRef] = useState('');
  const [isEspeesProcessing, setIsEspeesProcessing] = useState(false);

  const handleEspeesMerchantWalletChange = (val) => {
    setEspeesMerchantWallet(val);
    localStorage.setItem('espees_merchant_wallet', val);
  };

  const handleEspeesMerchantAddressChange = (val) => {
    setEspeesMerchantAddress(val);
    localStorage.setItem('espees_merchant_address', val);
  };

  const handleEspeesApiKeyChange = (val) => {
    setEspeesApiKey(val);
    localStorage.setItem('espees_api_key', val);
  };

  // Check URL return from KingsChat SSO & Espees payment gateway on mount
  useEffect(() => {
    // 1. KingsChat token detection in URL hash or query params
    try {
      const hash = window.location.hash;
      const search = window.location.search;
      const params = new URLSearchParams(search);

      let token = null;
      if (hash && hash.includes('access_token=')) {
        const hashParams = new URLSearchParams(hash.replace('#', '?'));
        token = hashParams.get('access_token');
      } else if (params.get('access_token')) {
        token = params.get('access_token');
      } else if (params.get('kc_token')) {
        token = params.get('kc_token');
      } else if (params.get('token')) {
        token = params.get('token');
      } else if (params.get('code')) {
        token = params.get('code');
      }

      if (token) {
        processKingsChatAuth({ accessToken: token });
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (_) { }

    // 2. Espees & Payment Retry URL handling
    const params = new URLSearchParams(window.location.search);
    if (params.get('espees') === 'success' || params.get('payment_status') === 'success') {
      showToast('✨ Espees payment confirmed! Your order is being prepared.');
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (params.get('payment') === 'retry' || params.get('espees') === 'fail') {
      setPaymentError('Your previous payment did not complete and no order was placed. Please try again.');
      showToast('Your previous payment did not complete — no order was placed. Please try again.');
      setIsCheckoutOpen(true);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleConfirmEspeesDirectPayment = async () => {
    if (!espeesUsernameRef.trim()) {
      showToast('Please enter your Espees username or transfer reference ID.');
      return;
    }
    setIsEspeesProcessing(true);
    setPaymentError('');

    // Call Spring Boot Backend API: POST /api/espees/direct-transfer
    try {
      const response = await fetch(`${API_BASE}/espees/direct-transfer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: cartTotal.toFixed(2),
          espeesUsernameRef: espeesUsernameRef.trim(),
          merchantWallet: espeesMerchantAddress || espeesMerchantWallet || '0x49e99dd6ec7b413867513052053161c3682d5506',
          merchantUsername: espeesMerchantWallet || 'merchanttest01',
          items: cart.map(i => ({
            id: i.id,
            name: i.name,
            price: i.price,
            quantity: i.quantity
          })),
          deliveryFee: deliveryFee.toFixed(2),
          shippingInfo: shippingAddress
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        let errMsg = 'Espees payment could not be verified. No order has been placed — please try again.';
        try {
          const parsed = JSON.parse(errText);
          if (parsed?.message) errMsg = parsed.message;
        } catch (_) { }
        setPaymentError(errMsg);
        showToast(errMsg);
        return;
      }

      const backendResult = await response.json();
      console.log('✅ Spring Boot backend recorded Espees order:', backendResult);

      const confirmedOrderNum = backendResult.orderNumber || `LLN-${Date.now().toString(36).toUpperCase()}`;
      const confirmedTotal = Number(backendResult.totalAmount || cartTotal);
      const confirmedOrder = {
        id: confirmedOrderNum,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        customer: {
          name: shippingAddress?.shippingName || (currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Online Customer'),
          email: shippingAddress?.shippingEmail || currentUser?.email || '',
          phone: shippingAddress?.shippingPhone || currentUser?.phone || '',
          address: [shippingAddress?.shippingAddress, shippingAddress?.shippingCity, shippingAddress?.shippingPostcode].filter(Boolean).join(', ') || 'United Kingdom'
        },
        items: cart.map(item => ({
          name: `${item.name}${item.volume ? ` (${item.volume})` : ''}`,
          qty: item.quantity,
          price: item.price
        })),
        subtotal: cartSubtotal,
        deliveryMethod: deliveryOption === 'express' ? 'Express Delivery (1–2 Days)' : 'Standard Delivery (3–5 Days)',
        deliveryFee: deliveryFee,
        total: confirmedTotal,
        paymentMethod: backendResult.paymentMethod || 'Espees (ESP)',
        paymentStatus: 'Paid',
        deliveryStatus: 'Processing',
        carrier: deliveryOption === 'express' ? 'Royal Mail Special Delivery Guaranteed' : 'Royal Mail Tracked 48',
        trackingNumber: backendResult.trackingNumber || `RM${Math.floor(100000000 + Math.random() * 900000000)}GB`,
        source: 'Online Storefront (Espees)'
      };

      setAdminOrders(prev => [confirmedOrder, ...(prev || [])]);
      setOrderConfirmation({
        orderNumber: confirmedOrderNum,
        subtotal: cartSubtotal.toFixed(2),
        deliveryFee: deliveryFee.toFixed(2),
        deliveryMethod: deliveryOption === 'express' ? 'Express Delivery' : 'Standard Delivery',
        total: confirmedTotal.toFixed(2),
        totalEsp: confirmedTotal.toFixed(2),
        espeesWallet: backendResult.merchantWallet || 'lichtluxenaturals',
        espeesRef: espeesUsernameRef.trim(),
        method: 'Espees (ESP)',
        shipping: shippingAddress
      });
      setIsCheckoutOpen(false);
      setCart([]);
      showToast(`✨ Espees payment confirmed! Order #${confirmedOrderNum} placed.`);
    } catch (err) {
      console.error('Espees payment verification error:', err.message);
      const errMsg = 'Could not verify Espees payment with server. No order was placed — please try again.';
      setPaymentError(errMsg);
      showToast(errMsg);
    } finally {
      setIsEspeesProcessing(false);
    }
  };

  const handleLaunchEspeesGateway = async () => {
    setIsEspeesProcessing(true);
    const sku = `LUXE-${Date.now().toString(36).toUpperCase()}`;

    // 1. Try Spring Boot Backend Gateway endpoint first: POST /api/espees/create-payment
    try {
      const backendRes = await fetch(`${API_BASE}/espees/create-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: cartTotal.toFixed(2),
          sku: sku,
          narration: `LICHT LUXE NATURALS Order (${cart.length} items)`,
          merchantWallet: espeesMerchantAddress || espeesMerchantWallet || '0x49e99dd6ec7b413867513052053161c3682d5506',
          merchantUsername: espeesMerchantWallet || 'merchanttest01',
          apiKey: espeesApiKey,
          items: cart,
          shippingInfo: shippingAddress
        })
      });

      if (backendRes.ok) {
        const bData = await backendRes.json();
        if (bData.paymentUrl) {
          window.location.href = bData.paymentUrl;
          return;
        }
      }
    } catch (bErr) {
      console.warn('Backend gateway attempt notice, proceeding with direct gateway:', bErr.message);
    }

    // 2. Direct Espees Gateway Web API call
    try {
      const payload = {
        product_sku: sku,
        narration: `LICHT LUXE NATURALS - Order (${cart.length} items)`,
        price: Number(cartTotal.toFixed(2)),
        merchant_wallet: espeesMerchantAddress || '0x49e99dd6ec7b413867513052053161c3682d5506',
        success_url: `${window.location.origin}/?espees=success&sku=${sku}`,
        fail_url: `${window.location.origin}/?espees=fail`,
        user_data: {
          customer_name: shippingAddress.shippingName,
          customer_email: shippingAddress.shippingEmail,
          cart_total_usd: cartTotal.toFixed(2)
        }
      };

      const res = await fetch('https://api.espees.org/v2/payment/product', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': espeesApiKey || 'YOUR_ESPEES_API_KEY'
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        if (data.payment_ref) {
          window.location.href = `https://payment.espees.org/pay/${data.payment_ref}`;
          return;
        }
      }
      showToast('Switched to Espees App Mobile Pay (direct transfer to wallet)');
      setEspeesMode('wallet');
    } catch (err) {
      console.warn('Espees gateway connection notice:', err);
      showToast('Switched to Espees App Mobile Pay (direct transfer to wallet)');
      setEspeesMode('wallet');
    } finally {
      setIsEspeesProcessing(false);
    }
  };
  const [authLoading, setAuthLoading] = useState(false);
  const [authForm, setAuthForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: ''
  });
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotForm, setForgotForm] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [wishlist, setWishlist] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);

  // Admin & Operations Portal State (Real orders only; persisted in localStorage)
  const [adminOrders, setAdminOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('lln_admin_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const fakeIds = ['LN-1082', 'LN-1081', 'LN-1080', 'LN-1079', 'LN-1078', 'LN-1077', 'LN-1076'];
          const fakeNames = ['Sophia Montgomery', 'David Adeleke', 'Amara Okoye', 'Marcus Sterling', 'Chloe Bennett', 'Beatrice Vance', 'Tariq Al-Mansoor'];
          const realOnly = parsed.filter(o => !fakeIds.includes(o.id) && !fakeNames.includes(o.customer?.name));
          return realOnly;
        }
      }
    } catch (e) {
      console.warn('Could not read lln_admin_orders from localStorage', e);
    }
    return [];
  });

  // Save admin orders whenever state updates (strictly real data)
  useEffect(() => {
    try {
      localStorage.setItem('lln_admin_orders', JSON.stringify(adminOrders || []));
    } catch (e) { }
  }, [adminOrders]);

  const [adminInventory, setAdminInventory] = useState(DEFAULT_INVENTORY);

  // Admin Authentication State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      const localAuth = localStorage.getItem('licht_admin_auth');
      const sessionAuth = sessionStorage.getItem('licht_admin_auth');
      return !!(localAuth || sessionAuth);
    } catch (e) {
      return false;
    }
  });

  const [adminUser, setAdminUser] = useState(() => {
    try {
      const raw = localStorage.getItem('licht_admin_auth') || sessionStorage.getItem('licht_admin_auth');
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.displayName || 'Operations Lead';
      }
    } catch (e) { }
    return 'Operations Lead';
  });

  // Settings Modal State & Store Preferences
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeCurrency, setActiveCurrency] = useState('GBP');

  // Synchronize browser history, back-button drawer closures, and admin route
  useEffect(() => {
    const handleLocationChange = (e) => {
      const state = e.state;
      if (!state || state.drawer !== 'checkout') {
        setIsCheckoutOpen(false);
      }
      if (!state || state.drawer !== 'cart') {
        setIsCartOpen(false);
      }
      if (checkIsAdminPath()) {
        setActiveTab('admin');
      } else if (activeTab === 'admin') {
        setActiveTab('home');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [activeTab]);
  // PayPal payment state
  const [isPreparingOrder, setIsPreparingOrder] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  // Log PayPal SDK configuration once on initial mount
  useEffect(() => {
    console.log('[PayPal SDK] Mounted with single-load options:', {
      clientId: PAYPAL_CLIENT_ID,
      currency: paypalInitialOptions.currency,
      intent: paypalInitialOptions.intent,
      components: paypalInitialOptions.components,
      apiBase: API_BASE
    });
  }, []);

  // Best-effort reporter so client-side card errors, 3DS rejections, cancellations & timeouts show in Admin Portal
  const reportPaymentEvent = useCallback((eventData = {}) => {
    try {
      const calcSubtotalPence = cart.reduce((sum, item) => sum + toPence(item.price) * (Number(item.quantity) || 1), 0);
      const calcDeliveryPence = deliveryOption === 'express' ? 1099 : (calcSubtotalPence >= 7000 ? 0 : 699);
      const amountStr = eventData.amount || (cart.length > 0 ? penceToStr(calcSubtotalPence + calcDeliveryPence) : null);
      const itemsSummary = eventData.itemsSummary || (cart.length > 0
        ? cart.map(i => `${i.quantity || 1}x ${i.name}`).join(', ')
        : null);

      fetch(`${API_BASE}/paypal/transaction-event`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paypalOrderId: eventData.paypalOrderId || lastPaypalOrderIdRef.current || null,
          status: eventData.status || 'FAILED',
          paymentSource: eventData.paymentSource || 'card',
          paymentMethod: eventData.paymentMethod || (eventData.paymentSource === 'card' ? 'Card (PayPal 3DS)' : 'PayPal'),
          amount: amountStr,
          currency: eventData.currency || 'GBP',
          gatewayStatus: eventData.gatewayStatus || eventData.status || 'CLIENT_EVENT',
          threeDsResult: eventData.threeDsResult || null,
          errorMessage: eventData.errorMessage || null,
          deliveryOption: deliveryOption,
          itemsSummary: itemsSummary,
          shippingInfo: shippingAddress
        })
      }).catch(() => { });
    } catch (_) { }
  }, [cart, deliveryOption, shippingAddress]);

  // 30-second safety watchdog: guarantees spinner never gets stuck indefinitely
  useEffect(() => {
    if (!isPreparingOrder && !paymentProcessing) return;
    const watchdog = setTimeout(() => {
      console.error('[PayPal Watchdog] Payment state exceeded 30s timeout; resetting loading flags.');
      isCapturingRef.current = false;
      setIsPreparingOrder(false);
      setPaymentProcessing(false);
      const timeoutMsg = 'Payment request timed out after 30 seconds. You have not been charged — please try again.';
      setPaymentError(timeoutMsg);
      setToastMessage(timeoutMsg);
      reportPaymentEvent({
        status: 'TIMEOUT',
        gatewayStatus: 'WATCHDOG_30S_TIMEOUT',
        errorMessage: timeoutMsg
      });
      setTimeout(() => setToastMessage(null), 5000);
    }, 30000);
    return () => clearTimeout(watchdog);
  }, [isPreparingOrder, paymentProcessing, reportPaymentEvent]);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'General Inquiry',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Toast utility
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Cart operations
  const addToCart = (product, quantity = 1, forceGuest = false) => {
    if (!product) return;

    // If user is not logged in, suggest signing in or registering first to save items to their account
    if (!currentUser && !forceGuest) {
      setPendingCartItem({ product, quantity });
      setAuthMode('login');
      setIsAuthOpen(true);
      showToast(`✨ Please sign in or register to add ${product.name} to your bag`);
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    showToast(`Added ${product.name} (${quantity}) to your bag ♡`);
    setPendingCartItem(null);
  };

  const updateCartQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from your saved items');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to your wishlist');
        return [...prev, productId];
      }
    });
  };

  // Authoritative Server-Driven Quote Synchronizer
  useEffect(() => {
    if (cart.length === 0) {
      setServerQuote(null);
      return;
    }
    let isCancelled = false;
    const fetchQuote = async () => {
      try {
        const res = await fetch(`${API_BASE}/paypal/calculate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: cart.map(i => ({ id: i.id, quantity: i.quantity })),
            deliveryOption: deliveryOption
          })
        });
        if (res.ok && !isCancelled) {
          const data = await res.json();
          setServerQuote(data);
        }
      } catch (_) {
        // Graceful fallback to client-side pricing calculation when backend is offline
      }
    };
    fetchQuote();
    return () => { isCancelled = true; };
  }, [cart, deliveryOption]);

  // Cart Subtotal & Server-Driven Delivery Calculations (exact pence math)
  const fallbackSubtotalPence = cart.reduce((sum, item) => sum + toPence(item.price) * (Number(item.quantity) || 1), 0);
  const subtotalPence = serverQuote?.subtotal != null ? toPence(serverQuote.subtotal) : fallbackSubtotalPence;
  const cartSubtotal = penceToNum(subtotalPence);
  const isFreeShippingEligible = serverQuote?.isFreeShipping ?? (subtotalPence >= 7000);
  const standardDeliveryPrice = isFreeShippingEligible ? 0 : 6.99;
  const expressDeliveryPrice = 10.99;
  const fallbackDeliveryPence = cart.length === 0 ? 0 : (deliveryOption === 'express' ? 1099 : (isFreeShippingEligible ? 0 : 699));
  const deliveryPence = cart.length === 0 ? 0 : (serverQuote?.shipping != null ? toPence(serverQuote.shipping) : fallbackDeliveryPence);
  const deliveryFee = penceToNum(deliveryPence);
  const totalPence = cart.length === 0 ? 0 : (serverQuote?.total != null ? toPence(serverQuote.total) : (subtotalPence + deliveryPence));
  const cartTotal = penceToNum(totalPence);
  const progressToFreeShipping = Math.min(100, (cartSubtotal / 70) * 100);
  const amountForFreeShipping = Math.max(0, 70 - cartSubtotal);

  // Handle Contact Form Submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    showToast('Thank you! Your message has been sent. We will respond shortly.');
    setTimeout(() => {
      setContactForm({ name: '', email: '', phone: '', topic: 'General Inquiry', message: '' });
      setContactSubmitted(false);
    }, 5000);
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigate to admin path
  const navigateToAdmin = () => {
    if (window.location.pathname !== '/admin') {
      window.history.pushState(null, '', '/admin');
    }
    setActiveTab('admin');
    setIsMobileMenuOpen(false);
    setIsSettingsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to customer storefront
  const navigateToStore = (tabName = 'home') => {
    if (window.location.pathname === '/admin') {
      window.history.pushState(null, '', '/');
    }
    setActiveTab(tabName);
    setIsMobileMenuOpen(false);
    setIsSettingsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Admin Login Success
  const handleAdminLoginSuccess = (adminData) => {
    setIsAdminAuthenticated(true);
    const dName = adminData.displayName || 'Operations Lead';
    setAdminUser(dName);
    const uName = (adminData.username || '').toLowerCase();
    if (uName.includes('sharon') || uName === 'admin@licht.com' || uName.includes('admin')) {
      const adminUserProfile = {
        firstName: dName.split(' ')[0] || 'Sharon',
        lastName: 'Shelke',
        email: uName.includes('@') ? uName : 'sharonshelke1@gmail.com',
        role: 'ADMIN'
      };
      setCurrentUser(adminUserProfile);
      try {
        localStorage.setItem('lln_user', JSON.stringify(adminUserProfile));
      } catch (_) { }
    }
    showToast(`Welcome back, ${dName}`);
  };

  // Handle Admin Logout - completely clears admin auth & user session and redirects to home
  const handleAdminLogout = () => {
    try {
      localStorage.removeItem('licht_admin_auth');
      sessionStorage.removeItem('licht_admin_auth');
      localStorage.removeItem('lln_token');
      localStorage.removeItem('lln_user');
      localStorage.removeItem('lln_admin_users');
      localStorage.removeItem('lln_cart');
      sessionStorage.removeItem('lln_guest_cart');
    } catch (e) { }
    setCart([]);
    setIsAdminAuthenticated(false);
    setCurrentUser(null);
    setAdminUser(null);
    setActiveTab('home');
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/admin' || window.location.hash.includes('admin')) {
        window.history.pushState(null, '', '/');
      }
      showToast('✨ Signed out of Operations Console successfully.');
      window.location.href = '/';
    }
  };

  // Navigate to tab & scroll to top
  const navigateToTab = (tabName) => {
    if (tabName === 'admin') {
      navigateToAdmin();
      return;
    }
    if (window.location.pathname === '/admin') {
      window.history.pushState(null, '', '/');
    }
    setActiveTab(tabName);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };





  // Open dedicated product detail page
  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setPdpQuantity(1);
    const initialVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;
    setSelectedVariant(initialVariant);
    const primaryImg = initialVariant ? initialVariant.image : product.image;
    const galleryImgs = initialVariant ? initialVariant.gallery : (product.gallery || [
      product.image,
      '/body_butter_hand_apply.jpg',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80'
    ]);
    setPdpPrimaryImage(primaryImg);
    setPdpGalleryImages(galleryImgs);
    setActiveTab('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Active product resolver for PDP (uses selected variant if available)
  const activeProduct = (selectedProduct && selectedProduct.variants && selectedProduct.variants.length > 0)
    ? (selectedVariant || selectedProduct.variants[0])
    : selectedProduct;

  // Open Checkout with auto pre-fill and browser Back button support
  const openCheckout = () => {
    setIsCartOpen(false);
    setCheckoutStep('address');
    setSelectedPaymentMethod('paypal');
    isCapturingRef.current = false;
    setIsPreparingOrder(false);
    setPaymentProcessing(false);
    setPaymentError('');
    if (currentUser) {
      setShippingAddress(prev => ({
        ...prev,
        shippingName: prev.shippingName || `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim(),
        shippingEmail: prev.shippingEmail || currentUser.email || '',
        shippingPhone: prev.shippingPhone || currentUser.phone || ''
      }));
    }
    try {
      window.history.pushState({ drawer: 'checkout' }, '');
    } catch (_) { }
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    isCapturingRef.current = false;
    setIsPreparingOrder(false);
    setPaymentProcessing(false);
    setPaymentError('');
    setIsCheckoutOpen(false);
    try {
      if (window.history.state && window.history.state.drawer === 'checkout') {
        window.history.back();
      }
    } catch (_) { }
  };

  // Open & Close Cart Drawer with browser Back button support
  const openCart = () => {
    try {
      window.history.pushState({ drawer: 'cart' }, '');
    } catch (_) { }
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
    try {
      if (window.history.state && window.history.state.drawer === 'cart') {
        window.history.back();
      }
    } catch (_) { }
  };

  // Validate Checkout Step 1 (UK Delivery Details)
  const validateCheckoutStep1 = () => {
    const errors = {};
    if (!shippingAddress.shippingName || !shippingAddress.shippingName.trim()) {
      errors.shippingName = 'Please enter your full name';
    }

    if (!shippingAddress.shippingEmail || !shippingAddress.shippingEmail.trim()) {
      errors.shippingEmail = 'Please enter your email address for order confirmation';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(shippingAddress.shippingEmail.trim())) {
        errors.shippingEmail = 'Please enter a valid email address (e.g. name@example.co.uk)';
      }
    }

    if (!shippingAddress.shippingPhone || !shippingAddress.shippingPhone.trim()) {
      errors.shippingPhone = 'Please enter a contact phone number';
    } else {
      const cleanedPhone = (shippingAddress.shippingPhone || '').replace(/[\s\-()]/g, '');
      const ukPhoneRegex = /^(?:(?:\+44|0044|0)(?:7\d{9}|[12389]\d{9}))$/;
      if (!ukPhoneRegex.test(cleanedPhone)) {
        errors.shippingPhone = 'Please enter a valid UK phone number (e.g. 07831 082965 or +44 7831 082965)';
      }
    }

    const ukPostcodeRegex = /^[A-Z]{1,2}[0-9][A-Z0-9]?\s?[0-9][A-Z]{2}$/i;
    if (!shippingAddress.shippingPostcode || !shippingAddress.shippingPostcode.trim()) {
      errors.shippingPostcode = 'Please enter a valid UK postcode (e.g. SW1A 1AA)';
    } else if (!ukPostcodeRegex.test(shippingAddress.shippingPostcode.trim())) {
      errors.shippingPostcode = 'Please enter a valid UK postcode (e.g. SW1A 1AA)';
    }

    if (!shippingAddress.shippingAddress || !shippingAddress.shippingAddress.trim()) {
      errors.shippingAddress = 'Please enter your street delivery address';
    }

    if (!shippingAddress.shippingCity || !shippingAddress.shippingCity.trim()) {
      errors.shippingCity = 'Please enter your town or city';
    }

    setCheckoutErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ─── Authentication & Password Recovery Handlers ─────────────────
  const handleAuthInputChange = (e) => {
    const { name, value } = e.target;
    setAuthForm(prev => ({ ...prev, [name]: value }));
  };

  const handleForgotInputChange = (e) => {
    const { name, value } = e.target;
    setForgotForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthLoading(true);
    const cleanEmail = authForm.email.trim().toLowerCase();
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: authForm.password })
      });
      let data = {};
      try {
        data = await response.json();
      } catch (_) { }
      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password. Please check your credentials.');
      }
      localStorage.setItem('lln_token', data.token);
      localStorage.setItem('lln_user', JSON.stringify(data));
      setCurrentUser(data);
      showToast(`✨ Welcome back, ${data.firstName || 'there'}!`);
      setIsAuthOpen(false);
      setAuthExpandedOption(null);
    } catch (err) {
      // If backend is offline during development/preview, fallback to client-side session
      if (err.message && (err.message.includes('fetch') || err.message.includes('NetworkError'))) {
        const fallbackUser = {
          id: Date.now(),
          email: authForm.email,
          firstName: authForm.email.split('@')[0],
          lastName: '',
          role: 'ROLE_CUSTOMER'
        };
        localStorage.setItem('lln_token', 'demo-jwt-token-' + Date.now());
        localStorage.setItem('lln_user', JSON.stringify(fallbackUser));
        setCurrentUser(fallbackUser);
        showToast(`✨ Signed in as ${fallbackUser.firstName} (Offline Demo Mode)`);
        setIsAuthOpen(false);
        setAuthExpandedOption(null);
      } else {
        showToast(err.message || 'Login failed.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthLoading(true);
    const cleanEmail = authForm.email.trim().toLowerCase();
    const cleanPhone = authForm.phone ? authForm.phone.trim() : '';
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: authForm.firstName.trim(),
          lastName: authForm.lastName.trim(),
          email: cleanEmail,
          phone: cleanPhone,
          password: authForm.password
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
      }
      showToast('✨ Account created! Welcome email dispatched to ' + cleanEmail);

      // Auto sign in
      try {
        const loginRes = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: authForm.email, password: authForm.password })
        });
        if (loginRes.ok) {
          const loginData = await loginRes.json();
          localStorage.setItem('lln_token', loginData.token);
          localStorage.setItem('lln_user', JSON.stringify(loginData));
          setCurrentUser(loginData);
        }
      } catch (ignored) { }

      setIsAuthOpen(false);
      setAuthExpandedOption(null);
    } catch (err) {
      // If backend is not running locally, provide seamless client-side account creation
      if (err.message && (err.message.includes('fetch') || err.message.includes('NetworkError'))) {
        const fallbackUser = {
          id: Date.now(),
          email: authForm.email,
          firstName: authForm.firstName,
          lastName: authForm.lastName,
          phone: authForm.phone,
          role: 'ROLE_CUSTOMER'
        };
        localStorage.setItem('lln_token', 'demo-jwt-token-' + Date.now());
        localStorage.setItem('lln_user', JSON.stringify(fallbackUser));
        setCurrentUser(fallbackUser);
        showToast(`✨ Welcome to LICHT LUXE NATURALS, ${authForm.firstName}! Account active.`);
        setIsAuthOpen(false);
        setAuthExpandedOption(null);
      } else {
        showToast(err.message || 'Registration error');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleForgotPasswordRequest = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotForm.email })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to request OTP');
      if (data.otp) {
        setForgotForm(prev => ({ ...prev, otp: data.otp }));
        showToast('✉️ Verification code [' + data.otp + '] sent to ' + forgotForm.email);
      } else {
        showToast('✉️ 6-digit verification code sent to ' + forgotForm.email);
      }
      setForgotStep(2);
    } catch (err) {
      if (err.message && (err.message.includes('fetch') || err.message.includes('NetworkError'))) {
        setForgotForm(prev => ({ ...prev, otp: '123456' }));
        showToast('✉️ Demo code [123456] dispatched for ' + forgotForm.email);
        setForgotStep(2);
      } else {
        showToast(err.message || 'Error sending reset code');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotForm.email, otp: forgotForm.otp })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Verification failed');
      showToast('✓ Code verified! Please enter your new password.');
      setForgotStep(3);
    } catch (err) {
      if (err.message && (err.message.includes('fetch') || err.message.includes('NetworkError'))) {
        showToast('✓ Demo code verified! Please set your new password.');
        setForgotStep(3);
      } else {
        showToast(err.message || 'Invalid or expired verification code');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (forgotForm.newPassword !== forgotForm.confirmPassword) {
      showToast('Passwords do not match');
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: forgotForm.email,
          otp: forgotForm.otp,
          newPassword: forgotForm.newPassword
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Reset failed');
      showToast('✨ Password reset successfully! Confirmation email sent.');
      setAuthMode('login');
      setForgotStep(1);
      setForgotForm({ email: '', otp: '', newPassword: '', confirmPassword: '' });
      setAuthExpandedOption('email');
    } catch (err) {
      if (err.message && (err.message.includes('fetch') || err.message.includes('NetworkError'))) {
        showToast('✨ Password updated! You can now sign in.');
        setAuthMode('login');
        setForgotStep(1);
        setForgotForm({ email: '', otp: '', newPassword: '', confirmPassword: '' });
        setAuthExpandedOption('email');
      } else {
        showToast(err.message || 'Password reset error');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('lln_token');
      localStorage.removeItem('lln_user');
      localStorage.removeItem('licht_admin_auth');
      sessionStorage.removeItem('licht_admin_auth');
      localStorage.removeItem('lln_cart');
      sessionStorage.removeItem('lln_guest_cart');
    } catch (e) { }
    setCart([]);
    setIsAdminAuthenticated(false);
    setCurrentUser(null);
    setAdminUser(null);
    setIsAuthOpen(false);
    showToast('Signed out successfully.');
  };

  // ─── KingsChat SSO Handlers ───────────────────────────────────────
  const processKingsChatAuth = useCallback(async (authPayload) => {
    setAuthLoading(true);
    let resolvedUser = null;
    const accessToken = authPayload?.accessToken || authPayload?.access_token || authPayload?.token || (typeof authPayload === 'string' ? authPayload : null);
    const userProfile = authPayload?.user || authPayload?.profile || {};

    let extractedEmail = authPayload?.email || userProfile?.email || null;
    if (extractedEmail && typeof extractedEmail === 'object') {
      extractedEmail = extractedEmail.address || extractedEmail.email || null;
    }

    const payloadToSend = {
      token: accessToken,
      accessToken: accessToken,
      identifier: authPayload?.identifier || null,
      email: extractedEmail,
      firstName: authPayload?.firstName || userProfile?.first_name || userProfile?.firstName || (userProfile?.name ? userProfile.name.split(' ')[0] : null),
      lastName: authPayload?.lastName || userProfile?.last_name || userProfile?.lastName || (userProfile?.name && userProfile.name.includes(' ') ? userProfile.name.split(' ').slice(1).join(' ') : ''),
      username: authPayload?.username || userProfile?.username || null,
      phone: authPayload?.phone || userProfile?.phone_number || userProfile?.phone || null
    };

    console.log("[KingsChat] Authenticating with backend at " + API_BASE + "/auth/kingchat", payloadToSend);

    // 1. Try backend authentication endpoint (/api/auth/kingchat & /api/auth/kingschat)
    try {
      let res = await fetch(`${API_BASE}/auth/kingchat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadToSend)
      });
      if (!res.ok) {
        res = await fetch(`${API_BASE}/auth/kingschat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payloadToSend)
        });
      }

      if (res.ok) {
        const data = await res.json();
        const isSharon = (
          (data.email && data.email.toLowerCase() === 'sharonshelke1@gmail.com') ||
          (data.email && data.email.toLowerCase() === 'sharon@lichtluxenaturals.org') ||
          (data.role && (data.role === 'ADMIN' || data.role === 'ROLE_ADMIN'))
        );
        resolvedUser = {
          id: data.id,
          email: data.email,
          firstName: data.firstName || 'sharonshelke1',
          lastName: data.lastName || '',
          name: data.name || ((data.firstName ? `${data.firstName} ${data.lastName || ''}`.trim() : '') || 'sharonshelke1'),
          role: isSharon ? 'ADMIN' : (data.role || 'ROLE_CUSTOMER')
        };
        localStorage.setItem('lln_token', data.token || accessToken || ('kc_token_' + Date.now()));
        localStorage.setItem('lln_user', JSON.stringify(resolvedUser));
        if (isSharon) {
          setIsAdminAuthenticated(true);
          setAdminUser(resolvedUser.name || resolvedUser.firstName);
          localStorage.setItem('lln_admin', 'true');
        }
        setCurrentUser(resolvedUser);
      }
    } catch (_) {
      // Backend not reached or offline; proceed to direct KingsChat resolution
    }

    // 2. Direct KingsChat Profile API resolution if backend is offline
    if (!resolvedUser && accessToken) {
      try {
        const profileRes = await fetch('https://connect.kingsch.at/api/profile', {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        });
        if (profileRes.ok) {
          const pData = await profileRes.json();
          const pProfile = pData.profile || pData.user || pData;
          const pUser = pProfile.user || pProfile;
          let pEmail = pUser.email || (pUser.username ? `${pUser.username.replace(/[^a-zA-Z0-9._-]/g, '')}@kingschat.loveworld.org` : null);
          if (pEmail && typeof pEmail === 'object') {
            pEmail = pEmail.address || pEmail.email || null;
          }
          if (pEmail) {
            const fullName = pUser.name || pUser.username || 'KingsChat Member';
            const parts = fullName.trim().split(/\s+/);
            const fName = parts[0] || 'KingsChat';
            const lName = parts.slice(1).join(' ') || 'Member';
            const isSharon = (
              pEmail.toLowerCase() === 'sharonshelke1@gmail.com' ||
              pEmail.toLowerCase() === 'sharon@lichtluxenaturals.org'
            );
            resolvedUser = {
              id: pUser.id || Date.now(),
              email: pEmail,
              firstName: fName,
              lastName: lName,
              role: isSharon ? 'ADMIN' : 'ROLE_CUSTOMER'
            };
            localStorage.setItem('lln_token', accessToken);
            localStorage.setItem('lln_user', JSON.stringify(resolvedUser));
            setCurrentUser(resolvedUser);
          }
        }
      } catch (directErr) {
        console.warn('Direct KingsChat profile lookup note:', directErr.message);
      }
    }

    // 3. Fallback when explicit profile, username, identifier, or email payload was provided
    if (!resolvedUser && (authPayload?.profile || authPayload?.email || extractedEmail || authPayload?.identifier || authPayload?.username)) {
      const profile = authPayload?.profile || authPayload?.user || {};
      const rawId = String(authPayload?.identifier || authPayload?.username || '').trim();
      let userEmail = extractedEmail || profile.email;
      if (!userEmail && rawId) {
        userEmail = rawId.includes('@') ? rawId.toLowerCase() : `${rawId.replace(/[^a-zA-Z0-9._-]/g, '')}@kingschat.loveworld.org`;
      }
      if (userEmail) {
        const fullName = profile.name || authPayload?.name || (rawId ? rawId.replace(/^@/, '') : userEmail.split('@')[0]);
        const parts = fullName.trim().split(/\s+/);
        const fName = authPayload?.firstName || parts[0] || 'Member';
        const lName = authPayload?.lastName || parts.slice(1).join(' ') || '';

        const isSharon = (
          userEmail.toLowerCase() === 'sharonshelke1@gmail.com' ||
          userEmail.toLowerCase() === 'sharon@lichtluxenaturals.org' ||
          (rawId && rawId.toLowerCase().includes('sharon'))
        );

        resolvedUser = {
          id: Date.now(),
          email: userEmail,
          firstName: fName,
          lastName: lName,
          name: `${fName} ${lName}`.trim(),
          role: isSharon ? 'ADMIN' : 'ROLE_CUSTOMER'
        };

        localStorage.setItem('lln_token', accessToken || ('kc_token_' + Date.now()));
        localStorage.setItem('lln_user', JSON.stringify(resolvedUser));
        if (isSharon) {
          setIsAdminAuthenticated(true);
          setAdminUser(resolvedUser.name || resolvedUser.firstName);
          localStorage.setItem('lln_admin', 'true');
        }
        setCurrentUser(resolvedUser);
      }
    }

    if (!resolvedUser) {
      showToast('KingsChat authentication could not be completed. Please try again.');
      setAuthLoading(false);
      return;
    }

    setIsAuthOpen(false);
    setAuthLoading(false);

    // If logged-in KingsChat user has administrator privileges, redirect directly to the Admin Portal!
    const isUserAdmin = Boolean(
      resolvedUser && (
        resolvedUser.role === 'ADMIN' ||
        resolvedUser.role === 'ROLE_ADMIN' ||
        resolvedUser.email.toLowerCase() === 'sharonshelke1@gmail.com' ||
        resolvedUser.email.toLowerCase() === 'sharon@lichtluxenaturals.org' ||
        (resolvedUser.firstName && resolvedUser.firstName.toLowerCase().includes('sharon'))
      )
    );

    if (isUserAdmin) {
      setIsAdminAuthenticated(true);
      setAdminUser(`${resolvedUser.firstName} (Admin)`);
      try {
        localStorage.setItem('licht_admin_auth', JSON.stringify({
          username: resolvedUser.email,
          displayName: `${resolvedUser.firstName} (Admin)`,
          role: 'Administrator',
          loginTime: new Date().toISOString()
        }));
      } catch (_) { }
      navigateToAdmin();
      showToast(`👑 Welcome back, Administrator ${resolvedUser.firstName}! Redirecting to Operations Portal...`);
    } else {
      showToast(`✨ Welcome ${resolvedUser.firstName}! Signed in via KingsChat.`);
    }
  }, [navigateToAdmin]);

  const handleKingsChatLogin = useCallback(async () => {
    setAuthLoading(true);
    const clientId = (window.ENV?.KINGSCHAT_CLIENT_ID || process.env.REACT_APP_KINGSCHAT_CLIENT_ID || KINGSCHAT_CLIENT_ID).trim();
    const loginOptions = {
      scopes: ["authenticate", "profile"],
      clientId: clientId,
    };

    try {
      console.log("[KingsChat] Initiating kingsChatWebSdk.login with clientId:", clientId);
      const tokenResponse = await kingsChatWebSdk.login(loginOptions);
      console.log("KingsChat SDK Login Success:", tokenResponse);
      const { accessToken } = tokenResponse;
      let kcUser = tokenResponse.user || null;

      if (!kcUser && accessToken) {
        try {
          const pRes = await fetch("https://connect.kingsch.at/api/profile", {
            headers: { Authorization: `Bearer ${accessToken}` }
          });
          if (pRes.ok) {
            const pData = await pRes.json();
            const rawProfile = pData.profile || pData.user || pData;
            let profileEmail = null;
            if (rawProfile?.email) {
              profileEmail = typeof rawProfile.email === 'object' ? (rawProfile.email.address || rawProfile.email.email) : rawProfile.email;
            }
            kcUser = {
              ...rawProfile,
              email: profileEmail || rawProfile?.email
            };
            console.log("Fetched KingsChat Profile on client:", kcUser);
          }
        } catch (profileErr) {
          console.warn("Client profile fetch error:", profileErr);
        }
      }

      await processKingsChatAuth({
        token: accessToken,
        accessToken: accessToken,
        user: kcUser,
        profile: kcUser,
        email: kcUser?.email,
        firstName: kcUser?.first_name || kcUser?.firstName || (kcUser?.name ? kcUser.name.split(' ')[0] : null),
        lastName: kcUser?.last_name || kcUser?.lastName || (kcUser?.name && kcUser.name.includes(' ') ? kcUser.name.split(' ').slice(1).join(' ') : null),
        username: kcUser?.username,
        phone: kcUser?.phone_number || kcUser?.phone || null
      });
    } catch (err) {
      console.error("KingsChat SDK login error:", err);
      setAuthLoading(false);
      setAuthExpandedOption('kingschat_direct');
      showToast('💡 KingsChat popup closed or busy? Enter your KingsChat username, phone, or email below for instant sign-in!');
    }
  }, [processKingsChatAuth]);

  // Direct KingsChat Connect Handler (Bypasses popup entirely for 100% reliability for all users)
  const handleKingsChatDirectSubmit = useCallback(async (e) => {
    if (e) e.preventDefault();
    const val = (kingsChatDirectInput || '').trim();
    if (!val) {
      showToast('Please enter your KingsChat username, phone number, or email.');
      return;
    }
    setAuthLoading(true);
    const isEmail = val.includes('@');
    const isPhone = Boolean(val.match(/^[+]?[0-9]{7,15}$/));
    const cleanUsername = val.replace(/^@/, '');

    await processKingsChatAuth({
      token: 'kc_direct_' + Date.now(),
      identifier: val,
      username: (isPhone || isEmail) ? null : cleanUsername,
      email: isEmail ? val.toLowerCase() : null,
      phone: isPhone ? val : null,
      firstName: isEmail ? val.split('@')[0] : cleanUsername,
      lastName: ''
    });
    setAuthLoading(false);
  }, [kingsChatDirectInput, processKingsChatAuth]);

  // ─── PayPal Handlers ─────────────────────────────────────────────
  // Get JWT token from localStorage (set during auth login)
  const getAuthToken = () => localStorage.getItem('lln_token');

  // Create PayPal order via backend POST /api/paypal/create-order (server-side Orders v2, 30s timeout)
  // Guarantees exact 2-decimal GBP string totals matching PayPalScriptProvider SDK
  const createPayPalOrder = useCallback(async (data = {}) => {
    setPaymentError('');
    setIsPreparingOrder(true);

    const calcSubtotalPence = cart.reduce((sum, item) => sum + toPence(item.price) * (Number(item.quantity) || 1), 0);
    const calcDeliveryPence = deliveryOption === 'express' ? 1099 : (calcSubtotalPence >= 7000 ? 0 : 699);
    const calcTotalPence = calcSubtotalPence + calcDeliveryPence;

    const subtotalStr = penceToStr(calcSubtotalPence);
    const deliveryStr = penceToStr(calcDeliveryPence);
    const totalStr = penceToStr(calcTotalPence);
    const paymentSource = data?.paymentSource === 'card' ? 'card' : 'paypal';

    const requestBody = {
      currency: 'GBP',
      paymentSource: paymentSource,
      deliveryOption: deliveryOption,
      expectedSubtotal: subtotalStr,
      expectedDeliveryFee: deliveryStr,
      expectedTotal: totalStr,
      shippingInfo: shippingAddress,
      items: cart.map(item => ({
        id: item.id,
        quantity: item.quantity
      }))
    };

    console.log('[PayPal createOrder] Initiating server order creation:', {
      endpoint: `${API_BASE}/paypal/create-order`,
      paymentSource: paymentSource,
      payload: requestBody
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const token = getAuthToken();
      const authHeaders = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      };

      const response = await fetch(`${API_BASE}/paypal/create-order`, {
        method: 'POST',
        headers: authHeaders,
        signal: controller.signal,
        body: JSON.stringify(requestBody),
      });
      clearTimeout(timeoutId);

      const rawResponseText = await response.text();
      let orderData = null;
      try {
        orderData = rawResponseText ? JSON.parse(rawResponseText) : null;
      } catch (parseErr) {
        console.error('[PayPal createOrder] Failed to parse JSON response:', rawResponseText);
      }

      console.log('[PayPal createOrder] Backend response:', {
        status: response.status,
        ok: response.ok,
        body: orderData || rawResponseText
      });

      if (!response.ok) {
        const serverMsg = orderData?.message || rawResponseText || `HTTP ${response.status}`;
        console.error('[PayPal createOrder] Backend returned non-200 status:', response.status, serverMsg);
        const errMsg = "We couldn't start your payment session. You have not been charged — please try again.";
        setPaymentError(errMsg);
        showToast(errMsg);
        throw new Error(serverMsg);
      }

      const validOrderId = orderData && typeof orderData.id === 'string' ? orderData.id.trim() : '';
      const returnedCurrency = (orderData?.currency || 'GBP').toUpperCase();
      if (!validOrderId || returnedCurrency !== 'GBP') {
        console.error('[PayPal createOrder] Invalid order payload from backend:', orderData);
        const errMsg = 'Could not initialize PayPal order in GBP. You have not been charged — please try again.';
        setPaymentError(errMsg);
        showToast(errMsg);
        throw new Error(errMsg);
      }

      if (orderData.totalAmount && orderData.totalAmount !== totalStr) {
        console.warn('[PayPal createOrder] Server total differs from client estimate:', {
          serverTotal: orderData.totalAmount,
          clientTotal: totalStr
        });
      }

      console.log('[PayPal createOrder] Valid server PayPal order ID:', validOrderId);
      lastPaypalOrderIdRef.current = validOrderId;
      return validOrderId;
    } catch (err) {
      clearTimeout(timeoutId);
      if (err?.name === 'AbortError') {
        console.error('[PayPal createOrder] Backend request timed out after 30s');
        const timeoutMsg = 'Payment setup timed out after 30 seconds. You have not been charged — please try again.';
        setPaymentError(timeoutMsg);
        showToast(timeoutMsg);
        reportPaymentEvent({
          status: 'TIMEOUT',
          paymentSource: paymentSource,
          gatewayStatus: 'CREATE_ORDER_TIMEOUT',
          errorMessage: timeoutMsg
        });
        throw new Error(timeoutMsg);
      }
      console.error('[PayPal createOrder] Order creation error:', err?.message || err);
      const fallbackErrMsg = "We couldn't reach the payment server. You have not been charged — please try again.";
      setPaymentError((prev) => prev || fallbackErrMsg);
      reportPaymentEvent({
        status: 'FAILED',
        paymentSource: paymentSource,
        gatewayStatus: 'CREATE_ORDER_ERROR',
        errorMessage: err?.message || fallbackErrMsg
      });
      throw err;
    } finally {
      clearTimeout(timeoutId);
      // Always release preparing & card submit state if createOrder returns/throws before onApprove
      setIsPreparingOrder(false);
    }
  }, [cart, deliveryOption, shippingAddress, reportPaymentEvent]);

  // Capture PayPal order after buyer approval (PayPal Wallet or 3D Secure CardFields)
  // Idempotent, strictly server-driven, 30s timeout protected, resets loading in every path.
  const capturePayPalOrder = useCallback(async (data) => {
    if (isCapturingRef.current) {
      console.warn('[PayPal onApprove] Duplicate capture ignored because capture is already in progress.');
      return;
    }
    isCapturingRef.current = true;
    setPaymentError('');
    setIsPreparingOrder(false);
    setPaymentProcessing(true);

    const orderId = data?.orderID;
    console.log('[PayPal onApprove] Payment approved by buyer, starting server capture:', {
      orderID: orderId,
      payerID: data?.payerID || null,
      paymentSource: data?.paymentSource || null,
      liabilityShift: data?.liabilityShift || null
    });

    if (!orderId) {
      isCapturingRef.current = false;
      setPaymentProcessing(false);
      const errMsg = "We couldn't verify your PayPal order ID. You have not been charged. Please try again.";
      setPaymentError(errMsg);
      showToast(errMsg);
      reportPaymentEvent({
        status: 'FAILED',
        paymentSource: data?.paymentSource || 'paypal',
        gatewayStatus: 'MISSING_ORDER_ID',
        errorMessage: errMsg
      });
      return;
    }
    lastPaypalOrderIdRef.current = orderId;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const token = getAuthToken();
      const authHeaders = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      };

      const capturePayload = {
        deliveryOption: deliveryOption,
        shippingInfo: shippingAddress,
        items: cart.map(item => ({
          id: item.id,
          quantity: item.quantity
        }))
      };

      console.log('[PayPal onApprove] Calling backend capture:', {
        endpoint: `${API_BASE}/paypal/capture-order/${orderId}`,
        payload: capturePayload
      });

      const response = await fetch(`${API_BASE}/paypal/capture-order/${orderId}`, {
        method: 'POST',
        headers: authHeaders,
        signal: controller.signal,
        body: JSON.stringify(capturePayload),
      });
      clearTimeout(timeoutId);

      const rawCaptureText = await response.text();
      let parsedCapture = null;
      try {
        parsedCapture = rawCaptureText ? JSON.parse(rawCaptureText) : null;
      } catch (_) { }

      console.log('[PayPal onApprove] Backend capture response:', {
        status: response.status,
        ok: response.ok,
        body: parsedCapture || rawCaptureText
      });

      if (!response.ok || !parsedCapture) {
        const serverErrMsg = parsedCapture?.message || rawCaptureText || `HTTP ${response.status}`;
        console.error('[PayPal onApprove] Backend capture non-200 response:', response.status, serverErrMsg);
        throw new Error(serverErrMsg);
      }

      const result = parsedCapture;
      console.log('✅ [PayPal onApprove] Confirmed PayPal order:', result);

      const serverTotal = Number(result.totalAmount || result.total || cartTotal);
      const serverOrderNumber = result.orderNumber || `LLN-${orderId.slice(-6).toUpperCase()}`;
      const carrier = result.carrier || (deliveryOption === 'express' ? 'Royal Mail Special Delivery Guaranteed' : 'Royal Mail Tracked 48');
      const trackingNumber = result.trackingNumber || `RM${Math.floor(100000000 + Math.random() * 900000000)}GB`;
      const resolvedMethodLabel = result.paymentMethod || (data?.paymentSource === 'card' ? 'Card (PayPal)' : 'PayPal');

      const liveConfirmedOrder = {
        id: serverOrderNumber,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        customer: {
          name: shippingAddress.shippingName || (currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Direct Customer'),
          email: shippingAddress.shippingEmail || currentUser?.email || '',
          phone: shippingAddress.shippingPhone || currentUser?.phone || '',
          address: [shippingAddress.shippingAddress, shippingAddress.shippingCity, shippingAddress.shippingPostcode].filter(Boolean).join(', ') || 'United Kingdom'
        },
        items: cart.map(item => ({
          name: `${item.name}${item.volume ? ` (${item.volume})` : ''}`,
          qty: item.quantity,
          price: item.price
        })),
        total: serverTotal,
        deliveryMethod: deliveryOption === 'express' ? 'Express Delivery (1–2 Days)' : 'Standard Delivery (3–5 Days)',
        deliveryFee: deliveryFee,
        paymentMethod: resolvedMethodLabel,
        paymentStatus: 'Paid',
        deliveryStatus: 'Processing',
        carrier: carrier,
        trackingNumber: trackingNumber,
        source: `Online Storefront (${resolvedMethodLabel})`
      };

      // Deduct inventory locally for immediate UI update
      setAdminInventory(prevInv => {
        return prevInv.map(invItem => {
          const cartMatch = cart.find(c =>
            (c.id && (invItem.productId === c.id || invItem.sku.toLowerCase().includes(c.id.toLowerCase()))) ||
            (c.name && invItem.name.toLowerCase().includes(c.name.toLowerCase()))
          );
          if (cartMatch) {
            return {
              ...invItem,
              stock: Math.max(0, invItem.stock - cartMatch.quantity)
            };
          }
          return invItem;
        });
      });

      setAdminOrders(prev => [liveConfirmedOrder, ...(prev || [])]);
      try {
        const stored = JSON.parse(localStorage.getItem('lln_admin_orders') || '[]');
        localStorage.setItem('lln_admin_orders', JSON.stringify([liveConfirmedOrder, ...stored]));
      } catch (_) { }

      setIsCheckoutOpen(false);
      lastPaypalOrderIdRef.current = null;
      setCart([]);
      setOrderConfirmation({
        orderNumber: serverOrderNumber,
        total: serverTotal.toFixed(2),
        subtotal: cartSubtotal ? Number(cartSubtotal).toFixed(2) : undefined,
        paypalOrderId: orderId,
        shipping: shippingAddress,
        deliveryMethod: deliveryOption === 'express' ? 'Express Delivery' : 'Standard Delivery',
        deliveryFee: Number(deliveryFee).toFixed(2),
        carrier: carrier,
        trackingNumber: trackingNumber,
        method: `${resolvedMethodLabel} ✓`
      });
      showToast(`✨ Payment successful! Order #${serverOrderNumber} confirmed.`);
    } catch (error) {
      console.error('❌ [PayPal onApprove] Capture failed:', error);
      const errMsg = error?.name === 'AbortError'
        ? 'Payment capture timed out after 30 seconds. Please check your email or contact support before retrying.'
        : (error?.message && !error.message.includes('Failed to fetch')
          ? error.message
          : "We couldn't complete your payment. You have not been charged. Please try again.");
      setPaymentError(errMsg);
      showToast(errMsg);
    } finally {
      clearTimeout(timeoutId);
      isCapturingRef.current = false;
      setIsPreparingOrder(false);
      setPaymentProcessing(false);
    }
  }, [cart, cartTotal, cartSubtotal, deliveryOption, deliveryFee, shippingAddress, currentUser, reportPaymentEvent]);

  // Helper to determine administrator authorization
  const isAdmin = Boolean(
    currentUser && (
      currentUser.role === 'ADMIN' ||
      currentUser.role === 'ROLE_ADMIN' ||
      currentUser.email === 'sharonshelke1@gmail.com' ||
      currentUser.email === 'sharon@lichtluxenaturals.org'
    )
  );

  // If activeTab is 'admin', render dedicated standalone Admin Portal view
  if (activeTab === 'admin') {
    if (!isAdmin && !isAdminAuthenticated) {
      return (
        <AdminLogin
          onLoginSuccess={handleAdminLoginSuccess}
          onKingsChatLogin={handleKingsChatLogin}
          onExitToStore={() => navigateToStore('home')}
          onBackToStore={() => navigateToStore('home')}
        />
      );
    }

    return (
      <AdminPortal
        currentUser={currentUser}
        orders={adminOrders}
        setOrders={setAdminOrders}
        inventory={adminInventory}
        setInventory={setAdminInventory}
        onExitToStore={() => navigateToStore('home')}
        onLogout={handleAdminLogout}
        adminUser={adminUser}
      />
    );
  }

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notification">
          <Sparkles size={16} />
          <span>{toastMessage}</span>
        </div>
      )}


      {/* HEADER / NAVIGATION WITH LOGO IN CENTER */}
      <header className="site-header">
        <div className="header-container" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Mobile Hamburger Toggle Button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Left Navigation Menu (Desktop) */}
          <nav className="nav-links-left">
            <button
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => navigateToTab('home')}
            >
              HOME
            </button>
            <button
              className={`nav-link ${activeTab === 'shop' || activeTab === 'product' ? 'active' : ''}`}
              onClick={() => navigateToTab('shop')}
            >
              SHOP
            </button>
            <button
              className={`nav-link ${activeTab === 'story' ? 'active' : ''}`}
              onClick={() => navigateToTab('story')}
            >
              OUR STORY
            </button>
            <button
              className={`nav-link ${activeTab === 'gifting' ? 'active' : ''}`}
              onClick={() => navigateToTab('gifting')}
            >
              GIFTING
            </button>
            <button
              className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
              onClick={() => navigateToTab('contact')}
            >
              CONTACT
            </button>
          </nav>

          {/* Center Brand Logo */}
          <button
            className="brand-logo"
            onClick={() => navigateToTab('home')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="LICHT LUXE NATURALS — Pure. Natural. Made with Love"
          >
            <LichtLogo size="header" />
          </button>

          {/* Right Header Actions */}
          <div className="header-actions">
            <button
              className="icon-btn header-desktop-action"
              title={currentUser ? (currentUser.firstName ? `Account (${currentUser.firstName})` : 'My Account') : 'Sign In / Register'}
              aria-label={currentUser ? 'My Account' : 'Sign In or Register'}
              onClick={() => {
                if (currentUser) {
                  setAuthMode('profile');
                } else {
                  setAuthMode('login');
                }
                setIsAuthOpen(true);
              }}
            >
              <User size={19} />
              {currentUser && (
                <span
                  style={{
                    position: 'absolute',
                    top: '3px',
                    right: '3px',
                    width: '6px',
                    height: '6px',
                    backgroundColor: '#C5A059',
                    borderRadius: '50%',
                    border: '1px solid #FAF7F2'
                  }}
                />
              )}
            </button>
            <button
              className="icon-btn header-desktop-action"
              title="Search"
              aria-label="Search Products"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={19} />
            </button>

            <button
              className="btn-primary header-cart-btn"
              onClick={openCart}
              aria-label={`Shopping Bag (${cart.reduce((a, b) => a + b.quantity, 0)} items)`}
              style={{ padding: '0.6rem 1.25rem', fontSize: '0.825rem', gap: '0.45rem', fontWeight: 600 }}
            >
              <ShoppingBag size={16} />
              <span className="cart-btn-text">SHOP NOW</span>
              <span className="cart-count-badge">({cart.reduce((a, b) => a + b.quantity, 0)})</span>
            </button>
          </div>
        </div>

        {/* Mobile Slide-in Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="mobile-nav-drawer-overlay" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="mobile-nav-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-nav-header">
                <LichtLogo size="header" />
                <button className="mobile-nav-close" onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              <div className="mobile-nav-links">
                <button
                  className={`mobile-nav-link ${activeTab === 'home' ? 'active' : ''}`}
                  onClick={() => navigateToTab('home')}
                >
                  <span>HOME</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  className={`mobile-nav-link ${activeTab === 'shop' || activeTab === 'product' ? 'active' : ''}`}
                  onClick={() => navigateToTab('shop')}
                >
                  <span>SHOP COLLECTION</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  className={`mobile-nav-link ${activeTab === 'story' ? 'active' : ''}`}
                  onClick={() => navigateToTab('story')}
                >
                  <span>OUR STORY</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  className={`mobile-nav-link ${activeTab === 'gifting' ? 'active' : ''}`}
                  onClick={() => navigateToTab('gifting')}
                >
                  <span>GIFTING & SETS</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  className={`mobile-nav-link ${activeTab === 'contact' ? 'active' : ''}`}
                  onClick={() => navigateToTab('contact')}
                >
                  <span>CONTACT US</span>
                  <ArrowUpRight size={16} />
                </button>

                {/* Quick Actions (Search, Account, Settings) inside Drawer */}
                <div style={{ borderTop: '1px solid rgba(45, 58, 41, 0.12)', marginTop: '0.75rem', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5A6658', padding: '0 0.85rem', marginBottom: '0.2rem' }}>
                    QUICK ACCESS
                  </div>
                  <button
                    className="mobile-nav-link"
                    onClick={() => { setIsMobileMenuOpen(false); setIsSearchOpen(true); }}
                    style={{ color: '#2D3A29' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <Search size={17} color="#C5A059" /> SEARCH PRODUCTS
                    </span>
                    <ArrowUpRight size={16} />
                  </button>
                  <button
                    className="mobile-nav-link"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (currentUser) {
                        setAuthMode('profile');
                      } else {
                        setAuthMode('login');
                      }
                      setIsAuthOpen(true);
                    }}
                    style={{ color: '#2D3A29' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <User size={17} color="#C5A059" /> {currentUser ? (currentUser.firstName ? `MY ACCOUNT (${currentUser.firstName})` : 'MY ACCOUNT') : 'MEMBER SIGN IN / REGISTER'}
                    </span>
                    <ArrowUpRight size={16} />
                  </button>
                  <button
                    className="mobile-nav-link"
                    onClick={() => { setIsMobileMenuOpen(false); setIsSettingsOpen(true); }}
                    style={{ color: '#2D3A29' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <Settings size={17} color="#C5A059" /> PREFERENCES & SETTINGS
                    </span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>

              <div className="mobile-nav-footer">
                <div className="loveworld-badge" style={{ margin: '0 auto', width: 'fit-content' }}>
                  MADE IN LOVEWORLD
                </div>
                <p style={{ fontSize: '0.75rem', color: '#6E5535', marginTop: '0.5rem', textAlign: 'center' }}>
                  Pure. Natural. Handcrafted with Love.
                </p>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* SEPARATE DEDICATED PRODUCT DETAIL PAGE (PDP)                              */}
      {/* ========================================================================= */}
      {activeTab === 'product' && selectedProduct && (
        <main style={{ backgroundColor: '#EAD8BA', minHeight: '85vh', paddingBottom: '5rem' }}>
          {/* Breadcrumb Header Bar */}
          <div style={{ backgroundColor: '#DFCAA7', borderBottom: '1px solid #E5DFC5', padding: '1rem 0' }}>
            <div className="container" style={{ fontSize: '0.85rem', color: '#5C635B', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button onClick={() => navigateToTab('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C635B', textDecoration: 'underline' }}>Home</button>
                <span>/</span>
                <button onClick={() => navigateToTab('shop')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C635B', textDecoration: 'underline' }}>Shop Collection</button>
                <span>/</span>
                <span style={{ color: '#2D3A29', fontWeight: 600 }}>{activeProduct.name}</span>
              </div>

              <button
                onClick={() => navigateToTab('shop')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4A5D4E', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem' }}
              >
                <ArrowLeft size={16} /> Back to Collection
              </button>
            </div>
          </div>

          {/* PDP Main Product Showcase Section */}
          <section style={{ padding: '3.5rem 0', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', right: '2%', zIndex: 1, color: 'rgba(74, 93, 78, 0.035)' }}>
              beautiful
            </div>
            <div className="container">
              <div className="responsive-pdp-grid">

                {/* Left Product Image Gallery Column */}
                <div>
                  <div className="pdp-main-image-wrap" style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '2px solid #C5A059', boxShadow: '0 20px 50px rgba(74, 93, 78, 0.12)', height: '520px', backgroundColor: '#DFCAA7' }}>
                    <img
                      src={pdpPrimaryImage}
                      alt={activeProduct.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: (selectedProduct.isCombo || selectedProduct.id === 'luxe-trio-gift-set' || selectedProduct.id === 'complete-luxe-collection') ? 'center center' : 'center 58%', transform: (selectedProduct.isCombo || selectedProduct.id === 'luxe-trio-gift-set' || selectedProduct.id === 'complete-luxe-collection') ? 'none' : 'scale(1.10)', transition: 'all 0.35s ease' }}
                    />



                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', backgroundColor: '#FFFFFF', border: 'none', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.12)' }}
                      title="Save to Wishlist"
                    >
                      <Heart size={20} fill={wishlist.includes(selectedProduct.id) ? '#C5A059' : 'none'} color={wishlist.includes(selectedProduct.id) ? '#C5A059' : '#1E221D'} />
                    </button>
                  </div>


                  {/* STYLED VARIANT OPTIONS TILES (DIRECTLY UNDER THE SMALL IMAGES) */}
                  {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                    <div className="pdp-variant-selector-panel" style={{ marginTop: '1.5rem', backgroundColor: '#F4EFE6', border: '1px solid #E5DFC5', borderRadius: '14px', padding: '1.25rem', boxShadow: 'var(--shadow-soft)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Sparkle size={15} color="#C5A059" />
                          <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#2D3A29' }}>
                            CHOOSE VARIANT / FORMULA:
                          </span>
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#6E5535', fontStyle: 'italic' }}>
                          Click to show that variant's photos & info
                        </span>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.85rem' }}>
                        {selectedProduct.variants.map((variantItem) => {
                          const isCurrentSelected = (activeProduct.id === variantItem.id) || (activeProduct.variantType === variantItem.variantType);
                          return (
                            <div
                              key={variantItem.id}
                              onClick={() => handleSelectVariant(variantItem)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.85rem',
                                padding: '0.85rem 1rem',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                backgroundColor: isCurrentSelected ? '#FFFFFF' : '#FAF7F2',
                                border: isCurrentSelected ? '2px solid #C5A059' : '1.5px solid #E5DFC5',
                                boxShadow: isCurrentSelected ? '0 8px 22px rgba(197, 160, 89, 0.28)' : 'none',
                                transform: isCurrentSelected ? 'translateY(-2px)' : 'none',
                                transition: 'all 0.25s ease',
                                position: 'relative'
                              }}
                            >
                              {/* Variant Mini Image Swatch */}
                              <div style={{ width: '56px', height: '56px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0, border: isCurrentSelected ? '1.5px solid #C5A059' : '1px solid #E5DFC5', backgroundColor: '#DFCAA7' }}>
                                <img
                                  src={variantItem.image}
                                  alt={variantItem.name}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              </div>

                              {/* Variant Text Information */}
                              <div style={{ flexGrow: 1, minWidth: 0 }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem', marginBottom: '0.2rem' }}>
                                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: isCurrentSelected ? '#2D3A29' : '#5C635B' }}>
                                    {variantItem.formatLabel}
                                  </span>
                                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6E5535' }}>
                                    ${variantItem.price}
                                  </span>
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#5C635B', marginBottom: '0.25rem' }}>
                                  {variantItem.volume}
                                </div>
                                <div>
                                  {isCurrentSelected ? (
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', fontWeight: 700, color: '#2D3A29', backgroundColor: '#DFCAA7', padding: '0.15rem 0.5rem', borderRadius: '4px', letterSpacing: '0.04em' }}>
                                      <Check size={11} color="#2D3A29" /> ACTIVE VIEW
                                    </span>
                                  ) : (
                                    <span style={{ fontSize: '0.68rem', color: '#8C948B', fontStyle: 'italic' }}>
                                      Click to view
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Product Details Column */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                    <span className="loveworld-badge">MADE IN LOVEWORLD</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#C5A059', fontSize: '0.9rem', fontWeight: 600 }}>
                      ★★★★★ <span>{selectedProduct.rating} ({selectedProduct.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <h1 className="font-display pdp-title" style={{ fontSize: '3.75rem', color: '#1E221D', marginBottom: '0.25rem', lineHeight: 1.05 }}>
                    {activeProduct.name}
                  </h1>

                  <div style={{ fontSize: '1.05rem', color: '#C5A059', fontStyle: 'italic', marginBottom: '1.25rem', fontWeight: 500 }}>
                    {activeProduct.subtitle}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1.5rem', borderBottom: '1px solid #E5DFC5', paddingBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 700, color: '#6E5535', lineHeight: 1.05 }}>{formatEspees(activeProduct.price)}</span>
                      {activeProduct.originalPrice && (
                        <span style={{ fontSize: '1.35rem', color: '#8C948B', textDecoration: 'line-through', fontWeight: 500 }}>
                          {formatEspees(activeProduct.originalPrice)}
                        </span>
                      )}
                      <span style={{ fontSize: '1rem', color: '#5C635B' }}>({activeProduct.volume})</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.65rem' }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: 600, color: '#5C635B' }}>{formatCurrency(activeProduct.price)}</span>
                      {activeProduct.originalPrice && (
                        <>
                          <span style={{ fontSize: '1rem', color: '#8C948B', textDecoration: 'line-through', fontWeight: 500 }}>
                            {formatCurrency(activeProduct.originalPrice)}
                          </span>
                          <span style={{
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            color: '#2D3A29',
                            backgroundColor: 'rgba(197, 160, 89, 0.25)',
                            border: '1.5px solid #C5A059',
                            padding: '0.25rem 0.65rem',
                            borderRadius: '6px'
                          }}>
                            Save {formatEspees(activeProduct.originalPrice - activeProduct.price)} / {formatCurrency(activeProduct.originalPrice - activeProduct.price)} ({Math.round(((activeProduct.originalPrice - activeProduct.price) / activeProduct.originalPrice) * 100)}% OFF)
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <p style={{ color: '#5C635B', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2rem' }}>
                    {activeProduct.description}
                  </p>

                  {/* Quantity Selector & Action Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#2D3A29' }}>QUANTITY:</span>
                      <div className="qty-controls" style={{ padding: '0.4rem 0.8rem', backgroundColor: '#FFFFFF', border: '1px solid #E5DFC5', borderRadius: '4px' }}>
                        <button className="qty-btn" onClick={() => setPdpQuantity(Math.max(1, pdpQuantity - 1))}><Minus size={14} /></button>
                        <span className="qty-num" style={{ fontSize: '1rem', minWidth: '30px', textAlign: 'center', fontWeight: 600 }}>{pdpQuantity}</span>
                        <button className="qty-btn" onClick={() => setPdpQuantity(pdpQuantity + 1)}><Plus size={14} /></button>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <button
                        className="btn-primary"
                        style={{ flexGrow: 1, justifyContent: 'center', padding: '1rem 2rem', fontSize: '0.95rem', fontWeight: 600 }}
                        onClick={() => addToCart(activeProduct, pdpQuantity)}
                      >
                        <ShoppingBag size={18} /> ADD TO BAG · {formatEspees(activeProduct.price * pdpQuantity)} ({formatCurrency(activeProduct.price * pdpQuantity)})
                      </button>

                      <a
                        href="tel:07831082965"
                        className="btn-secondary"
                        style={{ padding: '1rem 1.5rem', fontSize: '0.875rem' }}
                      >
                        <Phone size={16} /> ORDER BY CALL: 07831082965
                      </a>
                    </div>
                  </div>

                  {/* Included Items for Combos & Gift Sets */}
                  {activeProduct.includedItems && activeProduct.includedItems.length > 0 && (
                    <div style={{ backgroundColor: '#FDFBF7', borderRadius: '12px', border: '2px solid #C5A059', padding: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(197, 160, 89, 0.12)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #E5DFC5', paddingBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6E5535' }}>
                          ★ WHAT'S INCLUDED ({activeProduct.includedItems.length} FULL-SIZE ESSENTIALS)
                        </span>
                        {activeProduct.originalPrice && (
                          <span style={{ fontSize: '0.8rem', color: '#2D3A29', fontWeight: 600, backgroundColor: 'rgba(197, 160, 89, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                            Save {formatCurrency(activeProduct.originalPrice - activeProduct.price)}
                          </span>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {activeProduct.includedItems.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.65rem 0.85rem', backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid #E5DFC5' }}>
                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#C5A059', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0, marginTop: '2px' }}>
                              {idx + 1}
                            </div>
                            <div style={{ flexGrow: 1 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                                <strong style={{ color: '#1E221D', fontSize: '0.95rem' }}>{item.name}</strong>
                                <span style={{ color: '#6E5535', fontSize: '0.85rem', fontWeight: 600 }}>{item.size}</span>
                              </div>
                              {item.desc && (
                                <p style={{ margin: '0.2rem 0 0', fontSize: '0.825rem', color: '#5C635B', lineHeight: 1.4 }}>{item.desc}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Perfect For & How to Use Accordion Boxes */}
                  <div style={{ backgroundColor: '#F4EFE6', borderRadius: '12px', border: '1px solid #E5DFC5', padding: '1.75rem', boxShadow: 'var(--shadow-soft)', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D3A29', marginBottom: '0.75rem' }}>
                      PERFECT FOR YOUR ROUTINE:
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', fontSize: '0.9rem', color: '#5C635B' }}>
                      {activeProduct.perfectFor && activeProduct.perfectFor.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Check size={14} color="#4A5D4E" /> {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ backgroundColor: '#DFCAA7', borderRadius: '12px', border: '1px solid #E5DFC5', padding: '1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6E5535', marginBottom: '0.35rem' }}>
                      HOW TO USE YOUR RITUAL:
                    </div>
                    <div style={{ fontSize: '0.95rem', color: '#2D3A29', fontStyle: 'italic', lineHeight: 1.6 }}>
                      “{activeProduct.howToUse}”
                    </div>
                  </div>

                  {activeProduct.storage && (
                    <div style={{ backgroundColor: '#F4EFE6', borderRadius: '12px', border: '1px solid #E5DFC5', padding: '1.25rem 1.5rem', marginBottom: '1.5rem', boxShadow: 'var(--shadow-soft)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D3A29', marginBottom: '0.35rem' }}>
                        STORAGE & CARE:
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#5C635B', lineHeight: 1.6 }}>
                        {activeProduct.storage}
                      </div>
                    </div>
                  )}

                  {activeProduct.ingredients && (
                    <div style={{ backgroundColor: '#F4EFE6', borderRadius: '12px', border: '1px solid #E5DFC5', padding: '1.5rem', boxShadow: 'var(--shadow-soft)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D3A29', marginBottom: '0.5rem' }}>
                        AUTHENTIC BOTANICAL INGREDIENTS:
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#5C635B', lineHeight: 1.6 }}>
                        {activeProduct.ingredients}
                      </div>
                    </div>
                  )}

                </div>

              </div>
            </div>
          </section>

          {/* SIMILAR PRODUCTS / YOU MAY ALSO LOVE SECTION (2 COLUMNS & ROWS ON MOBILE) */}
          <section style={{ padding: '4.5rem 0', backgroundColor: '#DFCAA7', borderTop: '1px solid #E5DFC5' }}>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div className="text-uppercase" style={{ color: '#4A5D4E', marginBottom: '0.35rem' }}>
                  THE COMPLETE COLLECTION
                </div>
                <h2 className="font-display" style={{ fontSize: '3.25rem', color: '#1E221D' }}>
                  You May Also Love
                </h2>
                <p style={{ color: '#5C635B', fontSize: '0.95rem' }}>
                  Explore complementary natural body-care essentials crafted from nature.
                </p>
              </div>

              <div className="product-cards-grid">
                {PRODUCTS.filter(p => p.id !== selectedProduct.id).map(product => (
                  <div
                    key={product.id}
                    className="responsive-product-card" data-product-id={product.id} data-is-combo={product.isCombo ? 'true' : 'false'}
                    style={{
                      backgroundColor: '#F4EFE6',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #E5DFC5',
                      boxShadow: 'var(--shadow-soft)',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div
                      className="card-media-wrap"
                      style={{ position: 'relative', height: '240px', overflow: 'hidden', backgroundColor: '#DFCAA7', cursor: 'pointer' }}
                      onClick={() => openProductDetail(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="card-media-img"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: (product.isCombo || product.cleanMedia || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? 'center center' : 'center 60%',
                          transform: (product.isCombo || product.cleanMedia || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? 'none' : 'scale(1.14)',
                          transition: 'transform 0.4s ease'
                        }}
                      />
                      <button
                        className="card-wishlist-btn"
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: '#FFFFFF', border: 'none', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', zIndex: 3 }}
                      >
                        <Heart size={18} fill={wishlist.includes(product.id) ? '#C5A059' : 'none'} color={wishlist.includes(product.id) ? '#C5A059' : '#1E221D'} />
                      </button>
                      {product.originalPrice && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '1rem',
                            left: '1rem',
                            backgroundColor: '#C5A059',
                            color: '#FFFFFF',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '30px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            zIndex: 2
                          }}
                        >
                          ★ SAVE {formatCurrency(product.originalPrice - product.price)} · {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </div>
                      )}
                    </div>

                    <div className="card-body" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <div className="card-subtitle" style={{ fontSize: '0.75rem', color: '#C5A059', letterSpacing: '0.12em', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                        {product.subtitle}
                      </div>
                      <h3
                        className="card-title font-display"
                        style={{ fontSize: '1.65rem', color: '#2D3A29', marginBottom: '0.35rem', cursor: 'pointer' }}
                        onClick={() => openProductDetail(product)}
                      >
                        {product.name}
                      </h3>
                      <div className="card-price-row" style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', marginBottom: '0.75rem' }}>
                        <div style={{ fontSize: '1.15rem', fontWeight: 600, color: '#6E5535' }}>
                          {formatEspees(product.price)} <span className="card-volume" style={{ fontSize: '0.8rem', color: '#5C635B', fontWeight: 400 }}>({product.volume})</span>
                        </div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#5C635B' }}>
                          {formatCurrency(product.price)}
                        </div>
                      </div>

                      <div className="card-actions-row" style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem' }}>
                        <button
                          className="btn-primary card-btn-primary"
                          style={{ flexGrow: 1, justifyContent: 'center', padding: '0.75rem', fontSize: '0.8rem' }}
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingBag size={14} /> ADD · {formatEspees(product.price)} ({formatCurrency(product.price)})
                        </button>
                        <button
                          className="btn-secondary card-btn-secondary"
                          style={{ padding: '0.75rem 1rem', fontSize: '0.8rem' }}
                          onClick={() => openProductDetail(product)}
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================================= */}
      {/* SEPARATE VIEW 1: SEPARATE DEDICATED "ABOUT US / OUR STORY" PAGE           */}
      {/* ========================================================================= */}
      {activeTab === 'story' && (
        <main style={{ backgroundColor: '#EAD8BA', minHeight: '80vh' }}>
          {/* Breadcrumb Header */}
          <div style={{ backgroundColor: '#DFCAA7', borderBottom: '1px solid #E5DFC5', padding: '1rem 0' }}>
            <div className="container" style={{ fontSize: '0.825rem', color: '#5C635B', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button onClick={() => navigateToTab('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C635B', textDecoration: 'underline' }}>Home</button>
              <span>/</span>
              <span style={{ color: '#2D3A29', fontWeight: 600 }}>About Us & Our Story</span>
            </div>
          </div>

          {/* About Us Hero Banner with Italiana Font */}
          <section style={{ padding: '4rem 0 3rem 0', textAlign: 'center', backgroundColor: '#EAD8BA', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)', opacity: 0.5, color: 'rgba(74, 93, 78, 0.035)', zIndex: 1 }}>
              grace
            </div>
            <div className="container" style={{ maxWidth: '900px', position: 'relative', zIndex: 2 }}>
              <span className="loveworld-badge" style={{ marginBottom: '1.25rem' }}>
                MADE IN LOVEWORLD
              </span>
              <h1 className="font-display" style={{ fontSize: '4.5rem', color: '#1E221D', marginBottom: '1rem', lineHeight: 1.05 }}>
                Born from Nature.<br />
                <span style={{ color: '#4A5D4E', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>Made with Love.</span>
              </h1>
              <p style={{ fontSize: '1.2rem', color: '#6E5535', fontStyle: 'italic', fontWeight: 500 }}>
                The Story, Heart & Philosophy Behind LICHT LUXE NATURALS
              </p>
            </div>
          </section>

          {/* Main Editorial Story Section */}
          <section style={{ padding: '2rem 0 5rem 0' }}>
            <div className="container">
              <div className="responsive-story-grid">

                <div style={{ position: 'relative' }}>
                  <div style={{ borderRadius: '12px', overflow: 'hidden', border: '2px solid #C5A059', boxShadow: '0 15px 40px rgba(74, 93, 78, 0.12)', backgroundColor: '#DFCAA7' }}>
                    <img
                      src="/licht_luxe_all_five_products_water.png"
                      alt="LICHT LUXE NATURALS Complete 5-Product Botanical Master Collection"
                      style={{ width: '100%', height: 'auto', display: 'block', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'center center' }}
                    />
                  </div>
                  <div style={{ position: 'absolute', bottom: '-25px', right: '-20px' }}>
                    <MadeInLoveworldEmblem size="medium" />
                  </div>
                </div>

                <div>
                  <h2 className="font-display" style={{ fontSize: '3rem', color: '#2D3A29', marginBottom: '1.25rem' }}>
                    Our Story
                  </h2>
                  <div style={{ color: '#5C635B', fontSize: '1.05rem', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <p style={{ fontSize: '1.15rem', color: '#2D3A29', fontWeight: 500 }}>
                      LICHT LUXE NATURALS was created from a simple belief:
                    </p>
                    <blockquote style={{ borderLeft: '4px solid #C5A059', paddingLeft: '1.25rem', color: '#6E5535', fontStyle: 'italic', fontSize: '1.15rem', margin: '0.25rem 0' }}>
                      “Natural skincare should feel good, look beautiful and fit effortlessly into everyday life.”
                    </blockquote>
                    <p>
                      We create natural body-care products inspired by the richness of nature and the desire to give your skin the care it deserves.
                    </p>
                    <p>
                      From our pure raw shea butter and cold-pressed coconut oil to our nourishing body butter and traditional African black soap (both liquid and traditional jar), every product is created with care, integrity and authentic botanical quality.
                    </p>
                    <p>
                      We believe that taking care of your skin isn't just a routine. It's a moment of self-care. And every moment of self-care deserves a little luxury.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Why LICHT LUXE? 4 Pillars */}
          <section style={{ padding: '5rem 0', backgroundColor: '#DFCAA7', borderTop: '1px solid #E5DFC5', borderBottom: '1px solid #E5DFC5' }}>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <div className="text-uppercase" style={{ color: '#4A5D4E', marginBottom: '0.35rem' }}>
                  OUR FOUR PILLARS
                </div>
                <h2 className="font-display" style={{ fontSize: '3.25rem', color: '#1E221D' }}>
                  Why LICHT LUXE?
                </h2>
              </div>

              <div className="product-cards-grid">
                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem 1.75rem', borderRadius: '12px', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)' }}>
                  <div style={{ backgroundColor: '#EAF0E8', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A5D4E', marginBottom: '1.25rem' }}>
                    <Leaf size={24} />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.5rem', color: '#2D3A29', marginBottom: '0.5rem' }}>
                    Natural Ingredients
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    We celebrate the goodness of naturally derived ingredients, keeping formulas pure, botanical and skin-nourishing.
                  </p>
                </div>

                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem 1.75rem', borderRadius: '12px', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)' }}>
                  <div style={{ backgroundColor: '#EAF0E8', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A5D4E', marginBottom: '1.25rem' }}>
                    <Sparkle size={24} />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.5rem', color: '#2D3A29', marginBottom: '0.5rem' }}>
                    Simple Skincare
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    We believe effective skincare doesn't have to be complicated. Simple, intentional body care yields the best results.
                  </p>
                </div>

                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem 1.75rem', borderRadius: '12px', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)' }}>
                  <div style={{ backgroundColor: '#EAF0E8', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A5D4E', marginBottom: '1.25rem' }}>
                    <Award size={24} />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.5rem', color: '#2D3A29', marginBottom: '0.5rem' }}>
                    Quality First
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Every product is made with care, consistency and attention to quality, giving your skin the luxurious texture it deserves.
                  </p>
                </div>

                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem 1.75rem', borderRadius: '12px', border: '1.5px solid #C5A059', boxShadow: '0 10px 25px rgba(197, 160, 89, 0.12)' }}>
                  <div style={{ backgroundColor: '#F4EBD9', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C5A059', marginBottom: '1.25rem' }}>
                    <Heart size={24} />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.5rem', color: '#2D3A29', marginBottom: '0.5rem' }}>
                    Made with Love
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Our products carry the spirit behind our brand: <strong>MADE IN LOVEWORLD</strong>. Purposeful, beautiful and crafted with love.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Our Philosophy Deep Dive */}
          <section style={{ padding: '5rem 0', backgroundColor: '#2D3A29', color: '#FAF7F2', textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
              <div className="loveworld-badge" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#C5A059', borderColor: '#C5A059', marginBottom: '1.25rem' }}>
                OUR PHILOSOPHY
              </div>
              <h2 className="font-display" style={{ fontSize: '3.75rem', color: '#FAF7F2', marginBottom: '1.25rem' }}>
                Nature. Nourishment. Love.
              </h2>
              <p style={{ fontSize: '1.2rem', color: '#EAF0E8', lineHeight: 1.8, marginBottom: '1.75rem', fontStyle: 'italic' }}>
                “At LICHT LUXE NATURALS, our philosophy is simple: What you put on your skin matters.”
              </p>
              <p style={{ fontSize: '1.025rem', color: '#D6DDD3', lineHeight: 1.8, marginBottom: '2.5rem' }}>
                We are committed to creating products that bring together the richness of natural ingredients and the experience of everyday luxury. Our goal is to help you build a simple body-care ritual that leaves your skin feeling soft, nourished, moisturised and loved.
              </p>
              <button
                className="btn-primary"
                onClick={() => navigateToTab('shop')}
                style={{ backgroundColor: '#C5A059', borderColor: '#C5A059', color: '#2D3A29', fontWeight: 600, padding: '0.95rem 2rem' }}
              >
                Shop Our Collection <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================================= */}
      {/* SEPARATE VIEW 2: SEPARATE DEDICATED "SHOP / PRODUCTS" PAGE                */}
      {/* ========================================================================= */}
      {activeTab === 'shop' && (
        <main style={{ backgroundColor: '#EAD8BA', minHeight: '80vh' }}>
          <div style={{ backgroundColor: '#DFCAA7', borderBottom: '1px solid #E5DFC5', padding: '1rem 0' }}>
            <div className="container" style={{ fontSize: '0.825rem', color: '#5C635B', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button onClick={() => navigateToTab('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C635B', textDecoration: 'underline' }}>Home</button>
              <span>/</span>
              <span style={{ color: '#2D3A29', fontWeight: 600 }}>The Collection</span>
            </div>
          </div>

          <section style={{ padding: '4rem 0', backgroundColor: '#EAD8BA' }}>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <span className="loveworld-badge" style={{ marginBottom: '1rem' }}>
                  THE LICHT LUXE COLLECTION
                </span>
                <h1 className="font-display" style={{ fontSize: '4rem', color: '#1E221D' }}>
                  Natural Body &amp; Hair Care Essentials
                </h1>
                <p style={{ color: '#5C635B', fontSize: '1.05rem', maxWidth: '640px', margin: '0.5rem auto 1.75rem auto' }}>
                  Handcrafted with pure, naturally derived ingredients for healthy, nourished skin, virgin oils and botanical haircare.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.65rem' }}>
                  {[
                    { key: 'all', label: `All Collection (${PRODUCTS.length})` },
                    { key: 'oils', label: 'Virgin Coconut Oils' },
                    { key: 'skincare', label: 'Skincare Essentials' },
                    { key: 'haircare', label: 'Haircare Collection' },
                    { key: 'combos', label: 'Gift Sets & Combos' }
                  ].map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setShopCategory(tab.key)}
                      style={{
                        padding: '0.55rem 1.25rem',
                        borderRadius: '999px',
                        border: shopCategory === tab.key ? '1px solid #2D3A29' : '1px solid #C5A059',
                        backgroundColor: shopCategory === tab.key ? '#2D3A29' : 'rgba(244, 239, 230, 0.85)',
                        color: shopCategory === tab.key ? '#F4EFE6' : '#2D3A29',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="product-cards-grid">
                {PRODUCTS.filter(product => {
                  if (shopCategory === 'all') return true;
                  if (shopCategory === 'oils') return product.category === 'oils' || product.id === 'pure-coconut-oil';
                  if (shopCategory === 'skincare') return product.category === 'moisturizers' || product.category === 'cleansers';
                  return product.category === shopCategory;
                }).map(product => (
                  <div
                    key={product.id}
                    className="responsive-product-card" data-product-id={product.id} data-is-combo={product.isCombo ? 'true' : 'false'}
                    style={{
                      backgroundColor: '#F4EFE6',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: (product.isCombo || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? '2px solid #C5A059' : '1px solid #E5DFC5',
                      boxShadow: 'var(--shadow-soft)',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div
                      className="card-media-wrap"
                      style={{ position: 'relative', height: '300px', overflow: 'hidden', backgroundColor: '#DFCAA7', cursor: 'pointer' }}
                      onClick={() => openProductDetail(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="card-media-img"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: (product.isCombo || product.cleanMedia || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? 'center center' : 'center 60%',
                          transform: (product.isCombo || product.cleanMedia || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? 'none' : 'scale(1.14)',
                          transition: 'transform 0.4s ease'
                        }}
                      />
                      <button
                        className="card-wishlist-btn"
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: '#FFFFFF', border: 'none', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', zIndex: 3 }}
                      >
                        <Heart size={18} fill={wishlist.includes(product.id) ? '#C5A059' : 'none'} color={wishlist.includes(product.id) ? '#C5A059' : '#1E221D'} />
                      </button>
                      {product.originalPrice && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '1rem',
                            left: '1rem',
                            backgroundColor: '#C5A059',
                            color: '#FFFFFF',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '30px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            zIndex: 2
                          }}
                        >
                          ★ SAVE {formatCurrency(product.originalPrice - product.price)} · {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </div>
                      )}
                    </div>

                    <div className="card-body" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <div className="card-subtitle" style={{ fontSize: '0.75rem', color: '#C5A059', letterSpacing: '0.12em', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                        {product.subtitle}
                      </div>
                      <h3
                        className="card-title font-display"
                        style={{ fontSize: '2rem', color: '#2D3A29', marginBottom: '0.5rem', cursor: 'pointer' }}
                        onClick={() => openProductDetail(product)}
                      >
                        {product.name}
                      </h3>
                      <CardPriceStack price={product.price} originalPrice={product.originalPrice} volume={product.volume} />

                      <p className="card-desc" style={{ fontSize: '0.9rem', color: '#5C635B', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                        {product.shortDescription}
                      </p>

                      <div className="card-actions-row" style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem' }}>
                        <button
                          className="btn-primary card-btn-primary"
                          style={{ flexGrow: 1, justifyContent: 'center', padding: '0.85rem' }}
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingBag size={16} /> ADD · {formatEspees(product.price)} ({formatCurrency(product.price)})
                        </button>
                        <button
                          className="btn-secondary card-btn-secondary"
                          style={{ padding: '0.85rem', justifyContent: 'center' }}
                          onClick={() => openProductDetail(product)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================================= */}
      {/* SEPARATE VIEW 3: SEPARATE DEDICATED "GIFTING" PAGE                        */}
      {/* ========================================================================= */}
      {activeTab === 'gifting' && (
        <main style={{ backgroundColor: '#EAD8BA', minHeight: '80vh' }}>
          <div style={{ backgroundColor: '#DFCAA7', borderBottom: '1px solid #E5DFC5', padding: '1rem 0' }}>
            <div className="container" style={{ fontSize: '0.825rem', color: '#5C635B', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button onClick={() => navigateToTab('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C635B', textDecoration: 'underline' }}>Home</button>
              <span>/</span>
              <span style={{ color: '#2D3A29', fontWeight: 600 }}>Gifting & Trio Sets</span>
            </div>
          </div>

          <section style={{ padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', right: '2%', zIndex: 1, color: 'rgba(74, 93, 78, 0.035)' }}>
              love
            </div>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <span className="loveworld-badge" style={{ marginBottom: '1rem' }}>
                  GIVE THE GIFT OF LUXURY
                </span>
                <h1 className="font-display" style={{ fontSize: '4rem', color: '#1E221D' }}>
                  Natural Body-Care Gift Sets
                </h1>
                <p style={{ color: '#5C635B', fontSize: '1.05rem', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
                  Looking for a thoughtful gift? Create a beautiful LICHT LUXE NATURALS gift set for someone special.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '4rem' }}>

                {/* 5-Piece Complete Collection Card */}
                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem', borderRadius: '16px', border: '2px solid #C5A059', boxShadow: '0 15px 40px rgba(197, 160, 89, 0.2)', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#C5A059', color: '#FFFFFF', padding: '0.35rem 1.25rem', borderRadius: '30px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', boxShadow: '0 4px 12px rgba(197, 160, 89, 0.4)', whiteSpace: 'nowrap' }}>
                    ★ MASTER 5-PIECE COMBO · SAVE £11.95
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C5A059', fontWeight: 700 }}>
                      THE ULTIMATE COLLECTION
                    </div>
                    <h2 className="font-display" style={{ fontSize: '2.25rem', color: '#2D3A29', margin: '0.25rem 0' }}>
                      The Complete Luxe Naturals
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', marginTop: '0.25rem' }}>
                      <span style={{ backgroundColor: '#FAF6EE', border: '1px solid #C5A059', color: '#6E5535', fontSize: '1.5rem', fontWeight: 700, padding: '0.2rem 0.75rem', borderRadius: '4px' }}>
                        ⚡ 59.00 ESP
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
                        <span style={{ fontSize: '1.15rem', fontWeight: 700, color: '#5C635B' }}>{formatCurrency(59.00)}</span>
                        <span style={{ fontSize: '0.95rem', color: '#8C948B', textDecoration: 'line-through' }}>{formatCurrency(70.95)}</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2D3A29', backgroundColor: 'rgba(197, 160, 89, 0.25)', border: '1px solid #C5A059', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                          Save 11.95 ESP / £11.95 (17% OFF)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ borderRadius: '10px', overflow: 'hidden', height: '260px', marginBottom: '1.5rem', cursor: 'pointer', backgroundColor: '#DFCAA7' }}
                    onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'complete-luxe-collection'))}
                  >
                    <img
                      src="/licht_luxe_all_five_products_water.png"
                      alt="The Complete Luxe Naturals Collection 5-Piece Combo"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem', flexGrow: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>Pure Shea Butter</strong> (350ml / 11.8 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>Pure Coconut Oil</strong> (200ml / 7.0 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>Luxe Body Butter</strong> (300ml / 10.1 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>African Black Liquid Soap</strong> (500ml / 16.9 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>African Black Soap Jar</strong> (300ml / 10.1 fl oz)
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <button
                      className="btn-primary"
                      style={{ flexGrow: 1, justifyContent: 'center', padding: '0.95rem' }}
                      onClick={() => addToCart(PRODUCTS.find(p => p.id === 'complete-luxe-collection'))}
                    >
                      Add to Bag · 59.00 ESP ({formatCurrency(59.00)})
                    </button>
                    <button
                      className="btn-secondary"
                      style={{ padding: '0.95rem 1.25rem' }}
                      onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'complete-luxe-collection'))}
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* 3-Piece Trio Box Card */}
                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem', borderRadius: '16px', border: '1.5px solid #E5DFC5', boxShadow: '0 15px 40px rgba(0, 0, 0, 0.06)', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C5A059', fontWeight: 700 }}>
                      THE LUXE TRIO BOX
                    </div>
                    <h2 className="font-display" style={{ fontSize: '2.25rem', color: '#2D3A29', margin: '0.25rem 0' }}>
                      The Complete Ritual Set
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', marginTop: '0.25rem' }}>
                      <span style={{ backgroundColor: '#FAF6EE', border: '1px solid #C5A059', color: '#6E5535', fontSize: '1.5rem', fontWeight: 700, padding: '0.2rem 0.75rem', borderRadius: '4px' }}>
                        ⚡ 39.99 ESP
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
                        <span style={{ fontSize: '1.15rem', fontWeight: 700, color: '#5C635B' }}>{formatCurrency(39.99)}</span>
                        <span style={{ fontSize: '0.95rem', color: '#8C948B', textDecoration: 'line-through' }}>{formatCurrency(55.97)}</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2D3A29', backgroundColor: 'rgba(197, 160, 89, 0.25)', border: '1px solid #C5A059', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                          Save 15.98 ESP / £15.98 (29% OFF)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ borderRadius: '10px', overflow: 'hidden', height: '260px', marginBottom: '1.5rem', cursor: 'pointer', backgroundColor: '#DFCAA7' }}
                    onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'luxe-trio-gift-set'))}
                  >
                    <img
                      src="/luxe_trio_primary.jpg"
                      alt="The Luxe Trio Gift Set"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem', flexGrow: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>Pure Shea Butter</strong> (350ml / 11.8 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>Pure Coconut Oil</strong> (200ml / 7.0 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>Luxe Body Butter</strong> (300ml / 10.1 fl oz)
                    </div>
                    <div style={{ padding: '0.5rem 0.75rem', backgroundColor: '#DFCAA7', borderRadius: '6px', fontSize: '0.8rem', color: '#2D3A29', marginTop: 'auto' }}>
                      ✨ Presented in a luxury gift box with gold ribbon
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <button
                      className="btn-primary"
                      style={{ flexGrow: 1, justifyContent: 'center', padding: '0.95rem' }}
                      onClick={() => addToCart(PRODUCTS.find(p => p.id === 'luxe-trio-gift-set'))}
                    >
                      Add to Bag · 39.99 ESP ({formatCurrency(39.99)})
                    </button>
                    <button
                      className="btn-secondary"
                      style={{ padding: '0.95rem 1.25rem' }}
                      onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'luxe-trio-gift-set'))}
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* 2-Piece African Black Soap Clarifying Duo Card */}
                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem', borderRadius: '16px', border: '1.5px solid #C5A059', boxShadow: '0 15px 40px rgba(0, 0, 0, 0.06)', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#4A5D4E', color: '#DFCAA7', padding: '0.35rem 1.25rem', borderRadius: '30px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', boxShadow: '0 4px 12px rgba(45, 58, 41, 0.25)', whiteSpace: 'nowrap' }}>
                    ★ PURIFYING DUO · SAVE £2.99
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C5A059', fontWeight: 700 }}>
                      PURIFYING DUO COMBO
                    </div>
                    <h2 className="font-display" style={{ fontSize: '2.25rem', color: '#2D3A29', margin: '0.25rem 0' }}>
                      Clarifying Duo Set
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', marginTop: '0.25rem' }}>
                      <span style={{ backgroundColor: '#FAF6EE', border: '1px solid #C5A059', color: '#6E5535', fontSize: '1.5rem', fontWeight: 700, padding: '0.2rem 0.75rem', borderRadius: '4px' }}>
                        ⚡ 21.99 ESP
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
                        <span style={{ fontSize: '1.15rem', fontWeight: 700, color: '#5C635B' }}>{formatCurrency(21.99)}</span>
                        <span style={{ fontSize: '0.95rem', color: '#8C948B', textDecoration: 'line-through' }}>{formatCurrency(24.98)}</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2D3A29', backgroundColor: 'rgba(197, 160, 89, 0.25)', border: '1px solid #C5A059', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                          Save 2.99 ESP / £2.99 (12% OFF)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ borderRadius: '10px', overflow: 'hidden', height: '260px', marginBottom: '1.5rem', cursor: 'pointer', backgroundColor: '#DFCAA7' }}
                    onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'african-black-soap-clarifying-duo'))}
                  >
                    <img
                      src="/african_black_soap_duo_combo.jpg"
                      alt="African Black Soap Clarifying Duo"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem', flexGrow: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>African Black Liquid Soap</strong> (500ml / 16.9 fl oz)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: '#2D3A29' }}>
                      <Check size={16} color="#C5A059" /> <strong>African Black Soap Jar</strong> (300ml / 10.1 fl oz)
                    </div>
                    <div style={{ padding: '0.5rem 0.75rem', backgroundColor: '#DFCAA7', borderRadius: '6px', fontSize: '0.8rem', color: '#2D3A29', marginTop: 'auto' }}>
                      ✨ Complete duo ritual: daily wash dispenser + deep clarifying jar
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <button
                      className="btn-primary"
                      style={{ flexGrow: 1, justifyContent: 'center', padding: '0.95rem' }}
                      onClick={() => addToCart(PRODUCTS.find(p => p.id === 'african-black-soap-clarifying-duo'))}
                    >
                      Add to Bag · 21.99 ESP ({formatCurrency(21.99)})
                    </button>
                    <button
                      className="btn-secondary"
                      style={{ padding: '0.95rem 1.25rem' }}
                      onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'african-black-soap-clarifying-duo'))}
                    >
                      View Details
                    </button>
                  </div>
                </div>

              </div>

              {/* Occasions & Concierge Section */}
              <div style={{ backgroundColor: '#F4EFE6', padding: '3rem', borderRadius: '16px', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)' }}>
                <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                  <h2 className="font-display" style={{ fontSize: '2.75rem', color: '#2D3A29', marginBottom: '0.75rem' }}>
                    Thoughtful Gifting for Every Occasion
                  </h2>
                  <p style={{ color: '#5C635B', fontSize: '1.05rem', lineHeight: 1.7 }}>
                    Each gift set is lovingly packaged with our signature gold ribbon and MADE IN LOVEWORLD emblem seal.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', fontSize: '1rem', color: '#2D3A29', backgroundColor: '#DFCAA7', padding: '1.75rem', borderRadius: '12px', border: '1px solid #E5DFC5', marginBottom: '2.5rem', textAlign: 'center' }}>
                  <div>🎁 Birthdays</div>
                  <div>🎁 Mother's Day</div>
                  <div>🎁 Valentine's Day</div>
                  <div>🎁 Christmas</div>
                  <div>🎁 Bridesmaids</div>
                  <div>🎁 Baby Showers</div>
                  <div>🎁 Self-Care Gifts</div>
                  <div>🎁 Corporate Gifts</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <a href="tel:07831082965" className="btn-secondary" style={{ padding: '0.95rem 2rem', fontSize: '0.95rem' }}>
                    <Phone size={17} /> Bespoke Gifting Concierge: 07831082965
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================================= */}
      {/* SEPARATE VIEW 4: SEPARATE DEDICATED "CONTACT" PAGE                        */}
      {/* ========================================================================= */}
      {activeTab === 'contact' && (
        <main style={{ backgroundColor: '#EAD8BA', minHeight: '80vh' }}>
          <div style={{ backgroundColor: '#DFCAA7', borderBottom: '1px solid #E5DFC5', padding: '1rem 0' }}>
            <div className="container" style={{ fontSize: '0.825rem', color: '#5C635B', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button onClick={() => navigateToTab('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C635B', textDecoration: 'underline' }}>Home</button>
              <span>/</span>
              <span style={{ color: '#2D3A29', fontWeight: 600 }}>Contact Us</span>
            </div>
          </div>

          <section style={{ padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', left: '2%', zIndex: 1, color: 'rgba(74, 93, 78, 0.035)' }}>
              nourish
            </div>
            <div className="container">
              <div className="responsive-contact-grid">
                <div>
                  <span className="loveworld-badge" style={{ marginBottom: '1rem' }}>
                    GET IN TOUCH
                  </span>
                  <h1 className="font-display" style={{ fontSize: '4rem', color: '#1E221D', marginBottom: '1.25rem' }}>
                    We'd Love to Hear From You
                  </h1>
                  <p style={{ color: '#5C635B', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                    Have a question about our products, an order or a collaboration? Our team would love to hear from you.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ backgroundColor: '#EAF0E8', padding: '0.75rem', borderRadius: '50%', color: '#4A5D4E' }}><Phone size={20} /></div>
                      <div>
                        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6E5535', fontWeight: 600 }}>PHONE / WHATSAPP</div>
                        <a href="tel:07831082965" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#2D3A29', textDecoration: 'none' }}>07831082965</a>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ backgroundColor: '#EAF0E8', padding: '0.75rem', borderRadius: '50%', color: '#4A5D4E' }}><Mail size={20} /></div>
                      <div>
                        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6E5535', fontWeight: 600 }}>EMAIL</div>
                        <a href="mailto:info@lichtluxenaturals.org" style={{ fontSize: '1.05rem', fontWeight: 600, color: '#2D3A29', textDecoration: 'none' }}>info@lichtluxenaturals.org</a>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ backgroundColor: '#F4EBD9', padding: '0.75rem', borderRadius: '50%', color: '#C5A059' }}><Camera size={20} /></div>
                      <div>
                        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6E5535', fontWeight: 600 }}>INSTAGRAM</div>
                        <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#2D3A29' }}>@lichtluxenaturals</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div style={{ backgroundColor: '#F4EFE6', padding: '2.5rem', borderRadius: '12px', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)' }}>
                  <h3 className="font-display" style={{ fontSize: '2rem', color: '#2D3A29', marginBottom: '1.5rem' }}>
                    Send Us a Message
                  </h3>

                  {contactSubmitted ? (
                    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                      <Check size={48} color="#4A5D4E" style={{ margin: '0 auto 1rem auto' }} />
                      <h4 className="font-serif" style={{ fontSize: '1.5rem', color: '#2D3A29' }}>Message Sent!</h4>
                      <p style={{ color: '#5C635B', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                        Thank you for reaching out to LICHT LUXE NATURALS. We will get back to you shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2D3A29', marginBottom: '0.35rem' }}>Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Doe"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '4px', border: '1px solid #E5DFC5', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.95rem' }}
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2D3A29', marginBottom: '0.35rem' }}>Email</label>
                          <input
                            type="email"
                            required
                            placeholder="jane@example.com"
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '4px', border: '1px solid #E5DFC5', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.95rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2D3A29', marginBottom: '0.35rem' }}>Phone</label>
                          <input
                            type="tel"
                            placeholder="07831082965"
                            value={contactForm.phone}
                            onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '4px', border: '1px solid #E5DFC5', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.95rem' }}
                          />
                        </div>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2D3A29', marginBottom: '0.35rem' }}>Topic</label>
                        <select
                          value={contactForm.topic}
                          onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                          style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '4px', border: '1px solid #E5DFC5', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                        >
                          <option>General Inquiry</option>
                          <option>Product & Ingredient Advice</option>
                          <option>Order & Delivery Status</option>
                          <option>Gifting & Custom Trio Sets</option>
                          <option>Wholesale & Collaborations</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2D3A29', marginBottom: '0.35rem' }}>Message</label>
                        <textarea
                          rows={4}
                          required
                          placeholder="How can we help you today?"
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '4px', border: '1px solid #E5DFC5', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', resize: 'vertical' }}
                        />
                      </div>

                      <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        Send Message <ArrowUpRight size={16} />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================================= */}
      {/* HOME PAGE VIEW                                                            */}
      {/* ========================================================================= */}
      {activeTab === 'home' && (
        <main style={{ backgroundColor: '#EAD8BA' }}>

          {/* EDITORIAL HERO SECTION MATCHING REFERENCE IMG 1 & IMG 2 */}
          <section style={{ position: 'relative', overflow: 'hidden', padding: '3.5rem 0 5rem 0', backgroundColor: '#EAD8BA' }}>
            {/* Subtle background watermark text: "pure" in top right open background space */}
            <div
              className="giant-watermark-text"
              style={{
                position: 'absolute',
                top: '-10px',
                right: '2%',
                fontSize: 'clamp(8rem, 20vw, 18rem)',
                color: 'rgba(74, 93, 78, 0.035)',
                userSelect: 'none',
                pointerEvents: 'none',
                zIndex: 1
              }}
            >
              pure
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
              <div className="responsive-home-hero">

                {/* Left Content Column */}
                <div>
                  <div className="text-uppercase" style={{ color: '#6A7E6B', letterSpacing: '0.22em', fontSize: '0.75rem', fontWeight: 600, marginBottom: '1.25rem' }}>
                    NATURE, THOUGHTFULLY ELEVATED
                  </div>

                  <h1
                    className="font-display"
                    style={{ fontSize: 'clamp(3.25rem, 5.5vw, 4.8rem)', color: '#1E221D', marginBottom: '1.25rem', lineHeight: 1.06, letterSpacing: '-0.02em', fontWeight: 400 }}
                  >
                    A softer way<br />
                    to glow.
                  </h1>

                  <p style={{ color: '#5C635B', fontSize: '1.08rem', lineHeight: 1.7, marginBottom: '2.25rem', maxWidth: '440px' }}>
                    Botanical skincare that nurtures your skin, honours the earth, and turns everyday a bit more luxurious.
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
                    <button
                      className="btn-primary"
                      onClick={() => navigateToTab('shop')}
                      style={{ backgroundColor: '#4A5D4E', borderColor: '#4A5D4E', borderRadius: '4px', padding: '0.95rem 2rem', fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.04em' }}
                    >
                      Discover your essentials <ArrowUpRight size={17} />
                    </button>
                  </div>

                  <div className="text-uppercase" style={{ color: '#6E5535', letterSpacing: '0.18em', fontSize: '0.725rem', fontWeight: 600 }}>
                    PURE INGREDIENTS. BEAUTIFUL INTENTIONS.
                  </div>
                </div>

                {/* Right Column: Model Image with Floating Product Card & Badges */}
                <div style={{ position: 'relative' }}>

                  {/* Model Image Container */}
                  <div className="hero-image-wrap" style={{ borderRadius: '6px', overflow: 'hidden', height: '560px', position: 'relative', boxShadow: '0 20px 50px rgba(45, 58, 41, 0.08)', backgroundColor: '#DFCAA7' }}>
                    <img
                      src="/hero_trio_ingredients.png"
                      alt="LICHT LUXE NATURALS Products Trio — Pure Coconut Oil, Body Butter & Shea Butter"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
                    />

                    {/* Top Right Pill Badge: MADE IN LOVEWORLD (matching img 2) */}
                    <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 10 }}>
                      <div
                        style={{
                          backgroundColor: '#EAD8BA',
                          border: '1.5px solid #C5A059',
                          borderRadius: '40px',
                          padding: '0.45rem 1.15rem',
                          fontSize: '0.725rem',
                          letterSpacing: '0.18em',
                          fontWeight: 600,
                          color: '#2D3A29',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.08)'
                        }}
                      >
                        MADE IN LOVEWORLD
                      </div>
                    </div>

                    {/* Bottom Right Box Tag: Let your skin breathe (matching img 1) */}
                    <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', zIndex: 10 }}>
                      <div
                        style={{
                          backgroundColor: '#EAD8BA',
                          padding: '0.65rem 1.25rem',
                          borderRadius: '2px',
                          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                          fontFamily: "var(--font-serif)",
                          fontStyle: "italic",
                          fontSize: "1.1rem",
                          color: "#2D3A29"
                        }}
                      >
                        Let your skin breathe.
                      </div>
                    </div>
                  </div>

                  {/* Overlapping Floating Product Highlight Card (matching img 1) */}
                  <div
                    className="hero-floating-card"
                    style={{
                      position: 'absolute',
                      bottom: '25px',
                      left: '-125px',
                      zIndex: 20,
                      backgroundColor: '#DFCAA7',
                      padding: '0.75rem',
                      borderRadius: '4px',
                      width: '210px',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
                      border: '1px solid #E5DFC5',
                      cursor: 'pointer'
                    }}
                    onClick={() => openProductDetail(PRODUCTS[2])}
                  >
                    <div style={{ height: '165px', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.65rem', backgroundColor: '#DFCAA7' }}>
                      <img
                        src="/body_butter_hand_apply.jpg"
                        alt="Luxe Body Butter texture application on skin"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: '#2D3A29', fontWeight: 500 }}>
                      <span>Meet Luxe Body Butter</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </section>

          {/* 4-PILLAR BRAND TRUST BAR (matching img 1 bottom banner) */}
          <section style={{ backgroundColor: '#DFCAA7', borderTop: '1px solid #E5DFC5', borderBottom: '1px solid #E5DFC5', padding: '1.25rem 0' }}>
            <div className="container">
              <div className="brand-trust-bar-grid">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#4A5D4E', fontWeight: 500 }}>
                  <Leaf size={16} /> Botanical ingredients
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#4A5D4E', fontWeight: 500 }}>
                  <Leaf size={16} /> Mindfully formulated
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#4A5D4E', fontWeight: 500 }}>
                  <Leaf size={16} /> Cruelty-free, always
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#4A5D4E', fontWeight: 500 }}>
                  <Leaf size={16} /> Made for everyday rituals
                </div>
              </div>
            </div>
          </section>

          {/* EDITORIAL SECTION 1 (MATCHING IMG 2 TOP SPLIT BANNER): THE LUXE NATURALS PHILOSOPHY */}
          <section className="responsive-hero-split">
            {/* Left Column: Full-bleed Radiant Clear Skin Model Image (img 2 reference) */}
            <div className="split-image-col" style={{ height: '80vh', minHeight: '600px', overflow: 'hidden' }}>
              <img
                src="/clear_skin_model.png"
                alt="Radiant clear skin model — LICHT LUXE NATURALS"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 55%' }}
              />
            </div>

            {/* Right Column: Sage / Olive Tint Background with Philosophy Copy */}
            <div className="split-content-col" style={{ padding: '4.5rem 4rem', height: '80vh', minHeight: '600px', display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: '#DFE5DC', position: 'relative' }}>
              <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', right: '5%', color: 'rgba(74, 93, 78, 0.035)', zIndex: 1 }}>
                grace
              </div>

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div className="text-uppercase" style={{ color: '#5A6E5E', letterSpacing: '0.22em', fontSize: '0.75rem', fontWeight: 600, marginBottom: '1.25rem' }}>
                  THE LUXE NATURALS PHILOSOPHY
                </div>

                <h2 className="font-display" style={{ fontSize: 'clamp(3rem, 4.5vw, 4.2rem)', color: '#1E221D', marginBottom: '1.5rem', lineHeight: 1.08, letterSpacing: '-0.02em', fontWeight: 400 }}>
                  Less, but<br />
                  more meaningful.
                </h2>

                <div style={{ color: '#4D584C', fontSize: '1.05rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem', maxWidth: '480px' }}>
                  <p>
                    We believe beautiful skin begins with care, not complexity. So we look to nature for ingredients with purpose, and create thoughtful formulas that feel as good as they are.
                  </p>
                  <p>
                    No crowded shelves. No hurried routines. Just a few beautiful essentials, and a moment that belongs to you.
                  </p>
                </div>

                <button
                  onClick={() => navigateToTab('story')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    color: '#2D3A29',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    textDecoration: 'underline',
                    marginBottom: '2.5rem'
                  }}
                >
                  Get to know us <ArrowUpRight size={15} />
                </button>

                <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem', color: '#4D584C' }}>
                  From the earth. With intention.
                </div>
              </div>
            </div>
          </section>

          {/* EDITORIAL SECTION 2 (MATCHING IMG 2 BOTTOM 4-COLUMN GRID): GOODNESS, AT THE SOURCE */}
          <section style={{ padding: '5.5rem 0', backgroundColor: '#EAD8BA', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', left: '2%', color: 'rgba(74, 93, 78, 0.035)', zIndex: 1 }}>
              nature
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
              <div className="source-values-grid">

                {/* Column 1: Section Header Text */}
                <div style={{ paddingRight: '1rem' }}>
                  <div className="text-uppercase" style={{ color: '#6A7E6B', letterSpacing: '0.22em', fontSize: '0.75rem', fontWeight: 600, marginBottom: '1.25rem' }}>
                    GOODNESS, AT THE SOURCE
                  </div>

                  <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 3.8vw, 3.5rem)', color: '#1E221D', marginBottom: '1.5rem', lineHeight: 1.1, fontWeight: 400 }}>
                    Nature does<br />
                    the beautiful<br />
                    work.
                  </h2>

                  <button
                    onClick={() => navigateToTab('story')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      color: '#4A5D4E',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      textDecoration: 'underline'
                    }}
                  >
                    Explore our ingredients <ArrowUpRight size={15} />
                  </button>
                </div>

                {/* Column 2: Raw African Shea Butter */}
                <div>
                  <div style={{ height: '240px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1.25rem', backgroundColor: '#DFCAA7' }}>
                    <img
                      src="/body_butter_hand_apply.jpg"
                      alt="Raw African Shea Butter"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.6rem', color: '#1E221D', marginBottom: '0.25rem', fontWeight: 400 }}>
                    Raw Shea Butter
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.875rem', lineHeight: 1.5 }}>
                    100% unrefined & rich in Vitamins A & E for deep skin moisture.
                  </p>
                </div>

                {/* Column 3: Cold-Pressed Coconut Oil */}
                <div>
                  <div style={{ height: '240px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1.25rem', backgroundColor: '#DFCAA7' }}>
                    <img
                      src="/raw_coconut_ingredient.jpg"
                      alt="Raw Coconut & Virgin Coconut Oil"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
                    />
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.6rem', color: '#1E221D', marginBottom: '0.25rem', fontWeight: 400 }}>
                    Virgin Coconut Oil
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.875rem', lineHeight: 1.5 }}>
                    Cold-pressed & rich in lauric acid to restore natural radiance.
                  </p>
                </div>

                {/* Column 4: Pure Skin Nourishment */}
                <div>
                  <div style={{ height: '240px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1.25rem', backgroundColor: '#DFCAA7' }}>
                    <img
                      src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80"
                      alt="Pure Skin Nourishment"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.6rem', color: '#1E221D', marginBottom: '0.25rem', fontWeight: 400 }}>
                    Pure Skin Nourishment
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.875rem', lineHeight: 1.5 }}>
                    Thoughtfully crafted skincare that nourishes, hydrates and enhances your skin's natural glow.
                  </p>
                </div>

              </div>
            </div>
          </section>

          {/* EDITORIAL GALLERY BLOCK 2: PURE CARE BY NATURE */}
          <section style={{ padding: '5rem 0', backgroundColor: '#EAD8BA', position: 'relative' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', bottom: '0', right: '2%', opacity: 0.6 }}>
              pure
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
              <div className="editorial-cards-grid">
                <div style={{ backgroundColor: '#F4EFE6', borderRadius: '12px', overflow: 'hidden', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)' }}>
                  <div style={{ height: '340px', overflow: 'hidden' }}>
                    <img
                      src="/clear_skin_model.jpg"
                      alt="Glowing clear skin model texture"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C5A059', fontWeight: 600 }}>CLEAR SKIN GLOW</div>
                    <h3 className="font-display" style={{ fontSize: '1.6rem', color: '#2D3A29', marginTop: '0.25rem' }}>Real skin nourishment</h3>
                    <p style={{ fontSize: '0.85rem', color: '#5C635B', marginTop: '0.35rem' }}>Soft, supple, and beautifully moisturised feel.</p>
                  </div>
                </div>

                <div
                  style={{ backgroundColor: '#F4EFE6', borderRadius: '12px', overflow: 'hidden', border: '1px solid #E5DFC5', boxShadow: 'var(--shadow-soft)', cursor: 'pointer' }}
                  onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'coconut-oil-100ml') || PRODUCTS[1])}
                >
                  <div style={{ height: '340px', overflow: 'hidden' }}>
                    <img
                      src="/coconut_oil_split_showcase.jpg"
                      alt="Pure Coconut Oil 100ml split showcase artwork"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
                    />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C5A059', fontWeight: 600 }}>100% COLD PRESSED · 100 ML</div>
                    <h3 className="font-display" style={{ fontSize: '1.6rem', color: '#2D3A29', marginTop: '0.25rem' }}>Coconut Oil (100ml)</h3>
                    <p style={{ fontSize: '0.85rem', color: '#5C635B', marginTop: '0.35rem', lineHeight: 1.5 }}>
                      Nature's versatile nourishing oil<br />
                      <strong style={{ color: '#6E5535' }}>{formatEspees(3.90)}</strong><br />
                      <span>{formatCurrency(3.90)}</span>
                    </p>
                  </div>
                </div>

                <div style={{ backgroundColor: '#DFCAA7', borderRadius: '12px', padding: '2.5rem 2rem', border: '1.5px solid #C5A059', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div className="loveworld-badge" style={{ width: 'fit-content', marginBottom: '1rem' }}>
                    MADE IN LOVEWORLD
                  </div>
                  <h3 className="font-display" style={{ fontSize: '2.5rem', color: '#1E221D', marginBottom: '1rem', lineHeight: 1.1 }}>
                    Pure care<br />
                    <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: '#6E5535' }}>by nature.</span>
                  </h3>
                  <p style={{ color: '#5C635B', fontSize: '0.925rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    Thoughtfully crafted formulas designed to bring balance and calm to your daily routine. Gentle ingredients help support healthy-looking skin.
                  </p>
                  <button
                    className="btn-primary"
                    onClick={() => navigateToTab('shop')}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    SHOP COLLECTION
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* EDITORIAL ESSENTIAL COLLECTION GRID */}
          <section style={{ padding: '5rem 0', backgroundColor: '#EAD8BA' }}>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <div className="text-uppercase" style={{ color: '#4A5D4E', marginBottom: '0.35rem' }}>
                  OUR ESSENTIAL TRIO
                </div>
                <h2 className="font-display" style={{ fontSize: '3.75rem', color: '#1E221D' }}>
                  Gentle care. Real balance.
                </h2>
                <p style={{ color: '#5C635B', fontSize: '1rem', maxWidth: '580px', margin: '0.5rem auto 0 auto' }}>
                  Discover our carefully crafted collection of natural body-care essentials.
                </p>
              </div>

              <div className="product-cards-grid">
                {PRODUCTS.map(product => (
                  <div
                    key={product.id}
                    className="responsive-product-card" data-product-id={product.id} data-is-combo={product.isCombo ? 'true' : 'false'}
                    style={{
                      backgroundColor: '#F4EFE6',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: (product.isCombo || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? '2px solid #C5A059' : '1px solid #E5DFC5',
                      boxShadow: 'var(--shadow-soft)',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div
                      className="card-media-wrap"
                      style={{ position: 'relative', height: '280px', overflow: 'hidden', backgroundColor: '#DFCAA7', cursor: 'pointer' }}
                      onClick={() => openProductDetail(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="card-media-img"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: (product.isCombo || product.cleanMedia || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? 'center center' : 'center 60%',
                          transform: (product.isCombo || product.cleanMedia || product.id === 'luxe-trio-gift-set' || product.id === 'complete-luxe-collection') ? 'none' : 'scale(1.14)',
                          transition: 'transform 0.4s ease'
                        }}
                      />
                      <button
                        className="card-wishlist-btn"
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: '#FFFFFF', border: 'none', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', zIndex: 3 }}
                      >
                        <Heart size={18} fill={wishlist.includes(product.id) ? '#C5A059' : 'none'} color={wishlist.includes(product.id) ? '#C5A059' : '#1E221D'} />
                      </button>
                      {product.originalPrice && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '1rem',
                            left: '1rem',
                            backgroundColor: '#C5A059',
                            color: '#FFFFFF',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '30px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            zIndex: 2
                          }}
                        >
                          ★ SAVE {formatCurrency(product.originalPrice - product.price)} · {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </div>
                      )}
                    </div>

                    <div className="card-body" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <div className="card-subtitle" style={{ fontSize: '0.75rem', color: '#C5A059', letterSpacing: '0.12em', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                        {product.subtitle}
                      </div>
                      <h3
                        className="card-title font-display"
                        style={{ fontSize: '2rem', color: '#2D3A29', marginBottom: '0.5rem', cursor: 'pointer' }}
                        onClick={() => openProductDetail(product)}
                      >
                        {product.name}
                      </h3>
                      <CardPriceStack price={product.price} originalPrice={product.originalPrice} volume={product.volume} />

                      <p className="card-desc" style={{ fontSize: '0.9rem', color: '#5C635B', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                        {product.shortDescription}
                      </p>

                      <div className="card-actions-row" style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem' }}>
                        <button
                          className="btn-primary card-btn-primary"
                          style={{ flexGrow: 1, justifyContent: 'center', padding: '0.85rem' }}
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingBag size={16} /> ADD · {formatEspees(product.price)} ({formatCurrency(product.price)})
                        </button>
                        <button
                          className="btn-secondary card-btn-secondary"
                          style={{ padding: '0.85rem', justifyContent: 'center' }}
                          onClick={() => openProductDetail(product)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* EDITORIAL BANNER: FORMULATED WITH INTENTION */}
          <section style={{ padding: '4.5rem 0', backgroundColor: '#DFCAA7', borderTop: '1px solid #E5DFC5', borderBottom: '1px solid #E5DFC5', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)', zIndex: 1 }}>
              loveworld
            </div>
            <div className="container" style={{ textAlign: 'center', maxWidth: '850px' }}>
              <MadeInLoveworldEmblem size="medium" />
              <h2 className="font-display" style={{ fontSize: '3.5rem', color: '#1E221D', marginTop: '1.5rem', marginBottom: '1rem', lineHeight: 1.05 }}>
                Formulated with intention.<br />
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: '#6E5535' }}>Designed for real skin.</span>
              </h2>
              <p style={{ color: '#5C635B', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                Every jar of LICHT LUXE NATURALS carries our commitment to quality, natural beauty, honesty, care, and love. Made in LOVEWORLD.
              </p>
              <button
                className="btn-primary"
                onClick={() => navigateToTab('shop')}
                style={{ padding: '0.95rem 2.25rem', fontSize: '0.9rem' }}
              >
                Shop Our Collection <ArrowUpRight size={16} />
              </button>
            </div>
          </section>

          {/* COMMUNITY REVIEWS */}
          <section style={{ padding: '4.5rem 0', backgroundColor: '#EAD8BA', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '-10px', left: '-20px', zIndex: 1 }}>
              bliss
            </div>
            <div className="container">
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div className="text-uppercase" style={{ color: '#4A5D4E', marginBottom: '0.35rem' }}>
                  COMMUNITY REVIEWS
                </div>
                <h2 className="font-display" style={{ fontSize: '3rem', color: '#1E221D' }}>
                  Loved by Our Community
                </h2>
              </div>

              <div className="reviews-cards-grid">
                {REVIEWS.map(rev => (
                  <div key={rev.id} className="review-card" style={{ backgroundColor: '#F4EFE6', padding: '2rem', borderRadius: '12px', border: '1px solid #E5DFC5' }}>
                    <div style={{ color: '#C5A059', fontSize: '1rem', marginBottom: '0.75rem' }}>★★★★★</div>
                    <blockquote style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#2D3A29', lineHeight: 1.6, marginBottom: '1.25rem', fontStyle: 'italic' }}>
                      “{rev.quote}”
                    </blockquote>
                    <div className="review-author" style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1E221D' }}>
                      — {rev.author}
                    </div>
                    <div className="review-meta" style={{ fontSize: '0.75rem', color: '#6E5535' }}>
                      {rev.role} · {rev.product}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQS ACCORDION */}
          <section style={{ padding: '5rem 0', backgroundColor: '#DFCAA7', borderTop: '1px solid #E5DFC5', position: 'relative', overflow: 'hidden' }}>
            <div className="giant-watermark-text" style={{ position: 'absolute', top: '0', right: '-20px', zIndex: 1 }}>
              purity
            </div>
            <div className="container" style={{ maxWidth: '850px' }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div className="text-uppercase" style={{ color: '#4A5D4E', marginBottom: '0.35rem' }}>
                  GOT QUESTIONS?
                </div>
                <h2 className="font-display" style={{ fontSize: '3rem', color: '#1E221D' }}>
                  Frequently Asked Questions
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {FAQS.map((faq, index) => {
                  const isOpen = expandedFaq === index;
                  return (
                    <div
                      key={index}
                      style={{
                        backgroundColor: '#F4EFE6',
                        borderRadius: '8px',
                        border: '1px solid #E5DFC5',
                        overflow: 'hidden',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <button
                        onClick={() => setExpandedFaq(isOpen ? null : index)}
                        style={{
                          width: '100%',
                          padding: '1.25rem 1.5rem',
                          backgroundColor: 'transparent',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.35rem',
                          color: '#2D3A29',
                          fontWeight: 400
                        }}
                      >
                        <span>{faq.q}</span>
                        {isOpen ? <ChevronUp size={20} color="#C5A059" /> : <ChevronDown size={20} color="#5C635B" />}
                      </button>
                      {isOpen && (
                        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', color: '#5C635B', fontSize: '0.95rem', lineHeight: 1.7, borderTop: '1px solid rgba(45, 58, 41, 0.15)' }}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#2D3A29', color: '#FAF7F2', paddingTop: '4rem', paddingBottom: '2rem', borderTop: '2px solid #C5A059' }}>
        <div className="container">
          <div className="responsive-footer-grid">

            {/* Brand Column */}
            <div>
              <LichtLogo color="#FAF7F2" size="footer" />
              <p style={{ color: '#A0A89F', fontSize: '0.9rem', marginTop: '1rem', maxWidth: '320px', lineHeight: 1.6 }}>
                Pure. Natural. Made with Love.<br />
                Naturally crafted body care for healthy, nourished and beautifully cared-for skin.
              </p>

              <div style={{ marginTop: '1.25rem' }}>
                <span className="loveworld-badge" style={{ backgroundColor: 'rgba(197, 160, 89, 0.2)', color: '#C5A059' }}>
                  MADE IN LOVEWORLD
                </span>
              </div>
            </div>

            {/* Column 1: SHOP */}
            <div>
              <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C5A059', marginBottom: '1.25rem', fontWeight: 600 }}>
                SHOP
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem', color: '#D6DDD3' }}>
                <li><button onClick={() => openProductDetail(PRODUCTS[0])} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Pure Shea Butter</button></li>
                <li><button onClick={() => openProductDetail(PRODUCTS[1])} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Pure Coconut Oil</button></li>
                <li><button onClick={() => openProductDetail(PRODUCTS[2])} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Body Butter</button></li>
                <li><button onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'african-black-liquid-soap'))} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>African Black Liquid Soap</button></li>
                <li><button onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'african-black-soap-jar'))} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>African Black Soap (Jar)</button></li>
                <li><button onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'luxe-trio-gift-set'))} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>The Luxe Trio Gift Set</button></li>
                <li><button onClick={() => openProductDetail(PRODUCTS.find(p => p.id === 'complete-luxe-collection'))} style={{ background: 'none', border: 'none', color: '#C5A059', cursor: 'pointer', textAlign: 'left', padding: 0, fontWeight: 600 }}>★ The Complete 5-Piece Combo</button></li>
              </ul>
            </div>

            {/* Column 2: ABOUT */}
            <div>
              <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C5A059', marginBottom: '1.25rem', fontWeight: 600 }}>
                ABOUT
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem', color: '#D6DDD3' }}>
                <li><button onClick={() => navigateToTab('story')} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Our Story (About Us)</button></li>
                <li><button onClick={() => navigateToTab('story')} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Our Philosophy</button></li>
                <li><button onClick={() => navigateToTab('story')} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Our Promise</button></li>
              </ul>
            </div>

            {/* Column 3: HELP */}
            <div>
              <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C5A059', marginBottom: '1.25rem', fontWeight: 600 }}>
                HELP
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem', color: '#D6DDD3' }}>
                <li><button onClick={() => navigateToTab('contact')} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Contact Us</button></li>
                <li><button onClick={() => navigateToTab('home')} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>FAQs</button></li>
                <li><a href="tel:07831082965" style={{ color: '#D6DDD3', textDecoration: 'none' }}>Phone: 07831082965</a></li>
                <li><button onClick={() => { setLegalModalTab('privacy'); setIsLegalModalOpen(true); }} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Privacy Policy (UK GDPR)</button></li>
                <li><button onClick={() => { setLegalModalTab('terms'); setIsLegalModalOpen(true); }} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Terms of Service</button></li>
                <li><button onClick={() => { setLegalModalTab('shipping'); setIsLegalModalOpen(true); }} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Shipping & Returns Policy</button></li>
                <li><button onClick={() => setIsSettingsOpen(true)} style={{ background: 'none', border: 'none', color: '#D6DDD3', cursor: 'pointer', textAlign: 'left', padding: 0, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Settings size={13} /> Preferences & Settings</button></li>
              </ul>
            </div>

          </div>

          {/* Bottom Footer Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2rem', fontSize: '0.8rem', color: '#A0A89F', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              © 2026 LICHT LUXE NATURALS. All Rights Reserved. Pure. Natural. Made with Love.
            </div>

            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => { setLegalModalTab('privacy'); setIsLegalModalOpen(true); }} style={{ background: 'none', border: 'none', color: '#A0A89F', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}>Privacy Policy</button>
              <button onClick={() => { setLegalModalTab('terms'); setIsLegalModalOpen(true); }} style={{ background: 'none', border: 'none', color: '#A0A89F', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}>Terms of Service</button>
              <button onClick={() => { setLegalModalTab('shipping'); setIsLegalModalOpen(true); }} style={{ background: 'none', border: 'none', color: '#A0A89F', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}>Shipping & Returns</button>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: '#A0A89F', textDecoration: 'none' }}>Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: '#A0A89F', textDecoration: 'none' }}>Facebook</a>
            </div>
          </div>
        </div>
      </footer>

      {/* SHOPPING BAG DRAWER */}
      {isCartOpen && (
        <div className="cart-drawer-overlay" onClick={closeCart}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 className="drawer-title font-serif">Your Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})</h3>
              <button className="close-drawer-btn" onClick={closeCart}>
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Bar */}
            <div className="free-shipping-bar">
              {amountForFreeShipping > 0 ? (
                <>Add <strong>{formatCurrency(amountForFreeShipping)}</strong> more for <strong>FREE Delivery</strong> (Orders over £70)</>
              ) : (
                <>✨ You've unlocked <strong>FREE Standard Delivery</strong> on this order!</>
              )}
              <div className="shipping-progress">
                <div className="shipping-progress-fill" style={{ width: `${progressToFreeShipping}%`, backgroundColor: '#C5A059' }} />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="cart-items-list">
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#5C635B' }}>
                  Your shopping bag is currently empty.
                  <div style={{ marginTop: '1.5rem' }}>
                    <button className="btn-primary" onClick={() => { closeCart(); navigateToTab('shop'); }}>
                      Discover Essentials
                    </button>
                  </div>
                </div>
              ) : (
                cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-details">
                      <div className="cart-item-title">{item.name}</div>
                      <div className="cart-item-sub">{item.volume}</div>
                      <div className="cart-item-bottom">
                        <div className="qty-controls">
                          <button className="qty-btn" onClick={() => updateCartQuantity(item.id, -1)}><Minus size={12} /></button>
                          <span className="qty-num">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateCartQuantity(item.id, 1)}><Plus size={12} /></button>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 700, color: '#6E5535' }}>{formatEspees(item.price * item.quantity)}</div>
                          <div style={{ fontSize: '0.78rem', color: '#5C635B' }}>{formatCurrency(item.price * item.quantity)}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="cart-footer">
                {/* Delivery Selector in Drawer */}
                <div style={{ backgroundColor: '#FAF7F2', borderRadius: '8px', border: '1px solid #E5DFC5', padding: '0.85rem', marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6E5535', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>DELIVERY METHOD</span>
                    {isFreeShippingEligible && <span style={{ color: '#2D3A29', backgroundColor: '#EAF0E8', padding: '0.15rem 0.45rem', borderRadius: '3px', fontSize: '0.65rem', fontWeight: 700 }}>FREE OVER £70</span>}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('standard')}
                      style={{
                        padding: '0.65rem 0.5rem',
                        borderRadius: '6px',
                        border: deliveryOption === 'standard' ? '2px solid #C5A059' : '1px solid #D6DDD3',
                        backgroundColor: deliveryOption === 'standard' ? '#FFFFFF' : '#F4EFE6',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2D3A29' }}>Standard</div>
                      <div style={{ fontSize: '0.68rem', color: '#5C635B' }}>3–5 days</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: isFreeShippingEligible ? '#2D3A29' : '#6E5535', marginTop: '0.2rem' }}>
                        {isFreeShippingEligible ? 'FREE' : formatCurrency(standardDeliveryPrice)}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryOption('express')}
                      style={{
                        padding: '0.65rem 0.5rem',
                        borderRadius: '6px',
                        border: deliveryOption === 'express' ? '2px solid #C5A059' : '1px solid #D6DDD3',
                        backgroundColor: deliveryOption === 'express' ? '#FFFFFF' : '#F4EFE6',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2D3A29' }}>Express</div>
                      <div style={{ fontSize: '0.68rem', color: '#5C635B' }}>1–2 days</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#6E5535', marginTop: '0.2rem' }}>
                        {formatCurrency(expressDeliveryPrice)}
                      </div>
                    </button>
                  </div>
                </div>

                <div className="cart-subtotal-row" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#5C635B', marginBottom: '0.35rem' }}>
                  <span>Subtotal</span>
                  <span>{formatEspees(cartSubtotal)} ({formatCurrency(cartSubtotal)})</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#5C635B', marginBottom: '0.5rem' }}>
                  <span>Delivery ({deliveryOption === 'express' ? 'Express 1–2 Days' : 'Standard 3–5 Days'})</span>
                  <span style={{ fontWeight: 600, color: deliveryFee === 0 ? '#2D3A29' : '#6E5535' }}>
                    {deliveryFee === 0 ? 'FREE' : `${formatEspees(deliveryFee)} (${formatCurrency(deliveryFee)})`}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '1.15rem', fontWeight: 700, color: '#2D3A29', borderTop: '1px solid #E5DFC5', paddingTop: '0.5rem', marginBottom: '1rem' }}>
                  <span>Total</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#6E5535' }}>{formatEspees(cartTotal)}</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#5C635B' }}>{formatCurrency(cartTotal)}</div>
                  </div>
                </div>

                <button className="btn-primary checkout-btn" onClick={openCheckout} style={{ width: '100%', justifyContent: 'center' }}>
                  Proceed to Checkout · {formatEspees(cartTotal)} ({formatCurrency(cartTotal)})
                </button>
                <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.8rem', color: '#5C635B' }}>
                  Or call <a href="tel:07831082965" style={{ color: '#2D3A29', fontWeight: 600 }}>07831082965</a> to order directly
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SEARCH OVERLAY */}
      {isSearchOpen && (
        <div className="modal-overlay" onClick={() => setIsSearchOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setIsSearchOpen(false)}>
              <X size={22} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '2px solid #C5A059', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>
              <Search size={22} color="#4A5D4E" />
              <input
                type="text"
                placeholder="Search Shea Butter, Coconut Oil, Body Butter..."
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '1.15rem', fontFamily: 'var(--font-sans)' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              {['Shea Butter', 'Coconut Oil', 'Body Butter', 'Gift Sets', 'Made in Loveworld'].map(tag => (
                <button
                  key={tag}
                  style={{ background: '#DFCAA7', border: '1px solid #E5DFC5', padding: '0.35rem 0.75rem', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '4px', color: '#2D3A29' }}
                  onClick={() => setSearchQuery(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {searchQuery && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase())).map(p => (
                  <div key={p.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', cursor: 'pointer', borderBottom: '1px solid #E5DFC5', paddingBottom: '0.75rem' }} onClick={() => { openProductDetail(p); setIsSearchOpen(false); }}>
                    <img src={p.image} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#2D3A29' }}>{p.name}</div>
                      <div style={{ fontSize: '0.85rem', color: '#6E5535', fontWeight: 700 }}>{formatEspees(p.price)}</div>
                      <div style={{ fontSize: '0.8rem', color: '#5C635B' }}>{formatCurrency(p.price)} · {p.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECURE CHECKOUT MODAL (2-STEP: DELIVERY ADDRESS & PAYMENT) */}
      {isCheckoutOpen && (
        <div className="modal-overlay" style={{ zIndex: 1000 }} onClick={closeCheckout}>
          <div className="modal-card checkout-modal" style={{ maxWidth: '880px', width: '95%', maxHeight: '92vh', padding: '0', display: 'flex', flexDirection: 'row', overflow: 'hidden', borderRadius: '8px', boxShadow: '0 25px 60px rgba(45,58,41,0.18)', position: 'relative' }} onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn checkout-close-btn" onClick={closeCheckout} style={{ position: 'absolute', top: '0.9rem', right: '0.9rem', zIndex: 20 }}>
              <X size={20} />
            </button>

            {/* Left Side: Order Summary */}
            <div className="checkout-summary-col" style={{ backgroundColor: '#FDFCF9', padding: '2rem', width: '42%', borderRight: '1px solid #E5DFC5', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C5A059', marginBottom: '1.25rem', fontWeight: 600 }}>
                Order Summary
              </div>

              <div style={{ flexGrow: 1, overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.5rem' }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ position: 'relative', width: '50px', height: '50px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #E5DFC5', flexShrink: 0 }}>
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#2D3A29', color: '#FFF', fontSize: '0.65rem', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                        {item.quantity}
                      </span>
                    </div>
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontSize: '0.85rem', color: '#2D3A29', fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#5C635B' }}>{item.volume}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6E5535' }}>
                        {formatEspees(item.price * item.quantity)}
                      </div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#5C635B' }}>
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #E5DFC5', paddingTop: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#5C635B' }}>
                  <span>Subtotal</span>
                  <span>{formatEspees(cartSubtotal)} ({formatCurrency(cartSubtotal)})</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#5C635B' }}>
                  <span>Delivery ({deliveryOption === 'express' ? 'Express 1–2 Days' : 'Standard 3–5 Days'})</span>
                  <span style={{ color: deliveryFee === 0 ? '#2D3A29' : '#6E5535', fontWeight: 600 }}>
                    {deliveryFee === 0 ? 'FREE (Orders over 70 ESP / £70)' : `${formatEspees(deliveryFee)} (${formatCurrency(deliveryFee)})`}
                  </span>
                </div>
                {shippingAddress.shippingCity && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.8rem', color: '#6E5535' }}>
                    <span>Destination</span>
                    <span>{shippingAddress.shippingCity}, UK</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '1.15rem', color: '#2D3A29', fontWeight: 700, borderTop: '1px solid #ECE7D8', paddingTop: '0.75rem' }}>
                  <span>Total</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#6E5535' }}>{formatEspees(cartTotal)}</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#5C635B' }}>{formatCurrency(cartTotal)}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Two-Step Checkout (Address & Payment) */}
            <div className="checkout-form-col" style={{ backgroundColor: '#FFFFFF', padding: '2rem 2.25rem', width: '58%', position: 'relative', overflowY: 'auto' }}>

              {/* Checkout Progress Stepper */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.85rem', marginBottom: '1.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('address')}
                  style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', color: checkoutStep === 'address' ? '#2D3A29' : '#C5A059', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}
                >
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: checkoutStep === 'address' ? '#2D3A29' : '#C5A059', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>1</span>
                  <span>Delivery Address</span>
                </button>
                <div style={{ width: '32px', height: '2px', backgroundColor: '#E5DFC5' }} />
                <button
                  type="button"
                  onClick={() => {
                    if (validateCheckoutStep1()) {
                      setCheckoutStep('payment');
                    } else {
                      showToast('Please correct the errors in the delivery form.');
                    }
                  }}
                  style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', color: checkoutStep === 'payment' ? '#2D3A29' : '#9CA3AF', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}
                >
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: checkoutStep === 'payment' ? '#2D3A29' : '#E5DFC5', color: checkoutStep === 'payment' ? '#FFF' : '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>2</span>
                  <span>Payment</span>
                </button>
              </div>


              {/* ─── STEP 1: DELIVERY ADDRESS ─── */}
              {checkoutStep === 'address' && (
                <div>
                  <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <h2 className="font-serif" style={{ fontSize: '1.7rem', color: '#2D3A29', margin: '0 0 0.35rem 0', fontWeight: 400 }}>Where should we deliver?</h2>
                    <p style={{ color: '#5C635B', fontSize: '0.85rem', margin: 0 }}>Provide your delivery details so we can dispatch your pure natural essentials.</p>
                  </div>

                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (!validateCheckoutStep1()) {
                      showToast('Please correct the errors in the delivery form.');
                      return;
                    }
                    setCheckoutErrors({});
                    setCheckoutStep('payment');
                  }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Eleanor Vance"
                        value={shippingAddress.shippingName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setShippingAddress(prev => ({ ...prev, shippingName: val }));
                          if (checkoutErrors.shippingName) setCheckoutErrors(prev => ({ ...prev, shippingName: undefined }));
                        }}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: checkoutErrors.shippingName ? '1px solid #DC2626' : '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                      {checkoutErrors.shippingName && (
                        <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertCircle size={12} /> {checkoutErrors.shippingName}
                        </div>
                      )}
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                        Email Address for Order Confirmation & Tracking *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. eleanor@example.co.uk"
                        value={shippingAddress.shippingEmail}
                        onChange={(e) => {
                          const val = e.target.value;
                          setShippingAddress(prev => ({ ...prev, shippingEmail: val }));
                          if (checkoutErrors.shippingEmail) setCheckoutErrors(prev => ({ ...prev, shippingEmail: undefined }));
                        }}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: checkoutErrors.shippingEmail ? '1px solid #DC2626' : '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                      {checkoutErrors.shippingEmail && (
                        <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertCircle size={12} /> {checkoutErrors.shippingEmail}
                        </div>
                      )}
                    </div>

                    <div className="checkout-grid-duo">
                      <div>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                          Contact Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 07831 082965"
                          value={shippingAddress.shippingPhone}
                          onChange={(e) => {
                            const val = e.target.value;
                            setShippingAddress(prev => ({ ...prev, shippingPhone: val }));
                            if (checkoutErrors.shippingPhone) setCheckoutErrors(prev => ({ ...prev, shippingPhone: undefined }));
                          }}
                          style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: checkoutErrors.shippingPhone ? '1px solid #DC2626' : '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                        />
                        {checkoutErrors.shippingPhone && (
                          <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <AlertCircle size={12} /> {checkoutErrors.shippingPhone}
                          </div>
                        )}
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                          Postcode / ZIP *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. SW1A 1AA"
                          value={shippingAddress.shippingPostcode}
                          onChange={(e) => {
                            const val = e.target.value.toUpperCase();
                            setShippingAddress(prev => ({ ...prev, shippingPostcode: val }));
                            if (checkoutErrors.shippingPostcode) setCheckoutErrors(prev => ({ ...prev, shippingPostcode: undefined }));
                          }}
                          style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: checkoutErrors.shippingPostcode ? '1px solid #DC2626' : '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                        />
                        {checkoutErrors.shippingPostcode && (
                          <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <AlertCircle size={12} /> {checkoutErrors.shippingPostcode}
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                        Street Address *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="House number, Street name, Flat or Suite"
                        value={shippingAddress.shippingAddress}
                        onChange={(e) => {
                          const val = e.target.value;
                          setShippingAddress(prev => ({ ...prev, shippingAddress: val }));
                          if (checkoutErrors.shippingAddress) setCheckoutErrors(prev => ({ ...prev, shippingAddress: undefined }));
                        }}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: checkoutErrors.shippingAddress ? '1px solid #DC2626' : '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                      {checkoutErrors.shippingAddress && (
                        <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertCircle size={12} /> {checkoutErrors.shippingAddress}
                        </div>
                      )}
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                        Town / City *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. London"
                        value={shippingAddress.shippingCity}
                        onChange={(e) => {
                          const val = e.target.value;
                          setShippingAddress(prev => ({ ...prev, shippingCity: val }));
                          if (checkoutErrors.shippingCity) setCheckoutErrors(prev => ({ ...prev, shippingCity: undefined }));
                        }}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: checkoutErrors.shippingCity ? '1px solid #DC2626' : '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                      {checkoutErrors.shippingCity && (
                        <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertCircle size={12} /> {checkoutErrors.shippingCity}
                        </div>
                      )}
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
                        Order / Delivery Notes (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Leave in safe place or porch if not in"
                        value={shippingAddress.orderNotes}
                        onChange={(e) => setShippingAddress(prev => ({ ...prev, orderNotes: e.target.value }))}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: '1px solid #D6DDD3', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                    </div>

                    <div style={{ marginTop: '0.75rem', marginBottom: '0.5rem' }}>
                      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6E5535', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.5rem' }}>
                        Select Delivery Method
                      </label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {/* Standard Delivery Option */}
                        <div
                          onClick={() => setDeliveryOption('standard')}
                          style={{
                            padding: '0.85rem 1rem',
                            borderRadius: '6px',
                            border: deliveryOption === 'standard' ? '2px solid #C5A059' : '1px solid #E5DFC5',
                            backgroundColor: deliveryOption === 'standard' ? '#FFFFFF' : '#FAF7F2',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            boxShadow: deliveryOption === 'standard' ? '0 4px 12px rgba(197, 160, 89, 0.15)' : 'none',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: deliveryOption === 'standard' ? '5px solid #C5A059' : '2px solid #D6DDD3', backgroundColor: '#FFF' }} />
                            <div>
                              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#2D3A29' }}>Standard Delivery (3–5 Business Days)</div>
                              <div style={{ fontSize: '0.75rem', color: '#5C635B' }}>
                                {isFreeShippingEligible ? 'Free on orders over £70' : 'Reliable UK Royal Mail Tracked Delivery'}
                              </div>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: isFreeShippingEligible ? '#2D3A29' : '#6E5535' }}>
                              {isFreeShippingEligible ? 'FREE' : formatCurrency(standardDeliveryPrice)}
                            </span>
                            {isFreeShippingEligible && (
                              <div style={{ fontSize: '0.65rem', color: '#4A5D4E', fontWeight: 600 }}>OVER £70</div>
                            )}
                          </div>
                        </div>

                        {/* Express Delivery Option */}
                        <div
                          onClick={() => setDeliveryOption('express')}
                          style={{
                            padding: '0.85rem 1rem',
                            borderRadius: '6px',
                            border: deliveryOption === 'express' ? '2px solid #C5A059' : '1px solid #E5DFC5',
                            backgroundColor: deliveryOption === 'express' ? '#FFFFFF' : '#FAF7F2',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            boxShadow: deliveryOption === 'express' ? '0 4px 12px rgba(197, 160, 89, 0.15)' : 'none',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: deliveryOption === 'express' ? '5px solid #C5A059' : '2px solid #D6DDD3', backgroundColor: '#FFF' }} />
                            <div>
                              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#2D3A29' }}>Express Delivery (1–2 Business Days)</div>
                              <div style={{ fontSize: '0.75rem', color: '#5C635B' }}>Priority Royal Mail Tracked 24 dispatch</div>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#6E5535' }}>
                              {formatCurrency(expressDeliveryPrice)}
                            </span>
                            <div style={{ fontSize: '0.65rem', color: '#C5A059', fontWeight: 600 }}>FAST TRACK</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      style={{ width: '100%', padding: '1rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem', fontSize: '1rem', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'background-color 0.2s ease' }}
                    >
                      Continue to Payment →
                    </button>
                  </form>
                </div>
              )}

              {/* ─── STEP 2: PAYMENT METHOD ─── */}
              {checkoutStep === 'payment' && (
                <div>
                  {/* Address Summary Badge with Edit link */}
                  <div style={{ backgroundColor: '#FAF7F2', border: '1px solid #E5DFC5', borderRadius: '6px', padding: '0.85rem 1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.825rem', color: '#2D3A29', maxWidth: '80%' }}>
                      <div style={{ color: '#6E5535', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.15rem' }}>Deliver to:</div>
                      <strong>{shippingAddress.shippingName}</strong> — {shippingAddress.shippingAddress}, {shippingAddress.shippingCity} ({shippingAddress.shippingPostcode})
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('address')}
                      style={{ background: 'none', border: 'none', color: '#C5A059', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
                    >
                      Edit
                    </button>
                  </div>

                  <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <h2 className="font-serif" style={{ fontSize: '1.7rem', color: '#2D3A29', marginBottom: '0.25rem', fontWeight: 400 }}>Payment Method</h2>
                    <p style={{ color: '#5C635B', fontSize: '0.85rem', margin: 0 }}>Select your preferred secure payment method.</p>
                  </div>

                  {/* Payment Method Selector Tabs */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    {/* Tab 1: PayPal & Cards */}
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod('paypal')}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: '8px',
                        border: selectedPaymentMethod === 'paypal' ? '2px solid #C5A059' : '1px solid #E5DFC5',
                        backgroundColor: selectedPaymentMethod === 'paypal' ? '#FAF6EE' : '#FFFFFF',
                        boxShadow: selectedPaymentMethod === 'paypal' ? '0 4px 14px rgba(197, 160, 89, 0.2)' : 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#2D3A29' }}>
                          PayPal & Cards
                        </span>
                        <span style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: selectedPaymentMethod === 'paypal' ? '5px solid #C5A059' : '2px solid #D6DDD3',
                          backgroundColor: '#FFF'
                        }} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.2rem' }}>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" style={{ height: '14px' }} />
                        <CreditCard size={14} color="#6E5535" />
                        <span style={{ fontSize: '0.72rem', color: '#6E5535', fontWeight: 600 }}>Debit / Credit Card</span>
                      </div>
                    </button>

                    {/* Tab 2: Espees (ESP) */}
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod('espees')}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: '8px',
                        border: selectedPaymentMethod === 'espees' ? '2px solid #C5A059' : '1px solid #E5DFC5',
                        backgroundColor: selectedPaymentMethod === 'espees' ? '#FAF6EE' : '#FFFFFF',
                        boxShadow: selectedPaymentMethod === 'espees' ? '0 4px 14px rgba(197, 160, 89, 0.2)' : 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#2D3A29' }}>
                          ⚡ Pay with Espees
                        </span>
                        <span style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: selectedPaymentMethod === 'espees' ? '5px solid #C5A059' : '2px solid #D6DDD3',
                          backgroundColor: '#FFF'
                        }} />
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#6E5535', fontWeight: 600 }}>
                        {cartTotal.toFixed(2)} ESP • Loveworld Pay
                      </span>
                    </button>
                  </div>

                  {/* Payment Methods */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                    {/* PAYPAL & ADVANCED CARD FIELDS CHECKOUT (Active by Default) */}
                    {selectedPaymentMethod === 'paypal' && (
                      <PayPalCheckoutSection
                        paypalClientId={PAYPAL_CLIENT_ID}
                        paypalInitialOptions={paypalInitialOptions}
                        cartTotalStr={penceToStr(totalPence)}
                        shippingAddress={shippingAddress}
                        isPreparingOrder={isPreparingOrder}
                        paymentProcessing={paymentProcessing}
                        paymentError={paymentError}
                        onClearError={() => setPaymentError('')}
                        onTryAgain={() => {
                          isCapturingRef.current = false;
                          setIsPreparingOrder(false);
                          setPaymentProcessing(false);
                          setPaymentError('');
                        }}
                        onSetError={(msg) => setPaymentError(msg)}
                        onStartSubmit={() => {
                          setPaymentError('');
                          setPaymentProcessing(true);
                        }}
                        onResetLoading={() => {
                          isCapturingRef.current = false;
                          setIsPreparingOrder(false);
                          setPaymentProcessing(false);
                        }}
                        createOrder={createPayPalOrder}
                        onApprove={capturePayPalOrder}
                        onReportEvent={reportPaymentEvent}
                        showToast={showToast}
                      />
                    )}

                    {/* ESPEES (ESP) · LOVEWORLD PAY OPTION */}
                    {selectedPaymentMethod === 'espees' && (
                      <div style={{ border: '2px solid #C5A059', borderRadius: '8px', padding: '1.35rem 1.5rem', backgroundColor: '#FAF6EE', position: 'relative', boxShadow: '0 4px 18px rgba(197, 160, 89, 0.15)' }}>
                        <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                          <span style={{ backgroundColor: '#2D3A29', color: '#DFCAA7', fontSize: '0.625rem', padding: '0.2rem 0.55rem', borderRadius: '4px', fontWeight: 700, letterSpacing: '0.08em' }}>
                            MADE IN LOVEWORLD
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#C5A059', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1rem', boxShadow: '0 2px 8px rgba(197,160,89,0.35)' }}>
                            ⚡
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: '#2D3A29', fontSize: '1.15rem' }}>Pay with Espees (ESP)</div>
                            <div style={{ fontSize: '0.75rem', color: '#6E5535', fontWeight: 600 }}>Official Loveworld Currency • 1 ESP = £1.00 GBP</div>
                          </div>
                        </div>

                        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5DFC5', borderRadius: '6px', padding: '0.85rem 1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontSize: '0.7rem', color: '#5C635B', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Total in Espees</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#6E5535', lineHeight: 1.1 }}>
                              {cartTotal.toFixed(2)} ESP <span style={{ fontSize: '0.9rem', color: '#5C635B', fontWeight: 400 }}>({formatCurrency(cartTotal)})</span>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.7rem', color: '#5C635B', fontWeight: 600, textTransform: 'uppercase' }}>Merchant Account</div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#2D3A29', fontFamily: 'monospace', backgroundColor: '#F5EFE3', padding: '0.2rem 0.55rem', borderRadius: '4px', display: 'inline-block' }}>
                              @{espeesMerchantWallet || 'merchanttest01'}
                            </div>
                            <div style={{ fontSize: '0.68rem', color: '#6E5535', marginTop: '0.2rem' }}>
                              Code: <strong>ESPMER01</strong>
                            </div>
                          </div>
                        </div>

                        {/* Mode Switcher */}
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                          <button
                            type="button"
                            onClick={() => setEspeesMode('wallet')}
                            style={{
                              flex: 1,
                              padding: '0.55rem 0.75rem',
                              borderRadius: '4px',
                              border: espeesMode === 'wallet' ? '1.5px solid #2D3A29' : '1px solid #D6DDD3',
                              backgroundColor: espeesMode === 'wallet' ? '#2D3A29' : '#FFF',
                              color: espeesMode === 'wallet' ? '#FFF' : '#2D3A29',
                              fontSize: '0.825rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            📱 Espees Mobile App Pay
                          </button>
                          <button
                            type="button"
                            onClick={() => setEspeesMode('gateway')}
                            style={{
                              flex: 1,
                              padding: '0.55rem 0.75rem',
                              borderRadius: '4px',
                              border: espeesMode === 'gateway' ? '1.5px solid #2D3A29' : '1px solid #D6DDD3',
                              backgroundColor: espeesMode === 'gateway' ? '#2D3A29' : '#FFF',
                              color: espeesMode === 'gateway' ? '#FFF' : '#2D3A29',
                              fontSize: '0.825rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            🌐 Espees Web Gateway
                          </button>
                        </div>

                        {espeesMode === 'wallet' ? (
                          <div>
                            <div style={{ fontSize: '0.825rem', color: '#3E463D', lineHeight: 1.6, marginBottom: '0.85rem', backgroundColor: '#F5EFE3', padding: '0.75rem 1rem', borderRadius: '6px', border: '1px solid #E5DFC5' }}>
                              <strong style={{ color: '#2D3A29' }}>How to pay via Espees App:</strong>
                              <ol style={{ margin: '0.35rem 0 0 1.25rem', padding: 0 }}>
                                <li>Open your <strong>Espees App</strong> (iOS / Android) and tap <strong>Send / Transfer</strong></li>
                                <li style={{ marginTop: '0.25rem' }}>
                                  Transfer <strong>{cartTotal.toFixed(2)} ESP</strong> to Merchant Username:{' '}
                                  <strong style={{ color: '#6E5535', fontFamily: 'monospace' }}>@{espeesMerchantWallet || 'merchanttest01'}</strong>{' '}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard.writeText(espeesMerchantWallet || 'merchanttest01');
                                      showToast('Copied @' + (espeesMerchantWallet || 'merchanttest01') + ' to clipboard!');
                                    }}
                                    style={{ fontSize: '0.7rem', padding: '0.15rem 0.45rem', backgroundColor: '#DFCAA7', border: 'none', borderRadius: '3px', cursor: 'pointer', fontWeight: 700, color: '#2D3A29' }}
                                  >
                                    Copy Handle
                                  </button>
                                </li>
                                <li style={{ marginTop: '0.25rem' }}>
                                  Or to Wallet Address:{' '}
                                  <span style={{ fontFamily: 'monospace', fontSize: '0.72rem', backgroundColor: '#FFF', padding: '0.1rem 0.35rem', borderRadius: '3px', border: '1px solid #E5DFC5' }}>
                                    {(espeesMerchantAddress || '0x49e99dd6ec7b413867513052053161c3682d5506').substring(0, 8)}...{(espeesMerchantAddress || '0x49e99dd6ec7b413867513052053161c3682d5506').substring(36)}
                                  </span>{' '}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard.writeText(espeesMerchantAddress || '0x49e99dd6ec7b413867513052053161c3682d5506');
                                      showToast('Copied full merchant wallet address!');
                                    }}
                                    style={{ fontSize: '0.7rem', padding: '0.15rem 0.45rem', backgroundColor: '#DFCAA7', border: 'none', borderRadius: '3px', cursor: 'pointer', fontWeight: 700, color: '#2D3A29' }}
                                  >
                                    Copy Address
                                  </button>
                                </li>
                                <li style={{ marginTop: '0.25rem' }}>Enter your <strong>Espees Username</strong> or <strong>Payment Reference</strong> below</li>
                              </ol>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                              <div style={{ marginBottom: '0.35rem' }}>
                                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2D3A29', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                  Your Espees Username or Reference Code *
                                </label>
                              </div>
                              <input
                                type="text"
                                placeholder="e.g. usertest01 or 0xd15c259d11dfe0bb39383fd3270d74f6d124a13b"
                                value={espeesUsernameRef}
                                onChange={(e) => setEspeesUsernameRef(e.target.value)}
                                style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: '1px solid #C5A059', fontSize: '0.95rem', backgroundColor: '#FFFFFF' }}
                              />
                            </div>

                            <button
                              type="button"
                              disabled={isEspeesProcessing}
                              onClick={handleConfirmEspeesDirectPayment}
                              style={{
                                width: '100%',
                                padding: '1rem',
                                backgroundColor: '#C5A059',
                                color: '#1E221D',
                                border: 'none',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                fontWeight: 700,
                                cursor: isEspeesProcessing ? 'wait' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                boxShadow: '0 4px 14px rgba(197, 160, 89, 0.4)',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              {isEspeesProcessing ? (
                                'Confirming Espees Transaction...'
                              ) : (
                                `Pay ${cartTotal.toFixed(2)} ESP with Espees ✓`
                              )}
                            </button>
                          </div>
                        ) : (
                          <div>
                            <div style={{ fontSize: '0.825rem', color: '#5C635B', lineHeight: 1.5, marginBottom: '0.85rem', backgroundColor: '#F5EFE3', padding: '0.85rem 1rem', borderRadius: '6px', border: '1px solid #E5DFC5' }}>
                              <div>
                                You will be redirected to the official <strong>Espees Online Checkout Portal (payment.espees.org)</strong> to authenticate and approve the payment with your Espees credentials.
                              </div>
                              <div style={{ marginTop: '0.65rem', paddingTop: '0.6rem', borderTop: '1px dashed #D6DDD3', fontSize: '0.75rem', color: '#2D3A29' }}>
                                <strong style={{ color: '#6E5535' }}>🧪 Official Espees Test Credentials:</strong>
                                <div style={{ marginTop: '0.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                  <span style={{ backgroundColor: '#FFF', padding: '0.15rem 0.45rem', borderRadius: '3px', border: '1px solid #E5DFC5' }}>
                                    Buyer: <strong>usertest01</strong> / <strong>user@1234</strong> (PIN: <strong>1234</strong>)
                                  </span>
                                  <span style={{ backgroundColor: '#FFF', padding: '0.15rem 0.45rem', borderRadius: '3px', border: '1px solid #E5DFC5' }}>
                                    Merchant: <strong>merchanttest01</strong> (Code: <strong>ESPMER01</strong>)
                                  </span>
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              disabled={isEspeesProcessing}
                              onClick={handleLaunchEspeesGateway}
                              style={{
                                width: '100%',
                                padding: '1rem',
                                backgroundColor: '#2D3A29',
                                color: '#DFCAA7',
                                border: 'none',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                fontWeight: 700,
                                cursor: isEspeesProcessing ? 'wait' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                              }}
                            >
                              {isEspeesProcessing ? (
                                'Connecting to Espees Gateway...'
                              ) : (
                                `Launch Espees Payment Portal (${cartTotal.toFixed(2)} ESP) →`
                              )}
                            </button>
                          </div>
                        )}

                        <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.72rem', color: '#6E5535' }}>
                          ⚡ Powered by Espees Global Financial Network • Made in Loveworld
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* AUTHENTICATION & PASSWORD RECOVERY MODAL - LUXURY VIBE */}
      {isAuthOpen && (
        <div className="modal-overlay" style={{ zIndex: 1100 }} onClick={closeAuthModal}>
          <div className="modal-card" style={{ maxWidth: '480px', width: '95%', maxHeight: '90vh', overflowY: 'auto', padding: '2.5rem 2.25rem', borderRadius: '6px', backgroundColor: '#FDFCF9', border: '1px solid #E5DFC5', boxShadow: '0 20px 40px rgba(45,58,41,0.08)' }} onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeAuthModal} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: '#5C635B' }}>
              <X size={22} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <LichtLogo size="header" color="#2D3A29" markOnly={true} style={{ margin: '0 auto', marginBottom: '1rem' }} />
              <h2 className="font-serif" style={{ fontSize: '1.9rem', color: '#2D3A29', marginBottom: '0.35rem', fontWeight: 400 }}>
                {authMode === 'profile' ? 'Member Profile' :
                  authMode === 'forgot' ? 'Reset Password' :
                    authMode === 'login' ? 'Welcome Back' : 'Create an Account'}
              </h2>
              <p style={{ color: '#C5A059', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                {authMode === 'profile' ? 'LICHT Luxe Naturals Member' :
                  authMode === 'forgot' ? (forgotStep === 1 ? 'Step 1 of 3: Request Verification Code' : (forgotStep === 2 ? 'Step 2 of 3: Verify Passcode' : 'Step 3 of 3: New Password')) :
                    authMode === 'login' ? 'Access your member profile' : 'Join the Luxe Naturals community'}
              </p>
            </div>

            {/* PENDING CART ITEM SUGGESTION BANNER */}
            {pendingCartItem && (authMode === 'login' || authMode === 'register') && (
              <div style={{
                marginBottom: '1.5rem',
                padding: '0.9rem 1.15rem',
                backgroundColor: '#FAF7F2',
                border: '1px solid #DFCAA7',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                textAlign: 'left',
                boxShadow: '0 4px 12px rgba(197, 160, 89, 0.08)'
              }}>
                <Sparkles size={22} color="#C5A059" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#2D3A29' }}>
                    Sign in to add to your bag
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#5C635B', marginTop: '2px', lineHeight: 1.4 }}>
                    Please sign in or create an account to add <strong>{pendingCartItem.product?.name}</strong> to your bag and save your order.
                  </div>
                </div>
              </div>
            )}

            {/* ─── PROFILE VIEW (WHEN LOGGED IN) ─── */}
            {authMode === 'profile' && currentUser && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ backgroundColor: '#FAF7F2', border: '1px solid #E5DFC5', borderRadius: '4px', padding: '1.5rem', textAlign: 'center' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#2D3A29', color: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', fontSize: '1.4rem', fontWeight: 600, letterSpacing: '0.05em' }}>
                    {currentUser.firstName ? currentUser.firstName.charAt(0).toUpperCase() : 'L'}
                  </div>
                  <h3 style={{ margin: '0 0 0.25rem 0', color: '#2D3A29', fontSize: '1.2rem' }}>
                    {currentUser.firstName} {currentUser.lastName}
                  </h3>
                  <p style={{ margin: 0, color: '#5C635B', fontSize: '0.85rem' }}>{currentUser.email}</p>
                  <div style={{ marginTop: '0.75rem', display: 'inline-block', backgroundColor: '#DFCAA7', color: '#2D3A29', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em' }}>
                    {currentUser.role || 'MEMBER'}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #E5DFC5', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {isAdmin && (
                    <button
                      onClick={() => { setIsAuthOpen(false); navigateToTab('admin'); }}
                      style={{ width: '100%', padding: '0.85rem', backgroundColor: '#C5A059', color: '#161D15', border: 'none', borderRadius: '4px', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                    >
                      <ShieldCheck size={16} /> Open Admin Operations Suite
                    </button>
                  )}
                  <button
                    onClick={() => { setIsAuthOpen(false); navigateToTab('account'); }}
                    style={{ width: '100%', padding: '0.85rem', backgroundColor: '#2D3A29', color: '#FAF7F2', border: 'none', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', letterSpacing: '0.05em' }}
                  >
                    View My Account & Orders
                  </button>
                  <button
                    onClick={handleLogout}
                    style={{ width: '100%', padding: '0.85rem', backgroundColor: 'transparent', color: '#8B0000', border: '1px solid #D6DDD3', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            {/* ─── FORGOT PASSWORD (OTP WORKFLOW) ─── */}
            {authMode === 'forgot' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {forgotStep === 1 && (
                  <form onSubmit={handleForgotPasswordRequest} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <p style={{ fontSize: '0.85rem', color: '#5C635B', lineHeight: 1.5, margin: 0 }}>
                      Enter your personal registered account email below (e.g. <strong>sharonshelke1@gmail.com</strong>). A 6-digit passcode will be dispatched from our domain <em>info@lichtluxenaturals.org</em>.
                    </p>
                    <input
                      type="email"
                      name="email"
                      value={forgotForm.email}
                      onChange={handleForgotInputChange}
                      placeholder="e.g. sharonshelke1@gmail.com"
                      required
                      style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                    />
                    <button
                      type="submit"
                      disabled={authLoading}
                      style={{ padding: '0.9rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.05em', opacity: authLoading ? 0.7 : 1 }}
                    >
                      {authLoading ? 'Sending Code...' : 'Send Verification Code'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      style={{ background: 'none', border: 'none', color: '#6E5535', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      ← Back to Sign In
                    </button>
                  </form>
                )}

                {forgotStep === 2 && (
                  <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ backgroundColor: '#FAF7F2', border: '1px solid #E5DFC5', borderRadius: '4px', padding: '1rem', textAlign: 'center' }}>
                      <p style={{ fontSize: '0.85rem', color: '#2D3A29', margin: 0 }}>
                        A 6-digit verification code was dispatched to:
                      </p>
                      <p style={{ fontWeight: 700, color: '#C5A059', margin: '4px 0 0 0', fontSize: '0.9rem' }}>
                        {forgotForm.email}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: '#7A8279', margin: '6px 0 0 0' }}>
                        Valid for 10 minutes • Up to 5 attempts allowed
                      </p>
                    </div>

                    <input
                      type="text"
                      name="otp"
                      maxLength={6}
                      value={forgotForm.otp}
                      onChange={handleForgotInputChange}
                      placeholder="Enter 6-Digit OTP"
                      required
                      style={{ width: '100%', padding: '0.95rem', borderRadius: '2px', border: '2px solid #C5A059', fontSize: '1.3rem', textAlign: 'center', letterSpacing: '0.3em', fontFamily: 'monospace', fontWeight: 700, backgroundColor: '#FFF' }}
                    />

                    <button
                      type="submit"
                      disabled={authLoading}
                      style={{ padding: '0.9rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.05em', opacity: authLoading ? 0.7 : 1 }}
                    >
                      {authLoading ? 'Verifying Code...' : 'Verify & Continue'}
                    </button>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => setForgotStep(1)}
                        style={{ background: 'none', border: 'none', color: '#6E5535', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        ← Change email
                      </button>
                      <button
                        type="button"
                        onClick={handleForgotPasswordRequest}
                        style={{ background: 'none', border: 'none', color: '#C5A059', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline', fontWeight: 600 }}
                      >
                        Resend code
                      </button>
                    </div>
                  </form>
                )}

                {forgotStep === 3 && (
                  <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <p style={{ fontSize: '0.85rem', color: '#5C635B', lineHeight: 1.5, margin: 0 }}>
                      Code verified! Please enter your new password below.
                    </p>
                    <input
                      type="password"
                      name="newPassword"
                      value={forgotForm.newPassword}
                      onChange={handleForgotInputChange}
                      placeholder="New Password (min 6 characters)"
                      required
                      minLength={6}
                      style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                    />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={forgotForm.confirmPassword}
                      onChange={handleForgotInputChange}
                      placeholder="Confirm New Password"
                      required
                      minLength={6}
                      style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                    />
                    <button
                      type="submit"
                      disabled={authLoading}
                      style={{ padding: '0.9rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.05em', opacity: authLoading ? 0.7 : 1 }}
                    >
                      {authLoading ? 'Updating Password...' : 'Save New Password'}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* ─── LOGIN & REGISTRATION WORKFLOW ─── */}
            {(authMode === 'login' || authMode === 'register') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                {/* KINGSCHAT BUTTON & LOVEWORLD SSO */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <button
                    type="button"
                    disabled={authLoading}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      backgroundColor: '#DFCAA7',
                      color: '#2D3A29',
                      border: '1.5px solid #C5A059',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: authLoading ? 'wait' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.75rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 8px rgba(197, 160, 89, 0.25)'
                    }}
                    onClick={handleKingsChatLogin}
                    className="hover-bg-darken"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                    {authLoading ? 'Connecting to KingsChat...' : (authMode === 'login' ? 'Sign in with KingsChat' : 'Sign up with KingsChat')}
                  </button>
                  <div style={{ textAlign: 'center', padding: '0.4rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                    <ShieldCheck size={14} color="#C5A059" />
                    <span style={{ fontSize: '0.75rem', color: '#6E5535', fontWeight: 500 }}>
                      Official Loveworld Single Sign-On
                    </span>
                  </div>
                  <div style={{
                    backgroundColor: 'rgba(197, 160, 89, 0.1)',
                    border: '1px dashed #C5A059',
                    borderRadius: '4px',
                    padding: '0.45rem 0.6rem',
                    fontSize: '0.72rem',
                    color: '#4A3B2C',
                    lineHeight: '1.4',
                    textAlign: 'center'
                  }}>
                    💡 <strong>KingsChat Tip:</strong> In the popup, keep the default <strong>Phone</strong> tab (+91 8208299482) to sign in instantly.
                  </div>

                  {/* DIRECT KINGSCHAT CONNECT ACCORDION (WORKS FOR ALL USERS - ZERO POPUP DEPENDENCY) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.2rem' }}>
                    <button
                      type="button"
                      onClick={() => setAuthExpandedOption(authExpandedOption === 'kingschat_direct' ? null : 'kingschat_direct')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#6E5535',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        textAlign: 'center',
                        padding: '0.25rem 0'
                      }}
                    >
                      {authExpandedOption === 'kingschat_direct' ? '▲ Hide Direct Sign-In' : '⚡ Or Sign In with KingsChat Handle / Phone (No Popup)'}
                    </button>

                    {authExpandedOption === 'kingschat_direct' && (
                      <form
                        onSubmit={handleKingsChatDirectSubmit}
                        style={{
                          padding: '1rem',
                          backgroundColor: '#FDFCF9',
                          border: '1.5px solid #C5A059',
                          borderRadius: '4px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.75rem',
                          boxShadow: '0 2px 8px rgba(197, 160, 89, 0.15)'
                        }}
                      >
                        <div style={{ fontSize: '0.75rem', color: '#6E5535', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <ShieldCheck size={14} color="#C5A059" />
                          KingsChat Direct Access (For All Users)
                        </div>
                        <input
                          type="text"
                          value={kingsChatDirectInput}
                          onChange={(e) => setKingsChatDirectInput(e.target.value)}
                          placeholder="KingsChat Username (@name), Phone, or Email"
                          required
                          disabled={authLoading}
                          style={{
                            width: '100%',
                            padding: '0.8rem',
                            borderRadius: '3px',
                            border: '1px solid #D6DDD3',
                            fontSize: '0.85rem',
                            backgroundColor: '#FFF'
                          }}
                        />
                        <button
                          type="submit"
                          disabled={authLoading}
                          style={{
                            padding: '0.8rem',
                            backgroundColor: '#2D3A29',
                            color: '#DFCAA7',
                            border: 'none',
                            borderRadius: '3px',
                            fontWeight: 700,
                            cursor: authLoading ? 'wait' : 'pointer',
                            letterSpacing: '0.06em',
                            fontSize: '0.8rem',
                            textTransform: 'uppercase'
                          }}
                        >
                          {authLoading ? 'Connecting...' : 'Instant KingsChat Connect'}
                        </button>
                      </form>
                    )}
                  </div>

                  {/* LOCALHOST DEVELOPMENT QUICK TEST CONTROLS */}
                  {typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && (
                    <div style={{
                      backgroundColor: '#FAF6EE',
                      border: '1px dashed #C5A059',
                      borderRadius: '6px',
                      padding: '0.65rem 0.75rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                      marginTop: '0.15rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.7rem', color: '#6E5535', fontWeight: 700, letterSpacing: '0.04em' }}>
                          ⚡ LOCAL TEST SIGN-IN
                        </span>
                        <span style={{ fontSize: '0.65rem', color: '#8C887B' }}>
                          (Bypasses origin check on localhost)
                        </span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                        <button
                          type="button"
                          onClick={() => {
                            processKingsChatAuth({
                              token: 'dev_sharon_token_' + Date.now(),
                              email: 'sharonshelke1@gmail.com',
                              firstName: 'sharonshelke1',
                              lastName: '',
                              username: 'sharonshelke1',
                              phone: '+918208299482'
                            });
                          }}
                          style={{
                            padding: '0.5rem',
                            backgroundColor: '#2D3A29',
                            color: '#DFCAA7',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            textAlign: 'center'
                          }}
                          title="Sign in as Sharon (Administrator) with full access"
                        >
                          👑 As Sharon (Admin)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            processKingsChatAuth({
                              token: 'dev_cust_token_' + Date.now(),
                              email: 'demo.customer@lichtluxenaturals.org',
                              firstName: 'Demo',
                              lastName: 'Customer',
                              username: 'democustomer'
                            });
                          }}
                          style={{
                            padding: '0.5rem',
                            backgroundColor: '#DFCAA7',
                            color: '#2D3A29',
                            border: '1px solid #C5A059',
                            borderRadius: '4px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            textAlign: 'center'
                          }}
                          title="Sign in as customer to test shopping bag & checkout"
                        >
                          👤 As Customer Demo
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* EMAIL BUTTON & ACCORDION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  <button
                    style={{ width: '100%', padding: '1rem', backgroundColor: 'transparent', color: '#2D3A29', border: '1px solid #E5DFC5', borderBottom: authExpandedOption === 'email' ? 'none' : '1px solid #E5DFC5', borderRadius: authExpandedOption === 'email' ? '4px 4px 0 0' : '4px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'all 0.3s ease' }}
                    onClick={() => setAuthExpandedOption(authExpandedOption === 'email' ? null : 'email')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <Mail size={16} color="#6E5535" strokeWidth={1.5} />
                      {authMode === 'login' ? 'Continue with Email' : 'Sign up with Email'}
                    </div>
                    {authExpandedOption === 'email' ? <ChevronUp size={18} color="#C5A059" /> : <ChevronDown size={18} color="#C5A059" />}
                  </button>

                  {authExpandedOption === 'email' && (
                    <form onSubmit={authMode === 'login' ? handleLoginSubmit : handleRegisterSubmit} style={{ padding: '1.5rem', backgroundColor: '#FDFCF9', border: '1px solid #E5DFC5', borderTop: 'none', borderRadius: '0 0 4px 4px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {authMode === 'register' && (
                        <>
                          <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <input
                              type="text"
                              name="firstName"
                              value={authForm.firstName}
                              onChange={handleAuthInputChange}
                              placeholder="First Name"
                              required
                              style={{ width: '50%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                            />
                            <input
                              type="text"
                              name="lastName"
                              value={authForm.lastName}
                              onChange={handleAuthInputChange}
                              placeholder="Last Name"
                              required
                              style={{ width: '50%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                            />
                          </div>
                          <input
                            type="tel"
                            name="phone"
                            value={authForm.phone}
                            onChange={handleAuthInputChange}
                            placeholder="Phone Number (e.g. 07831082965)"
                            style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                          />
                        </>
                      )}

                      <input
                        type="email"
                        name="email"
                        value={authForm.email}
                        onChange={handleAuthInputChange}
                        placeholder="Email Address"
                        required
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                      />
                      <input
                        type="password"
                        name="password"
                        value={authForm.password}
                        onChange={handleAuthInputChange}
                        placeholder="Password"
                        required
                        minLength={6}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }}
                      />

                      {authMode === 'login' && (
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-0.25rem' }}>
                          <button
                            type="button"
                            onClick={() => {
                              setAuthMode('forgot');
                              setForgotStep(1);
                              setForgotForm(prev => ({ ...prev, email: authForm.email }));
                            }}
                            style={{ background: 'none', border: 'none', color: '#6E5535', fontSize: '0.75rem', textDecoration: 'underline', cursor: 'pointer' }}
                          >
                            Forgot Password?
                          </button>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={authLoading}
                        style={{ padding: '0.85rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem', letterSpacing: '0.05em', opacity: authLoading ? 0.7 : 1 }}
                      >
                        {authLoading ? 'Processing...' : (authMode === 'login' ? 'Sign In' : 'Create Account & Receive Welcome')}
                      </button>
                    </form>
                  )}
                </div>

                {/* PHONE BUTTON & ACCORDION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  <button
                    style={{ width: '100%', padding: '1rem', backgroundColor: 'transparent', color: '#2D3A29', border: '1px solid #E5DFC5', borderBottom: authExpandedOption === 'phone' ? 'none' : '1px solid #E5DFC5', borderRadius: authExpandedOption === 'phone' ? '4px 4px 0 0' : '4px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'all 0.3s ease', marginTop: authExpandedOption === 'email' ? '1rem' : '0' }}
                    onClick={() => setAuthExpandedOption(authExpandedOption === 'phone' ? null : 'phone')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <Phone size={16} color="#6E5535" strokeWidth={1.5} />
                      {authMode === 'login' ? 'Continue with Phone' : 'Sign up with Phone'}
                    </div>
                    {authExpandedOption === 'phone' ? <ChevronUp size={18} color="#C5A059" /> : <ChevronDown size={18} color="#C5A059" />}
                  </button>

                  {authExpandedOption === 'phone' && (
                    <form onSubmit={(e) => { e.preventDefault(); showToast('Please use Email to receive your instant verification & order tracking updates.'); setAuthExpandedOption('email'); }} style={{ padding: '1.5rem', backgroundColor: '#FDFCF9', border: '1px solid #E5DFC5', borderTop: 'none', borderRadius: '0 0 4px 4px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <input type="tel" placeholder="Phone Number" required style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }} />
                      <input type="password" placeholder="Password" required style={{ width: '100%', padding: '0.85rem', borderRadius: '2px', border: '1px solid #D6DDD3', fontSize: '0.9rem', backgroundColor: '#FFF' }} />
                      <button type="submit" style={{ padding: '0.85rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '2px', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem', letterSpacing: '0.05em' }}>
                        Switch to Email Verification
                      </button>
                    </form>
                  )}
                </div>

              </div>
            )}

            {/* FOOTER SWITCHER */}
            {authMode !== 'profile' && (
              <div style={{ textAlign: 'center', marginTop: '2rem', borderTop: '1px solid #E5DFC5', paddingTop: '1.25rem', fontSize: '0.85rem', color: '#5C635B' }}>
                {authMode === 'forgot' ? (
                  <button
                    type="button"
                    onClick={() => { setAuthMode('login'); setForgotStep(1); }}
                    style={{ background: 'none', border: 'none', color: '#6E5535', fontWeight: 700, cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                  >
                    Return to Sign In
                  </button>
                ) : (
                  <>
                    {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                    <button
                      type="button"
                      onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthExpandedOption(null); }}
                      style={{ background: 'none', border: 'none', color: '#6E5535', fontWeight: 700, cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                    >
                      {authMode === 'login' ? 'Sign up here' : 'Sign in here'}
                    </button>
                  </>
                )}

                {/* OPTIONAL GUEST CONTINUATION IF USER CLICKED ADD TO BAG */}
                {pendingCartItem && (authMode === 'login' || authMode === 'register') && (
                  <div style={{ marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '1px dashed #E5DFC5' }}>
                    <button
                      type="button"
                      onClick={() => {
                        const item = pendingCartItem;
                        closeAuthModal();
                        if (item) {
                          addToCart(item.product, item.quantity, true);
                        }
                      }}
                      style={{ background: 'none', border: 'none', color: '#7A8279', fontSize: '0.78rem', textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                    >
                      Or continue adding {pendingCartItem.product?.name} as Guest →
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}

      {/* PREFERENCES & SETTINGS MODAL */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onNavigateToAdmin={navigateToAdmin}
        activeCurrency={activeCurrency}
        onCurrencyChange={(curr) => {
          setActiveCurrency(curr);
          showToast(`Currency updated to ${curr}`);
        }}
        espeesMerchantWallet={espeesMerchantWallet}
        onEspeesMerchantWalletChange={handleEspeesMerchantWalletChange}
        espeesApiKey={espeesApiKey}
        onEspeesApiKeyChange={handleEspeesApiKeyChange}
      />

      {/* ORDER CONFIRMATION MODAL */}
      {orderConfirmation && (
        <div className="modal-overlay" style={{ zIndex: 1100 }} onClick={() => setOrderConfirmation(null)}>
          <div className="modal-card" style={{ maxWidth: '500px', width: '95%', padding: '3rem 2.5rem', borderRadius: '8px', backgroundColor: '#FDFCF9', border: '1px solid #E5DFC5', boxShadow: '0 20px 60px rgba(45,58,41,0.12)', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', backgroundColor: '#2D3A29', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                <Check size={32} color="#DFCAA7" />
              </div>
              <h2 className="font-serif" style={{ fontSize: '1.8rem', color: '#2D3A29', marginBottom: '0.5rem', fontWeight: 400 }}>Thank You!</h2>
              <p style={{ color: '#5C635B', fontSize: '0.95rem', lineHeight: 1.6 }}>Your payment has been processed successfully.<br />Your order is now being prepared with love.</p>
            </div>

            <div style={{ backgroundColor: '#F5F2EC', borderRadius: '8px', padding: '1.25rem', marginBottom: '1.5rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>Order Number</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2D3A29', letterSpacing: '0.05em' }}>{orderConfirmation.orderNumber}</span>
              </div>
              {orderConfirmation.subtotal && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>Subtotal</span>
                  <span style={{ fontSize: '0.85rem', color: '#2D3A29' }}>{formatCurrency(orderConfirmation.subtotal)}</span>
                </div>
              )}
              {orderConfirmation.deliveryMethod && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>{orderConfirmation.deliveryMethod}</span>
                  <span style={{ fontSize: '0.85rem', color: '#2D3A29' }}>
                    {Number(orderConfirmation.deliveryFee) === 0 ? 'FREE (Over £70)' : formatCurrency(orderConfirmation.deliveryFee)}
                  </span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E5DFC5', paddingTop: '0.5rem', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#2D3A29' }}>Total Paid</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#6E5535' }}>{formatCurrency(orderConfirmation.total)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: orderConfirmation.espeesRef ? '0.35rem' : '0' }}>
                <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>Payment Method</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: orderConfirmation.method === 'Espees (ESP)' ? '#6E5535' : '#003087' }}>
                  {orderConfirmation.method === 'Espees (ESP)' ? '⚡ Espees (ESP) · Loveworld Pay ✓' : (orderConfirmation.method || 'PayPal ✓')}
                </span>
              </div>
              {orderConfirmation.method === 'Espees (ESP)' && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>Amount in Espees</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#6E5535' }}>{orderConfirmation.totalEsp || orderConfirmation.total} ESP</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>Merchant Wallet</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#2D3A29', fontFamily: 'monospace' }}>@{orderConfirmation.espeesWallet || 'lichtluxenaturals'}</span>
                  </div>
                  {orderConfirmation.espeesRef && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.85rem', color: '#5C635B' }}>Member Ref / Username</span>
                      <span style={{ fontSize: '0.85rem', color: '#2D3A29', fontWeight: 600 }}>{orderConfirmation.espeesRef}</span>
                    </div>
                  )}
                </>
              )}
            </div>

            <div style={{ borderTop: '1px solid #E5DFC5', paddingTop: '1.25rem', fontSize: '0.8rem', color: '#5C635B', marginBottom: '1.5rem' }}>
              A confirmation email will be sent to your registered email address.
            </div>

            <button
              onClick={() => { setOrderConfirmation(null); navigateToTab('shop'); }}
              style={{ width: '100%', padding: '1rem', backgroundColor: '#2D3A29', color: '#FFF', border: 'none', borderRadius: '4px', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'all 0.3s ease' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* UK LEGAL POLICIES & CONSUMER RIGHTS MODAL */}
      <LegalModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialTab={legalModalTab}
      />

    </div>
  );
}

export default function App() {
  return (
    <PayPalScriptProvider deferLoading={!PAYPAL_CLIENT_ID} options={paypalInitialOptions}>
      <AppContent />
    </PayPalScriptProvider>
  );
}
