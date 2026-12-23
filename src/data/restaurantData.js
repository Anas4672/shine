// Central configuration & menu data for Shine Restaurant.
// Change brand info, contact numbers, prices, and items here for each restaurant client in minutes.

export const BRAND_CONFIG = {
  name: {
    en: 'Shine Restaurant',
    ta: 'ஷைன் உணவகம்',
  },
  tagline: {
    en: 'Tamil Nadu Family Kitchen',
    ta: 'தமிழ்நாடு குடும்ப சமையலறை',
  },
  demoNote: {
    en: 'Demo website. Want one for your restaurant? Message us.',
    ta: 'Demo website. Want one for your restaurant? Message us.',
  },
  contact: {
    phoneDisplay: '+91 90437 95926',
    phoneHref: 'tel:+919043795926',
    whatsappNumber: '919043795926',
    whatsappBaseUrl: 'https://wa.me/919043795926',
    instagramUrl: 'https://instagram.com/anas__noorjahan',
    instagramHandle: '@anas__noorjahan',
  },
  address: {
    en: '42 Anna Salai, Sample Nagar, Madurai, Tamil Nadu 625001 (Sample Address)',
    ta: '42 அண்ணா சாலை, மாதிரி நகர், மதுரை, தமிழ்நாடு 625001 (மாதிரி முகவரி)',
  },
  mapsUrl: 'https://maps.google.com/?q=Madurai,Tamil+Nadu',
  hours: {
    en: 'Open Daily: 7:00 AM – 10:30 PM',
    ta: 'தினமும் திறந்திருக்கும்: காலை 7:00 – இரவு 10:30',
  },
};

export function getWhatsAppOrderUrl(lang = 'en', dishName = '') {
  const message = dishName
    ? lang === 'ta'
      ? `வணக்கம் Shine Restaurant! நான் "${dishName}" ஆர்டர் செய்ய விரும்புகிறேன்.`
      : `Vanakkam Shine Restaurant! I would like to order: ${dishName}.`
    : lang === 'ta'
      ? 'வணக்கம் Shine Restaurant! நான் உணவு ஆர்டர் செய்ய விரும்புகிறேன்.'
      : 'Vanakkam Shine Restaurant! I would like to place an order.';
  return `${BRAND_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppBookingUrl({ name, date, time, guests }, lang = 'en') {
  const text =
    lang === 'ta'
      ? `வணக்கம் Shine Restaurant! இருக்கை முன்பதிவு:\nபெயர்: ${name}\nதேதி: ${date}\nநேரம்: ${time}\nநபர்கள்: ${guests}`
      : `Vanakkam Shine Restaurant! Table booking request:\nName: ${name}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}`;
  return `${BRAND_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export const UI_COPY = {
  nav: {
    menu: { en: 'Menu', ta: 'மெனு' },
    leafMeal: { en: 'Banana Leaf', ta: 'வாழை இலை' },
    story: { en: 'Story', ta: 'கதை' },
    book: { en: 'Book Table', ta: 'முன்பதிவு' },
    call: { en: 'Call', ta: 'அழைக்க' },
    whatsapp: { en: 'WhatsApp', ta: 'வாட்ஸ்அப்' },
  },
  hero: {
    curvedWord: 'விருந்து',
    badge: {
      en: 'WOOD-FIRED BIRYANI & FAMILY FEAST',
      ta: 'விறகு அடுப்பு பிரியாணி & குடும்ப விருந்து',
    },
    title: {
      en: 'Tradition served steaming hot.',
      ta: 'பாரம்பரிய சுவை ஆவி பறக்க.',
    },
    subtitle: {
      en: 'Slow-cooked Seeraga Samba dum biryani, crisp dosas, and festive banana-leaf meals made fresh for Tamil Nadu families.',
      ta: 'சீரக சம்பா தம் பிரியாணி, மொறுமொறு தோசை, மற்றும் வாழை இலை விருந்து உங்கள் குடும்பத்திற்காக புதிதாக சமைக்கப்படுகிறது.',
    },
    ctaWhatsApp: {
      en: 'Order on WhatsApp',
      ta: 'வாட்ஸ்அப்பில் ஆர்டர்',
    },
    ctaMenu: {
      en: 'See menu',
      ta: 'மெனுவை பார்க்க',
    },
    dragHint: {
      en: 'Drag pot to rotate • Tap to lift lid',
      ta: 'சுழற்ற இழுக்கவும் • மூடியைத் திறக்க தட்டவும்',
    },
    staticBadge: {
      en: 'Lite view active (3D paused for smooth performance)',
      ta: 'எளிய காட்சி (வேகமான செயல்திறனுக்காக)',
    },
    load3dBtn: {
      en: 'Enable 3D Pot',
      ta: '3D காட்சியை இயக்கு',
    },
    highlights: [
      {
        value: { en: '100% Wood-Fired', ta: 'விறகு அடுப்பு சமையல்' },
        label: { en: 'Seeraga Samba Dum', ta: 'சீரக சம்பா தம்' },
      },
      {
        value: { en: '7-Course', ta: '7 வகை பரிமாற்றம்' },
        label: { en: 'Banana Leaf Feast', ta: 'வாழை இலை விருந்து' },
      },
      {
        value: { en: '7 AM – 10:30 PM', ta: 'காலை 7 – இரவு 10:30' },
        label: { en: 'Fresh Family Dining', ta: 'குடும்ப உணவகம்' },
      },
    ],
  },
  leafMeal: {
    eyebrow: { en: 'SIGNATURE EXPERIENCE', ta: 'சிறப்பு விருந்து அனுபவம்' },
    title: {
      en: 'Scroll to serve the Banana Leaf Meal',
      ta: 'உருட்டவும் — வாழை இலை விருந்து பரிமாறப்படும்',
    },
    subtitle: {
      en: 'Each course arrives in traditional Tamil Nadu serving order right onto the 3D banana leaf as you scroll.',
      ta: 'நீங்கள் கீழே உருட்டும் போது தமிழ்நாட்டின் பாரம்பரிய வரிசையில் ஒவ்வொரு உணவும் 3D வாழை இலையில் பரிமாறப்படும்.',
    },
    courses: [
      {
        id: 'leaf',
        step: '01',
        en: 'Fresh Banana Leaf',
        ta: 'பசுமை வாழை இலை',
        descEn: 'Sprinkled with clean water and laid tip-to-left to welcome every guest.',
        descTa: 'தண்ணீர் தெளித்து சுத்தமாக்கப்பட்ட பசுமையான வாழை இலை விரிக்கப்படுகிறது.',
      },
      {
        id: 'rice',
        step: '02',
        en: 'Steaming Ponni Rice',
        ta: 'ஆவி பறக்கும் பொன்னி சாதம்',
        descEn: 'Fluffy, hot white Ponni rice piled generously at the center.',
        descTa: 'சூடான, மென்மையான பொன்னி அரிசி சாதம் இலையின் நடுவில் வைக்கப்படுகிறது.',
      },
      {
        id: 'sambar',
        step: '03',
        en: 'Drumstick Sambar',
        ta: 'முருங்கைக்காய் சாம்பார்',
        descEn: 'Slow-simmered toor dal with roasted shallots, tamarind, and curry leaves.',
        descTa: 'சின்ன வெங்காயம், முருங்கைக்காய், கறிவேப்பிலை மணக்கும் தாளித்த சாம்பார்.',
      },
      {
        id: 'poriyal',
        step: '04',
        en: 'Beans Coconut Poriyal',
        ta: 'பீன்ஸ் தேங்காய் பொரியல்',
        descEn: 'Crisp French beans tossed with mustard seeds and fresh grated coconut.',
        descTa: 'கடுகு தாளித்து, துருவிய தேங்காய் சேர்த்த மொறுமொறு பீன்ஸ் பொரியல்.',
      },
      {
        id: 'rasam',
        step: '05',
        en: 'Pepper Garlic Rasam',
        ta: 'மிளகு பூண்டு ரசம்',
        descEn: 'Comforting heirloom tomato-pepper broth served steaming in a brass katori.',
        descTa: 'தக்காளி, மிளகு, பூண்டு மணக்கும் சுவையான ரசம்.',
      },
      {
        id: 'appalam',
        step: '06',
        en: 'Crispy Urad Appalam',
        ta: 'மொறுமொறு உளுந்து அப்பளம்',
        descEn: 'Light, golden blistered papad for that classic Tamil meal crunch.',
        descTa: 'சாப்பாட்டுக்கு மொறுமொறு சுவை சேர்க்கும் பொன்னிற அப்பளம்.',
      },
      {
        id: 'payasam',
        step: '07',
        en: 'Ghee Cashew Payasam',
        ta: 'நெய் முந்திரி பாயசம்',
        descEn: 'Silky vermicelli milk payasam studded with roasted cashews & cardamom.',
        descTa: 'நெய்யில் வறுத்த முந்திரி, ஏலக்காய் மணக்கும் இனிப்பு பாயசம்.',
      },
    ],
  },
  menu: {
    eyebrow: { en: 'CURATED MENU (SAMPLE PRICES)', ta: 'உணவு பட்டியல் (மாதிரி விலைகள்)' },
    title: { en: 'Fresh from the Tawa & Dum Handi', ta: 'தவா மற்றும் தம் பாத்திரத்திலிருந்து நேரடியாக' },
    subtitle: {
      en: 'Sample Tamil Nadu restaurant pricing in ₹. Every dish card links straight to WhatsApp ordering.',
      ta: 'தமிழ்நாடு உணவக மாதிரி விலைகள் (₹). ஒவ்வொரு உணவையும் வாட்ஸ்அப்பில் உடனே ஆர்டர் செய்யலாம்.',
    },
    orderBtn: { en: 'Order', ta: 'ஆர்டர்' },
    vegLabel: { en: 'Vegetarian', ta: 'சைவம்' },
    nonVegLabel: { en: 'Non-Vegetarian', ta: 'அசைவம்' },
  },
  special: {
    badge: { en: "TODAY'S SPECIAL OFFER (SAMPLE)", ta: 'இன்றைய சிறப்பு சலுகை (மாதிரி)' },
    title: {
      en: 'Family Virundhu Biryani Bucket — ₹799',
      ta: 'குடும்ப விருந்து பிரியாணி பக்கெட் — ₹799',
    },
    desc: {
      en: 'Serves 4 • Wood-fired Seeraga Samba Chicken Biryani + Chicken 65 + 4 Boiled Eggs + Onion Raita + Bread Halwa.',
      ta: '4 நபர்களுக்கு • விறகு அடுப்பு சீரக சம்பா சிக்கன் பிரியாணி + சிக்கன் 65 + 4 முட்டை + தயிர் பச்சடி + பிரெட் அல்வா.',
    },
    cta: {
      en: 'Claim Offer on WhatsApp',
      ta: 'வாட்ஸ்அப்பில் சலுகையைப் பெறுக',
    },
  },
  story: {
    eyebrow: { en: 'OUR STORY & GALLERY', ta: 'எங்கள் கதை & காட்சிகள்' },
    title: {
      en: 'Built on Grandma’s Wood-Fired Recipes',
      ta: 'பாட்டி கைப்பக்குவத்தில் உருவான சுவை',
    },
    p1: {
      en: 'At Shine Restaurant, every morning starts at 5 AM grinding wet-stone idli batter, roasting whole spices for our Chettinad masalas, and sealing brass biryani handis over glowing tamarind wood.',
      ta: 'ஷைன் உணவகத்தில் தினமும் அதிகாலை 5 மணிக்கு இட்லி மாவு அரைப்பது முதல், செட்டிநாடு மசாலா வறுப்பது மற்றும் புளியமர விறகு அடுப்பில் பிரியாணி தம் போடுவது வரை அனைத்தும் புதிதாக தயாராகிறது.',
    },
    p2: {
      en: 'Whether it is a quick filter coffee & ghee roast or a Sunday family celebration on banana leaves, we bring warm Tamil hospitality to every table.',
      ta: 'காலை ஃபில்டர் காபி & நெய் ரோஸ்ட் ஆனாலும் சரி, ஞாயிறு குடும்ப வாழை இலை விருந்தானாலும் சரி — தமிழ் விருந்தோம்பலுடன் பரிமாறுகிறோம்.',
    },
  },
  reviews: {
    badge: { en: 'SAMPLE REVIEWS • DEMO CONTENT', ta: 'மாதிரி மதிப்புரைகள் • DEMO' },
    title: {
      en: 'Loved by Tamil Nadu Families',
      ta: 'குடும்பங்கள் விரும்பும் சுவை',
    },
    subtitle: {
      en: 'Clearly labelled sample reviews demonstrating how real Google customer praise looks on your restaurant site.',
      ta: 'உங்கள் உணவக இணையதளத்தில் வாடிக்கையாளர் கருத்துகள் எவ்வாறு காட்சியளிக்கும் என்பதற்கான மாதிரி மதிப்புரைகள்.',
    },
  },
  visit: {
    eyebrow: { en: 'VISIT US', ta: 'எங்களை சந்திக்க' },
    title: { en: 'Come Hungry, Leave Happy', ta: 'பசியோடு வாருங்கள், மகிழ்ச்சியோடு செல்லுங்கள்' },
    hoursLabel: { en: 'Opening Hours', ta: 'திறந்திருக்கும் நேரம்' },
    addressLabel: { en: 'Sample Location', ta: 'மாதிரி முகவரி' },
    mapBtn: { en: 'Open in Google Maps', ta: 'Google Maps-ல் பார்க்க' },
  },
  booking: {
    eyebrow: { en: 'TABLE RESERVATION', ta: 'இருக்கை முன்பதிவு' },
    title: { en: 'Book Your Family Table in 10 Seconds', ta: '10 நொடிகளில் குடும்ப இருக்கை முன்பதிவு' },
    subtitle: {
      en: 'Fill in your details below — it opens a ready-to-send WhatsApp reservation message directly with the restaurant.',
      ta: 'கீழே விவரங்களை நிரப்புங்கள் — உடனே உணவக வாட்ஸ்அப்பில் முன்பதிவு செய்தி திறக்கும்.',
    },
    fields: {
      name: { en: 'Your Name', ta: 'உங்கள் பெயர்' },
      namePlaceholder: { en: 'e.g. Karthik Sundaram', ta: 'எ.கா. கார்த்திக் சுந்தரம்' },
      date: { en: 'Date', ta: 'தேதி' },
      time: { en: 'Time Slot', ta: 'நேரம்' },
      guests: { en: 'Guests', ta: 'நபர்கள்' },
      submit: { en: 'Confirm via WhatsApp', ta: 'வாட்ஸ்அப்பில் உறுதி செய்' },
    },
    errors: {
      name: {
        en: 'Please enter a valid name (2–60 characters).',
        ta: 'சரியான பெயரை உள்ளிடவும் (2–60 எழுத்துக்கள்).',
      },
      date: {
        en: 'Please select today or a future date.',
        ta: 'இன்றைய அல்லது எதிர்கால தேதியைத் தேர்ந்தெடுக்கவும்.',
      },
      time: {
        en: 'Please select a dining time.',
        ta: 'உணவு நேரத்தைத் தேர்ந்தெடுக்கவும்.',
      },
      guests: {
        en: 'Guests must be between 1 and 20.',
        ta: 'நபர்களின் எண்ணிக்கை 1 முதல் 20க்குள் இருக்க வேண்டும்.',
      },
    },
  },
  footer: {
    enquiriesTitle: {
      en: 'Website Design Enquiries',
      ta: 'இணையதள வடிவமைப்பு தொடர்புக்கு',
    },
    callLabel: { en: 'Call Us', ta: 'தொலைபேசி' },
    whatsappLabel: { en: 'Chat on WhatsApp', ta: 'வாட்ஸ்அப்' },
    instaLabel: { en: 'Instagram', ta: 'இன்ஸ்டாகிராம்' },
  },
};

export const MENU_CATEGORIES = [
  { id: 'tiffin', en: 'Tiffin', ta: 'டிபன்' },
  { id: 'meals', en: 'Meals', ta: 'சாப்பாடு' },
  { id: 'biryani', en: 'Biryani', ta: 'பிரியாணி' },
  { id: 'parotta', en: 'Parotta', ta: 'பரோட்டா' },
  { id: 'drinks', en: 'Drinks', ta: 'பானங்கள்' },
];

export const MENU_ITEMS = {
  tiffin: [
    {
      id: 'tiffin-1',
      nameEn: 'Malli Idli (2 pcs)',
      nameTa: 'மல்லிப்பூ இட்லி (2)',
      descEn: 'Pillow-soft steamed idlis served with 3 fresh chutneys and hot tiffin sambar.',
      descTa: 'பஞ்சு போன்ற சூடான இட்லி, 3 வகை சட்னி மற்றும் டிபன் சாம்பார் உடன்.',
      price: 50,
      isVeg: true,
      image: './images/tiffin-dosa.jpg',
    },
    {
      id: 'tiffin-2',
      nameEn: 'Ghee Roast Masala Dosa',
      nameTa: 'நெய் ரோஸ்ட் மசாலா தோசை',
      badgeEn: 'Bestseller',
      badgeTa: 'அதிகம் விற்பனை',
      descEn: 'Paper-crisp golden roast drizzled with pure cow ghee and spiced potato masala.',
      descTa: 'சுத்தமான பசு நெய் ஊற்றி சுட்ட மொறுமொறு மசாலா தோசை.',
      price: 140,
      isVeg: true,
      image: './images/tiffin-dosa.jpg',
    },
    {
      id: 'tiffin-3',
      nameEn: 'Madurai Kari Dosa',
      nameTa: 'மதுரை கறி தோசை',
      descEn: 'Thick kal dosa layered with beaten egg and slow-cooked Chettinad mutton keema.',
      descTa: 'கல் தோசையில் முட்டை மற்றும் மட்டன் சுக்கா கறி சேர்த்த மதுரை ஸ்பெஷல்.',
      price: 240,
      isVeg: false,
      image: './images/parotta-salna.jpg',
    },
    {
      id: 'tiffin-4',
      nameEn: 'Podi Onion Uttapam',
      nameTa: 'பொடி வெங்காய ஊத்தப்பம்',
      descEn: 'Fluffy dosa topped with caramelized shallots, curry leaves, and sesame idli podi.',
      descTa: 'சின்ன வெங்காயம், கறிவேப்பிலை, எள்ளுப் பொடி தூவிய சூடான ஊத்தப்பம்.',
      price: 130,
      isVeg: true,
      image: './images/tiffin-dosa.jpg',
    },
  ],
  meals: [
    {
      id: 'meals-1',
      nameEn: 'Traditional Banana Leaf Veg Meals',
      nameTa: 'பாரம்பரிய வாழை இலை சைவ சாப்பாடு',
      descEn: 'Unlimited Ponni rice, sambar, kara kuzhambu, rasam, kootu, poriyal, curd, appalam & payasam.',
      descTa: 'பொன்னி சாதம், சாம்பார், காரக்குழம்பு, ரசம், கூட்டு, பொரியல், மோர், அப்பளம், பாயசம்.',
      price: 160,
      isVeg: true,
      image: './images/banana-leaf-meals.jpg',
    },
    {
      id: 'meals-2',
      nameEn: 'Shine Virundhu Non-Veg Meals',
      nameTa: 'ஷைன் விருந்து அசைவ சாப்பாடு',
      badgeEn: 'Family Feast',
      badgeTa: 'குடும்ப விருந்து',
      descEn: 'Full banana leaf meal with chicken kuzhambu, mutton chukka, omelette, rasam & curd.',
      descTa: 'சிக்கன் குழம்பு, மட்டன் சுக்கா, ஆம்லெட், ரசம், மோர் கொண்ட முழு அசைவ விருந்து.',
      price: 250,
      isVeg: false,
      image: './images/banana-leaf-meals.jpg',
    },
    {
      id: 'meals-3',
      nameEn: 'Madurai Meen Kuzhambu Meals',
      nameTa: 'மதுரை மீன் குழம்பு சாப்பாடு',
      descEn: 'Tangy tamarind-fish curry over hot rice served with crispy fish fry & sides.',
      descTa: 'மண் சட்டி மீன் குழம்பு, மீன் வறுவல் மற்றும் சாதம் கொண்ட சுவையான விருந்து.',
      price: 260,
      isVeg: false,
      image: './images/banana-leaf-meals.jpg',
    },
    {
      id: 'meals-4',
      nameEn: 'Tempered Curd Rice & Pickle',
      nameTa: 'தாளித்த தயிர் சாதம் & ஊறுகாய்',
      descEn: 'Creamy farm curd rice tempered with mustard, ginger, pomegranate, and mango pickle.',
      descTa: 'கடுகு, இஞ்சி, மாதுளை சேர்த்து தாளித்த குளிர்ந்த தயிர் சாதம்.',
      price: 95,
      isVeg: true,
      image: './images/banana-leaf-meals.jpg',
    },
  ],
  biryani: [
    {
      id: 'biryani-1',
      nameEn: 'Seeraga Samba Chicken Dum Biryani',
      nameTa: 'சீரக சம்பா சிக்கன் தம் பிரியாணி',
      badgeEn: "Chef's Signature",
      badgeTa: 'சிறப்பு தம் பிரியாணி',
      descEn: 'Fragrant short-grain Seeraga Samba rice dum-cooked with bone-in chicken, mint, and boiled egg.',
      descTa: 'மணக்கும் சீரக சம்பா அரிசி, சிக்கன், புதினா, முட்டை சேர்த்து விறகு அடுப்பு தம் பிரியாணி.',
      price: 220,
      isVeg: false,
      image: './images/biryani-handi.jpg',
    },
    {
      id: 'biryani-2',
      nameEn: 'Madurai Mutton Dum Biryani',
      nameTa: 'மதுரை மட்டன் தம் பிரியாணி',
      descEn: 'Tender goat pieces marinated overnight in curd and whole spices, slow-sealed in brass handi.',
      descTa: 'இளங்கறி மட்டன் மற்றும் முழு மசாலாக்கள் சேர்த்த பாரம்பரிய தம் பிரியாணி.',
      price: 320,
      isVeg: false,
      image: './images/biryani-handi.jpg',
    },
    {
      id: 'biryani-3',
      nameEn: 'Masala Egg Dum Biryani',
      nameTa: 'மசாலா முட்டை தம் பிரியாணி',
      descEn: 'Aromatic biryani rice layered with spiced pan-roasted farm eggs and onion raita.',
      descTa: 'மசாலாவில் வறுத்த முட்டைகளுடன் கூடிய மணக்கும் சீரக சம்பா பிரியாணி.',
      price: 165,
      isVeg: false,
      image: './images/biryani-handi.jpg',
    },
    {
      id: 'biryani-4',
      nameEn: 'Chettinad Mushroom Biryani',
      nameTa: 'செட்டிநாடு காளான் பிரியாணி',
      descEn: 'Button mushrooms tossed in stone-ground Chettinad spice paste and golden saffron rice.',
      descTa: 'செட்டிநாடு மசாலாவில் வதக்கிய காளான் மற்றும் நெய் பிரியாணி.',
      price: 185,
      isVeg: true,
      image: './images/biryani-handi.jpg',
    },
  ],
  parotta: [
    {
      id: 'parotta-1',
      nameEn: 'Madurai Bun Parotta (2 pcs) & Salna',
      nameTa: 'மதுரை பன் பரோட்டா (2) & சால்னா',
      descEn: 'Fluffy, crisp-edged spiral parottas paired with rich empty pepper salna.',
      descTa: 'அடுக்கு அடுக்கான மொறுமொறு பன் பரோட்டா மற்றும் மிளகு சால்னா.',
      price: 80,
      isVeg: true,
      image: './images/parotta-salna.jpg',
    },
    {
      id: 'parotta-2',
      nameEn: 'Chicken Kizhi Parotta',
      nameTa: 'சிக்கன் கிழி பரோட்டா',
      badgeEn: 'Madurai Famous',
      badgeTa: 'மதுரை ஸ்பெஷல்',
      descEn: 'Parottas soaked in spicy chicken masala, steamed inside a charred banana leaf parcel.',
      descTa: 'சிக்கன் மசாலா, சால்னா ஊற்றி வாழை இலையில் கட்டி சுட்ட கிழி பரோட்டா.',
      price: 230,
      isVeg: false,
      image: './images/parotta-salna.jpg',
    },
    {
      id: 'parotta-3',
      nameEn: 'Chicken Kothu Parotta',
      nameTa: 'சிக்கன் கொத்து பரோட்டா',
      descEn: 'Minced parotta rhythmically chopped on hot iron tawa with chicken roast, egg & curry leaves.',
      descTa: 'சூடான தவாவில் சிக்கன், முட்டை, சால்னா சேர்த்து கொத்திய சுவையான கொத்து பரோட்டா.',
      price: 210,
      isVeg: false,
      image: './images/parotta-salna.jpg',
    },
    {
      id: 'parotta-4',
      nameEn: 'Egg Veechu Parotta',
      nameTa: 'முட்டை வீச்சு பரோட்டா',
      descEn: 'Paper-thin folded parotta stuffed with spiced farm egg and served with salna.',
      descTa: 'மெல்லிய லேயர் பரோட்டாவில் மசாலா முட்டை சேர்த்து சுட்ட வீச்சு பரோட்டா.',
      price: 120,
      isVeg: false,
      image: './images/parotta-salna.jpg',
    },
  ],
  drinks: [
    {
      id: 'drinks-1',
      nameEn: 'Brass Davara Filter Coffee',
      nameTa: 'டவரா ஃபில்டர் காபி',
      badgeEn: 'Fresh Brew',
      badgeTa: 'சூடான டிகிரி காபி',
      descEn: 'Freshly brewed Kumbakonam degree coffee frothed high in traditional brass davara-tumbler.',
      descTa: 'புதிதாக வடிச்ச டிகாக்ஷன் மற்றும் நுரை பொங்கும் கும்பகோணம் டிகிரி காபி.',
      price: 40,
      isVeg: true,
      image: './images/drinks-coffee.jpg',
    },
    {
      id: 'drinks-2',
      nameEn: 'Madurai Famous Jigarthanda',
      nameTa: 'மதுரை ஃபேமஸ் ஜிகர்தண்டா',
      descEn: 'Chilled reduced milk, badam pisin, nannari syrup, and house-churned basundi ice cream.',
      descTa: 'பாதாம் பிசின், நன்னாரி, பால்கோவா ஐஸ்கிரீம் கலந்த குளிர்ந்த மதுரை ஜிகர்தண்டா.',
      price: 110,
      isVeg: true,
      image: './images/drinks-coffee.jpg',
    },
    {
      id: 'drinks-3',
      nameEn: 'Nannari Lemon Sarbath',
      nameTa: 'நன்னாரி எலுமிச்சை சர்பத்',
      descEn: 'Cooling herbal sarsaparilla root syrup with fresh squeezed lime and sabja seeds.',
      descTa: 'உடலுக்கு குளிர்ச்சி தரும் நன்னாரி வேர், எலுமிச்சை மற்றும் சப்ஜா சர்பத்.',
      price: 55,
      isVeg: true,
      image: './images/drinks-coffee.jpg',
    },
    {
      id: 'drinks-4',
      nameEn: 'Chilled Elaneer Payasam',
      nameTa: 'இளநீர் பாயசம்',
      descEn: 'Tender coconut water and silky coconut pulp blended with cardamom-scented milk.',
      descTa: 'இளநீர் வழுக்கை மற்றும் ஏலக்காய் மணக்கும் குளிர்ந்த பாயசம்.',
      price: 95,
      isVeg: true,
      image: './images/drinks-coffee.jpg',
    },
  ],
};

export const GALLERY_PHOTOS = [
  {
    src: './images/story-kitchen.jpg',
    altEn: 'Chef preparing wood-fired biryani and hot parottas at Shine Restaurant',
    altTa: 'ஷைன் உணவக சமையலறையில் விறகு அடுப்பு பிரியாணி தயாரிப்பு',
    captionEn: '5 AM Fresh Kitchen Prep',
    captionTa: 'அதிகாலை 5 மணி சமையல்',
  },
  {
    src: './images/biryani-handi.jpg',
    altEn: 'Steaming Seeraga Samba chicken dum biryani in brass handi',
    altTa: 'தாமிரப் பாத்திரத்தில் ஆவி பறக்கும் சீரக சம்பா பிரியாணி',
    captionEn: 'Brass Handi Dum Biryani',
    captionTa: 'தம் பிரியாணி',
  },
  {
    src: './images/banana-leaf-meals.jpg',
    altEn: 'Traditional Tamil Nadu banana leaf meal spread',
    altTa: 'பாரம்பரிய தமிழ்நாடு வாழை இலை விருந்து',
    captionEn: '7-Course Banana Leaf Feast',
    captionTa: 'வாழை இலை விருந்து',
  },
  {
    src: './images/drinks-coffee.jpg',
    altEn: 'Frothing South Indian filter coffee in brass davara and Madurai Jigarthanda',
    altTa: 'டவரா ஃபில்டர் காபி மற்றும் மதுரை ஜிகர்தண்டா',
    captionEn: 'Filter Coffee & Jigarthanda',
    captionTa: 'ஃபில்டர் காபி & ஜிகர்தண்டா',
  },
];

export const SAMPLE_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Aravindh Krishnan (Sample)',
    rating: 5,
    tagEn: 'Family Sunday Lunch',
    tagTa: 'ஞாயிறு குடும்ப மதிய உணவு',
    quoteEn:
      '“The Seeraga Samba biryani aroma hits you the moment the handi opens, and the banana leaf meals feel just like a wedding feast.”',
    quoteTa:
      '“பிரியாணி பாத்திரம் திறக்கும்போதே மணம் அள்ளுது. வாழை இலை சாப்பாடு கல்யாண விருந்து போல அருமையாக இருந்தது.”',
  },
  {
    id: 'rev-2',
    name: 'Priya Venkatesh (Sample)',
    rating: 5,
    tagEn: 'Evening Tiffin & Coffee',
    tagTa: 'மாலை டிபன் & காபி',
    quoteEn:
      '“Crisp Madurai bun parotta with hot salna and brass-davara filter coffee. Clean family seating and super quick service!”',
    quoteTa:
      '“மொறுமொறு பன் பரோட்டாவும், டவரா ஃபில்டர் காபியும் அருமை. குடும்பத்துடன் அமர சுத்தமான இடம்!”',
  },
  {
    id: 'rev-3',
    name: 'Mohammed Irfan (Sample)',
    rating: 5,
    tagEn: 'WhatsApp Table Booking',
    tagTa: 'வாட்ஸ்அப் முன்பதிவு',
    quoteEn:
      '“Booked a table for 8 in ten seconds on WhatsApp. Our chicken kizhi parotta and Jigarthanda arrived piping hot and chilled!”',
    quoteTa:
      '“வாட்ஸ்அப்பில் 10 நொடிகளில் 8 பேருக்கு டேபிள் புக் செய்தோம். கிழி பரோட்டாவும் ஜிகர்தண்டாவும் சூப்பர்!”',
  },
];
