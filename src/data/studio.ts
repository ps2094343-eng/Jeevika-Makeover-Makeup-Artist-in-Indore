export type Language = 'en' | 'hi';

export type LookCategory = 'all' | 'bridal' | 'party' | 'festive' | 'hair';
export type JournalCategory = 'all' | 'bridal' | 'festive' | 'academy';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LookItem {
  id: string;
  category: Exclude<LookCategory, 'all'>;
  layout: 'wide' | 'tall' | 'standard';
  image?: string;
  alt?: LocalizedText;
  typoVariant?: 'garnet' | 'sand';
  plateIndex: string;
  title: LocalizedText;
  occasion: LocalizedText;
  finish: LocalizedText;
  duration: LocalizedText;
  summary: LocalizedText;
  plateQuote?: LocalizedText;
  serviceId: string;
}

export interface ServiceItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: LocalizedText;
}

export interface ServiceGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: ServiceItem[];
}

export interface ChannelLink {
  id: string;
  label: LocalizedText;
  handle: string;
  detail: LocalizedText;
  href: string;
}

export interface JournalPost {
  id: string;
  category: Exclude<JournalCategory, 'all'>;
  dateLabel: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: { heading?: LocalizedText; body: LocalizedText }[];
  sourceUrl: string;
}

export interface AcademyCourse {
  id: string;
  index: string;
  duration: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  serviceId: string;
}

export interface ReviewTheme {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  source: LocalizedText;
}

export const STUDIO_INFO = {
  brandEn: 'Jeevika Makeovers',
  brandHi: 'जीविका मेकओवर',
  artistEn: 'Jeevika Sharma',
  artistHi: 'जीविका शर्मा',
  phoneDisplay: '+91 79874 26402',
  phoneRaw: '917987426402',
  addressEn: 'AB Road, near MRD Plaza, opposite Canara Bank, Manglaya Sadak (Mangliya), Indore, Madhya Pradesh 453771',
  addressHi: 'एबी रोड, एमआरडी प्लाज़ा के पास, केनरा बैंक के सामने, मांगलिया सड़क (मांगलिया), इंदौर, मध्य प्रदेश 453771',
  hoursEn: 'Monday – Sunday · 11:00 AM – 7:00 PM',
  hoursHi: 'सोमवार – रविवार · सुबह 11:00 – शाम 7:00 बजे',
  rating: '4.9',
  ratingCountLabelEn: '4.9 / 5 across Justdial & Magicpin listings',
  ratingCountLabelHi: 'जस्टडायल एवं मैजिकपिन पर 4.9 / 5 रेटिंग',
  blogspotUrl: 'https://jeevikamakeovers.blogspot.com/',
  blogspotAltUrl: 'https://jeevikamakeover.blogspot.com/',
  instagramUrl: 'https://www.instagram.com/jeevikamakeovers/',
  youtubeUrl: 'https://www.youtube.com/@jeevikamakeovers',
  images: {
    heroBridal: './src/assets/images/hero_bridal_portrait_1798137639826.jpg',
    receptionGlam: './src/assets/images/portfolio_reception_glam_1798137639200.jpg',
    haldiFestive: './src/assets/images/portfolio_haldi_festive_1798137641032.jpg',
    hairStyling: './src/assets/images/portfolio_hair_styling_1798137641065.jpg',
    artistPortrait: './src/assets/images/artist_jeevika_studio_1798137640739.jpg',
    skinFlatlay: './src/assets/images/studio_skin_care_1798137638233.jpg',
  },
};

export const UI_COPY = {
  skipLink: { en: 'Skip to main content', hi: 'मुख्य सामग्री पर जाएं' },
  nav: {
    portfolio: { en: 'Portfolio', hi: 'पोर्टफोलियो' },
    services: { en: 'Services', hi: 'सेवाएं' },
    journal: { en: 'Journal', hi: 'ब्लॉग' },
    academy: { en: 'Academy', hi: 'अकादमी' },
    reviews: { en: 'Reviews', hi: 'समीक्षाएं' },
    bookCta: { en: 'Book Consultation', hi: 'परामर्श बुक करें' },
  },
  hero: {
    kicker: {
      en: 'Indore · जीविका मेकओवर · 7+ Years in Artistry',
      hi: 'इंदौर · Jeevika Makeovers · 7+ वर्षों का अनुभव',
    },
    title: {
      en: 'Bridal & Editorial Makeup Artistry',
      hi: 'ब्राइडल एवं एडिटोरियल मेकअप कला',
    },
    lead: {
      en: 'Signature bridal, reception, festive and model makeovers by Jeevika Sharma at AB Road, Manglaya Sadak, Indore. Rooted in luminous skin preparation, clean craft and calm studio hospitality.',
      hi: 'मांगलिया सड़क, एबी रोड, इंदौर में जीविका शर्मा द्वारा सिग्नेचर ब्राइडल, रिसेप्शन, फेस्टिव और मॉडल मेकओवर। निखरी त्वचा की तैयारी, बारीक कला और सहज स्टूडियो अनुभव के साथ।',
    },
    primaryCta: { en: 'Book Bridal Consultation', hi: 'ब्राइडल परामर्श बुक करें' },
    secondaryCta: { en: 'Explore Lookbook', hi: 'लुकबुक देखें' },
    note: {
      en: 'Brings together Jeevika Makeovers studio details, Blogspot notes (jeevikamakeovers.blogspot.com), YouTube (@jeevikamakeovers) and Instagram presence.',
      hi: 'इसमें जीविका मेकओवर स्टूडियो विवरण, ब्लॉगस्पॉट लेख (jeevikamakeovers.blogspot.com), यूट्यूब (@jeevikamakeovers) और इंस्टाग्राम जानकारी एक साथ संकलित है।',
    },
  },
  proof: [
    {
      value: '7+',
      label: { en: 'Years of makeup & hair experience', hi: 'वर्षों का मेकअप एवं हेयर अनुभव' },
    },
    {
      value: '4.9 / 5',
      label: { en: 'Justdial & Magicpin client rating', hi: 'जस्टडायल एवं मैजिकपिन ग्राहक रेटिंग' },
    },
    {
      value: '11–7',
      label: { en: 'Open daily, Monday to Sunday', hi: 'सोमवार से रविवार प्रतिदिन खुला' },
    },
    {
      value: { en: 'Indore', hi: 'इंदौर' },
      label: { en: 'AB Road, Manglaya Sadak 453771', hi: 'एबी रोड, मांगलिया सड़क 453771' },
    },
  ],
  ribbon: {
    en: 'Bridal Makeovers · Reception Glamour · Hair Styling & Gajra · Skin Preparation · Beauty Academy · Manglaya Sadak, Indore',
    hi: 'ब्राइडल मेकओवर · रिसेप्शन ग्लैमर · हेयर स्टाइलिंग व गजरा · स्किन केयर · ब्यूटी अकादमी · मांगलिया सड़क, इंदौर',
  },
  portfolio: {
    kicker: { en: 'Selected Work', hi: 'चुनिंदा कार्य' },
    title: { en: 'Signature Lookbook', hi: 'सिग्नेचर लुकबुक' },
    lead: {
      en: 'Explore bridal, party, festive and hairstyling compositions. Select any plate to read finish notes and request a matching look.',
      hi: 'ब्राइडल, पार्टी, फेस्टिव और हेयर स्टाइलिंग लुक देखें। विवरण पढ़ने और बुकिंग अनुरोध के लिए किसी भी लुक को चुनें।',
    },
    filters: {
      all: { en: 'All Looks', hi: 'सभी लुक' },
      bridal: { en: 'Bridal', hi: 'ब्राइडल' },
      party: { en: 'Party & Reception', hi: 'पार्टी एवं रिसेप्शन' },
      festive: { en: 'Festive', hi: 'फेस्टिव' },
      hair: { en: 'Hair Styling', hi: 'हेयर स्टाइलिंग' },
    },
    showing: { en: 'Showing', hi: 'प्रदर्शित' },
    of: { en: 'of', hi: 'में से' },
    looks: { en: 'looks', hi: 'लुक' },
    bookThisLook: { en: 'Book This Look', hi: 'यह लुक बुक करें' },
  },
  services: {
    kicker: { en: 'Menu & Rates', hi: 'सेवाएं एवं दरें' },
    title: { en: 'Services & Salon Care', hi: 'सेवाएं एवं सैलून केयर' },
    lead: {
      en: 'Makeup packages are customized after skin and outfit consultation. Listed salon prices reflect verified starting rates reported on local Indore listings.',
      hi: 'मेकअप पैकेज त्वचा और परिधान के अनुसार तय किए जाते हैं। सैलून सेवाओं की शुरुआती दरें इंदौर की स्थानीय सूचियों के अनुसार हैं।',
    },
    inquire: { en: 'Inquire', hi: 'पूछताछ करें' },
  },
  about: {
    kicker: { en: 'Lead Artist & Online Presence', hi: 'प्रमुख आर्टिस्ट एवं ऑनलाइन उपस्थिति' },
    title: { en: 'Jeevika Sharma', hi: 'जीविका शर्मा' },
    bio1: {
      en: 'Based in Indore, Madhya Pradesh, Jeevika Sharma founded Jeevika Makeovers with more than seven years of hands-on experience across bridal, party, festive and model makeovers. Her approach emphasizes breathable skin-like finishes, thoughtful eye framing and traditional drapery suited to long Indian wedding hours.',
      hi: 'इंदौर, मध्य प्रदेश की जीविका शर्मा ने सात वर्षों से अधिक के अनुभव के साथ जीविका मेकओवर की स्थापना की। उनका कार्य प्राकृतिक निखार, सटीक आई मेकअप और भारतीय शादी समारोहों के लंबे घंटों के अनुकूल टिकाऊ फ़िनिश पर केंद्रित है।',
    },
    bio2: {
      en: 'Alongside the AB Road studio in Manglaya Sadak, Jeevika publishes festive guides and studio updates on Blogspot, shares video tutorials and bridal reels on YouTube, and connects with Indore brides on Instagram.',
      hi: 'मांगलिया सड़क स्थित स्टूडियो के साथ-साथ जीविका ब्लॉगस्पॉट पर फेस्टिव गाइड व पोस्ट साझा करती हैं, यूट्यूब पर मेकअप ट्यूटोरियल डालती हैं और इंस्टाग्राम पर इंदौर की दुल्हनों से जुड़ती हैं।',
    },
    channelsNote: {
      en: 'Verified public links. Instagram posts cannot be fetched automatically; visit @jeevikamakeovers directly for latest reels.',
      hi: 'सत्यापित सार्वजनिक लिंक। नवीनतम रील्स देखने के लिए कृपया सीधे @jeevikamakeovers इंस्टाग्राम प्रोफ़ाइल देखें।',
    },
  },
  journal: {
    kicker: { en: 'From Blogspot Archive', hi: 'ब्लॉगस्पॉट संग्रह से' },
    title: { en: 'Beauty Notes & Guides', hi: 'ब्यूटी नोट्स एवं गाइड' },
    lead: {
      en: 'Editorial summaries compiled from the topics published on jeevikamakeovers.blogspot.com, covering bridal prep, festive celebrations and artist training.',
      hi: 'jeevikamakeovers.blogspot.com पर प्रकाशित विषयों — ब्राइडल तैयारी, त्योहारों के लुक और ब्यूटी कोर्स — का संकलित सारांश।',
    },
    filters: {
      all: { en: 'All Notes', hi: 'सभी लेख' },
      bridal: { en: 'Bridal Guide', hi: 'ब्राइडल गाइड' },
      festive: { en: 'Festive', hi: 'फेस्टिव' },
      academy: { en: 'Academy', hi: 'अकादमी' },
    },
    read: { en: 'Read note', hi: 'लेख पढ़ें' },
    openBlogspot: { en: 'Visit live Blogspot archive', hi: 'लाइव ब्लॉगस्पॉट खोलें' },
  },
  academy: {
    kicker: { en: 'Training & Courses', hi: 'प्रशिक्षण एवं कोर्स' },
    title: { en: 'Makeup & Hair Academy', hi: 'मेकअप एवं हेयर अकादमी' },
    lead: {
      en: 'Hands-on training tracks for aspiring beauty professionals in Indore covering skin science, bridal base longevity, hairstyling and salon hygiene.',
      hi: 'इंदौर के भावी ब्यूटी प्रोफेशनल्स के लिए प्रैक्टिकल प्रशिक्षण — स्किन प्रेप, ब्राइडल मेकअप, हेयर स्टाइलिंग और सैलून केयर।',
    },
    enroll: { en: 'Request Syllabus', hi: 'सिलेबस मांगें' },
  },
  reviews: {
    kicker: { en: 'Client Feedback', hi: 'ग्राहक अनुभव' },
    title: { en: 'Trusted by Indore Clients', hi: 'इंदौर के ग्राहकों का विश्वास' },
    lead: {
      en: 'Summary of recurring praise across Justdial and Magicpin reviews. Individual quotes are paraphrased by theme rather than attributed to unverified names.',
      hi: 'जस्टडायल एवं मैजिकपिन पर प्राप्त 4.9/5 समीक्षाओं के प्रमुख अनुभव और प्रतिक्रियाएं।',
    },
  },
  booking: {
    kicker: { en: 'Appointments & Studio Visit', hi: 'अपॉइंटमेंट एवं स्टूडियो विज़िट' },
    title: { en: 'Reserve Your Date', hi: 'अपनी तारीख बुक करें' },
    lead: {
      en: 'Share your wedding date, occasion or course inquiry. Submitting prepares a direct WhatsApp message for the studio and saves your inquiry summary locally.',
      hi: 'अपनी शादी की तारीख, पार्टी या कोर्स से जुड़ी जानकारी भेजें। सबमिट करने पर व्हाट्सऐप संदेश तैयार हो जाएगा और अनुरोध यहाँ सेव रहेगा।',
    },
    addressLabel: { en: 'Studio Address', hi: 'स्टूडियो पता' },
    phoneLabel: { en: 'Phone / WhatsApp', hi: 'फ़ोन / व्हाट्सऐप' },
    hoursLabel: { en: 'Opening Hours', hi: 'खुलने का समय' },
    form: {
      name: { en: 'Full Name', hi: 'पूरा नाम' },
      phone: { en: 'Mobile Number (10 digits)', hi: 'मोबाइल नंबर (10 अंक)' },
      service: { en: 'Service / Course', hi: 'सेवा / कोर्स चुनें' },
      date: { en: 'Preferred Date', hi: 'पसंदीदा तारीख' },
      notes: { en: 'Event Venue or Questions', hi: 'समारोह स्थान या प्रश्न' },
      submit: { en: 'Prepare Booking Inquiry', hi: 'बुकिंग अनुरोध तैयार करें' },
      callDirect: { en: 'Call +91 79874 26402', hi: 'कॉल करें +91 79874 26402' },
      whatsappBtn: { en: 'Send on WhatsApp', hi: 'व्हाट्सऐप पर भेजें' },
      savedTitle: { en: 'Recent inquiries on this device', hi: 'इस डिवाइस पर सेव किए गए अनुरोध' },
    },
  },
};

export const LOOKS: LookItem[] = [
  {
    id: 'look-crimson-bride',
    category: 'bridal',
    layout: 'tall',
    image: STUDIO_INFO.images.heroBridal,
    alt: {
      en: 'Indian bride in crimson maroon velvet lehenga with antique kundan jewelry and luminous natural bridal makeup',
      hi: 'गहरे मैरून वेलवेट लहंगे, कुंदन ज्वेलरी और नेचुरल ब्राइडल मेकअप में भारतीय दुल्हन',
    },
    plateIndex: '01',
    title: { en: 'Crimson Heritage Bride', hi: 'क्रिमसन हेरिटेज ब्राइड' },
    occasion: { en: 'Wedding Pheras · Bridal', hi: 'शादी के फेरे · ब्राइडल' },
    finish: { en: 'Dewy HD Long-Wear Base', hi: 'ड्यूई एचडी लॉन्ग-वेयर बेस' },
    duration: { en: '3 hrs studio session', hi: '3 घंटे का सेशन' },
    summary: {
      en: 'Classic crimson bridal look balanced with warm kohled eyes, skin-true HD complexion and muted garnet lips designed to photograph effortlessly under mandap lighting.',
      hi: 'पारंपरिक मैरून ब्राइडल लुक जिसे सटल कोहल आंखों, प्राकृतिक एचडी बेस और गार्नेट लिप शेड के साथ मंडप की रोशनी के लिए तैयार किया गया है।',
    },
    serviceId: 'bridal-hd',
  },
  {
    id: 'look-reception-glam',
    category: 'party',
    layout: 'wide',
    image: STUDIO_INFO.images.receptionGlam,
    alt: {
      en: 'South Asian woman in champagne gold saree with sculpted waves and bronze smoky reception makeup',
      hi: 'शैंपेन गोल्ड साड़ी, सॉफ्ट वेव्स और ब्रॉन्ज़ स्मोकी रिसेप्शन मेकअप में युवती',
    },
    plateIndex: '02',
    title: { en: 'Champagne Reception Glam', hi: 'शैंपेन रिसेप्शन ग्लैम' },
    occasion: { en: 'Reception & Sangeet · Party', hi: 'रिसेप्शन एवं संगीत · पार्टी' },
    finish: { en: 'Satin Sculpted Glow', hi: 'सैटिन स्कल्प्टेड ग्लो' },
    duration: { en: '2 hrs session', hi: '2 घंटे का सेशन' },
    summary: {
      en: 'Soft bronze smoky eyes paired with luminous cheeks, warm berry lips and glossy Hollywood waves for candlelit evening celebrations.',
      hi: 'सॉफ्ट ब्रॉन्ज़ स्मोकी आईज़, सैटिन हाईलाइट, वॉर्म बेरी लिप्स और हॉलीवुड वेव्स — शाम के रिसेप्शन व संगीत समारोहों के लिए।',
    },
    serviceId: 'party-glam',
  },
  {
    id: 'look-haldi-festive',
    category: 'festive',
    layout: 'standard',
    image: STUDIO_INFO.images.haldiFestive,
    alt: {
      en: 'Smiling woman in marigold yellow silk outfit with floral jewelry and minimal sunlit festive makeup',
      hi: 'गेंदे के पीले परिधान, फूलों की ज्वेलरी और सॉफ्ट डे-टाइम मेकअप में युवती',
    },
    plateIndex: '03',
    title: { en: 'Marigold Haldi & Festive', hi: 'मैरीगोल्ड हल्दी व फेस्टिव' },
    occasion: { en: 'Haldi · Ganesh Chaturthi · Daytime', hi: 'हल्दी · गणेश चतुर्थी · दिन का समारोह' },
    finish: { en: 'Sheer Breathable Skin', hi: 'हल्का व प्राकृतिक निखार' },
    duration: { en: '90 min session', hi: '90 मिनट का सेशन' },
    summary: {
      en: 'Fresh, sweat-resistant daytime radiance tailored for outdoor Haldi rituals and festive morning pujas such as Ganesh Chaturthi and Janmashtami.',
      hi: 'हल्दी समारोह, गणेश चतुर्थी और जन्माष्टमी जैसी सुबह की पूजा के लिए पसीने से सुरक्षित, हल्का और तरोताज़ा मेकअप।',
    },
    serviceId: 'festive-makeup',
  },
  {
    id: 'look-jasmine-bun',
    category: 'hair',
    layout: 'standard',
    image: STUDIO_INFO.images.hairStyling,
    alt: {
      en: 'Intricate traditional Indian bridal low bun adorned with fresh white jasmine gajra and antique gold pins',
      hi: 'ताज़े सफेद मोगरे के गजरे और गोल्ड पिन से सजा पारंपरिक ब्राइडल जूड़ा',
    },
    plateIndex: '04',
    title: { en: 'Jasmine Gajra Low Bun', hi: 'मोगरा गजरा ब्राइडल जूड़ा' },
    occasion: { en: 'Bridal Hair Styling', hi: 'ब्राइडल हेयर स्टाइलिंग' },
    finish: { en: 'Structured Glossy Hold', hi: 'टिकाऊ व चमकदार सेटिंग' },
    duration: { en: '75 min styling', hi: '75 मिनट की स्टाइलिंग' },
    summary: {
      en: 'Cleanly parted low chignon anchored securely for heavy dupattas, completed with fresh white mogra gajra and delicate gold floral pins.',
      hi: 'भारी दुपट्टे को आराम से संभालने वाला मजबूत ब्राइडल जूड़ा, जिसे ताज़े मोगरे के गजरे और फ्लोरल पिन से सजाया गया है।',
    },
    serviceId: 'hair-bridal-bun',
  },
  {
    id: 'look-airbrush-note',
    category: 'bridal',
    layout: 'standard',
    typoVariant: 'garnet',
    plateIndex: '05',
    title: { en: 'Airbrush Bridal Consultation', hi: 'एयरब्रश ब्राइडल परामर्श' },
    occasion: { en: 'Custom Bridal · Studio or Venue', hi: 'कस्टम ब्राइडल · स्टूडियो या वेन्यू' },
    finish: { en: 'Feather-Light Airbrush', hi: 'अल्ट्रा-लाइट एयरब्रश' },
    duration: { en: '3.5 hrs full bridal prep', hi: '3.5 घंटे की पूर्ण तैयारी' },
    plateQuote: {
      en: 'Long-wear skin that still looks like your own skin after midnight pheras.',
      hi: 'ऐसी टिकाऊ फ़िनिश जो देर रात के फेरों तक आपकी अपनी त्वचा जैसी प्राकृतिक लगे।',
    },
    summary: {
      en: 'Bespoke airbrush application for humid Madhya Pradesh wedding seasons, including tailored skin prep, jewellery setting and dupatta draping.',
      hi: 'मध्य प्रदेश के मौसम के अनुकूल हल्का व वाटर-रेज़िस्टेंट एयरब्रश मेकअप, जिसमें स्किन प्रेप, ज्वेलरी और दुपट्टा सेटिंग शामिल है।',
    },
    serviceId: 'bridal-airbrush',
  },
  {
    id: 'look-color-styling',
    category: 'hair',
    layout: 'standard',
    typoVariant: 'sand',
    plateIndex: '06',
    title: { en: 'Hair Color, Cuts & Spa', hi: 'हेयर कलर, कट व स्पा' },
    occasion: { en: 'Salon Hair Care · Pre-Bridal', hi: 'सैलून हेयर केयर · प्री-ब्राइडल' },
    finish: { en: 'Conditioned Dimensional Shine', hi: 'मुलायम व स्वस्थ चमक' },
    duration: { en: 'Varies by service', hi: 'सेवा के अनुसार समय' },
    plateQuote: {
      en: 'Healthy, hydrated hair before wedding styling makes every wave and bun hold cleanly.',
      hi: 'शादी से पहले स्वस्थ और पोषित बाल हर हेयरस्टाइल को अधिक सुंदर और टिकाऊ बनाते हैं।',
    },
    summary: {
      en: 'Pre-bridal haircuts, subtle global color or highlights, deep nourishing hair spa and smoothing treatments at the Manglaya Sadak studio.',
      hi: 'मांगलिया सड़क स्टूडियो में प्री-ब्राइडल हेयरकट, ग्लोबल कलर, हाइलाइट्स, डीप हेयर स्पा और स्मूथनिंग ट्रीटमेंट।',
    },
    serviceId: 'hair-color-spa',
  },
];

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'makeup',
    title: { en: 'Makeup & Bridal Studio', hi: 'मेकअप एवं ब्राइडल स्टूडियो' },
    subtitle: {
      en: 'Tailored to skin undertone, outfit palette and event lighting.',
      hi: 'आपकी त्वचा के टोन, परिधान और लाइटिंग के अनुरूप।',
    },
    items: [
      {
        id: 'bridal-hd',
        name: { en: 'Signature HD Bridal Makeup', hi: 'सिग्नेचर एचडी ब्राइडल मेकअप' },
        description: {
          en: 'Skin prep, HD long-wear base, custom eye look, hair styling, dupatta & jewelry draping.',
          hi: 'स्किन प्रेप, एचडी लॉन्ग-वेयर बेस, आई मेकअप, हेयर स्टाइलिंग, दुपट्टा व ज्वेलरी सेटिंग।',
        },
        price: { en: 'On consultation', hi: 'परामर्श पर' },
      },
      {
        id: 'bridal-airbrush',
        name: { en: 'Airbrush Bridal Makeup', hi: 'एयरब्रश ब्राइडल मेकअप' },
        description: {
          en: 'Lightweight sweat-resistant airbrush finish ideal for full-day wedding ceremonies.',
          hi: 'पूरे दिन के समारोहों के लिए हल्का और पसीने से सुरक्षित एयरब्रश मेकअप।',
        },
        price: { en: 'On consultation', hi: 'परामर्श पर' },
      },
      {
        id: 'party-glam',
        name: { en: 'Party, Engagement & Reception Makeup', hi: 'पार्टी, सगाई एवं रिसेप्शन मेकअप' },
        description: {
          en: 'Soft glam or bold evening looks for guests, sisters of the bride and model shoots.',
          hi: 'सगाई, रिसेप्शन, परिवारजनों और मॉडल शूट के लिए सॉफ्ट ग्लैम या बोल्ड इवनिंग लुक।',
        },
        price: { en: 'On consultation', hi: 'परामर्श पर' },
      },
      {
        id: 'festive-makeup',
        name: { en: 'Festive & Traditional Look', hi: 'फेस्टिव एवं पारंपरिक लुक' },
        description: {
          en: 'Clean radiant styling for Haldi, Ganesh Chaturthi, Janmashtami and family pujas.',
          hi: 'हल्दी, गणेश चतुर्थी, जन्माष्टमी और पारिवारिक पूजा के लिए निखरा हुआ पारंपरिक लुक।',
        },
        price: { en: 'On consultation', hi: 'परामर्श पर' },
      },
    ],
  },
  {
    id: 'salon-hair',
    title: { en: 'Hair & Salon Care', hi: 'हेयर एवं सैलून केयर' },
    subtitle: {
      en: 'Everyday grooming and pre-bridal prep with verified starting rates.',
      hi: 'दैनिक ग्रूमिंग एवं प्री-ब्राइडल तैयारी — सत्यापित शुरुआती दरें।',
    },
    items: [
      {
        id: 'hair-bridal-bun',
        name: { en: 'Bridal Bun, Waves & Hair Styling', hi: 'ब्राइडल जूड़ा, वेव्स एवं हेयर स्टाइलिंग' },
        description: {
          en: 'Floral gajra buns, sleek low chignons, open soft curls and saree draping.',
          hi: 'मोगरा गजरा जूड़ा, स्लीक बन, सॉफ्ट कर्ल्स और साड़ी ड्रेपिंग।',
        },
        price: { en: 'Custom quote', hi: 'कोटेशन पर' },
      },
      {
        id: 'hair-color-spa',
        name: { en: 'Haircuts, Color, Highlights & Spa', hi: 'हेयरकट, कलर, हाइलाइट्स एवं स्पा' },
        description: {
          en: 'Precision cuts, dimensional highlights, rebonding and deep conditioning rituals.',
          hi: 'सटीक हेयरकट, हाइलाइट्स, रिबॉन्डिंग और डीप कंडीशनिंग हेयर स्पा।',
        },
        price: { en: 'Custom quote', hi: 'कोटेशन पर' },
      },
      {
        id: 'skin-facial',
        name: { en: 'Facials & Pre-Bridal Cleanup', hi: 'फेशियल एवं प्री-ब्राइडल क्लीनअप' },
        description: {
          en: 'Hydrating and brightening facial sessions tailored for smooth makeup application.',
          hi: 'मेकअप के लिए त्वचा को मुलायम और चमकदार बनाने वाले फेशियल सेशन।',
        },
        price: { en: '₹2,500 onwards', hi: '₹2,500 से शुरू' },
      },
      {
        id: 'skin-wax-thread',
        name: { en: 'Waxing, Threading, Mani-Pedi', hi: 'वैक्सिंग, थ्रेडिंग, मैनी-पेडी' },
        description: {
          en: 'Eyebrow threading, hygienic body waxing and relaxing manicure & pedicure care.',
          hi: 'आइब्रो थ्रेडिंग, हाइजीनिक बॉडी वैक्सिंग और मैनीक्योर व पेडीक्योर सेवाएं।',
        },
        price: { en: '₹50+ / ₹700+ wax', hi: '₹50+ / ₹700+ वैक्स' },
      },
    ],
  },
];

export const CHANNEL_LINKS: ChannelLink[] = [
  {
    id: 'blogspot',
    label: { en: 'Blogspot Portfolio & Notes', hi: 'ब्लॉगस्पॉट पोर्टफोलियो व लेख' },
    handle: 'jeevikamakeovers.blogspot.com',
    detail: {
      en: 'Artist profile, festive greetings, party guides and studio updates',
      hi: 'आर्टिस्ट परिचय, त्योहारों के पोस्ट, पार्टी मेकअप गाइड व अपडेट्स',
    },
    href: STUDIO_INFO.blogspotUrl,
  },
  {
    id: 'instagram',
    label: { en: 'Instagram', hi: 'इंस्टाग्राम' },
    handle: '@jeevikamakeovers',
    detail: {
      en: 'Follow Indore bridal transformations and reels directly on Instagram',
      hi: 'नवीनतम ब्राइडल ट्रांसफॉर्मेशन और रील्स देखने के लिए इंस्टाग्राम खोलें',
    },
    href: STUDIO_INFO.instagramUrl,
  },
  {
    id: 'youtube',
    label: { en: 'YouTube Channel', hi: 'यूट्यूब चैनल' },
    handle: '@jeevikamakeovers',
    detail: {
      en: 'Makeup tutorials, bridal looks and short beauty videos',
      hi: 'मेकअप ट्यूटोरियल, ब्राइडल लुक और शॉर्ट ब्यूटी वीडियो',
    },
    href: STUDIO_INFO.youtubeUrl,
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'post-artist-story',
    category: 'bridal',
    dateLabel: { en: 'Studio Profile', hi: 'स्टूडियो परिचय' },
    readTime: { en: '3 min read', hi: '3 मिनट' },
    title: {
      en: 'Seven Years of Bridal & Model Makeovers in Indore',
      hi: 'इंदौर में ब्राइडल एवं मॉडल मेकओवर के सात वर्ष',
    },
    excerpt: {
      en: 'An introduction to Jeevika Sharma’s philosophy behind Jeevika Makeover Beauty & Makeup and why calm preparation matters as much as pigments.',
      hi: 'जीविका शर्मा के कार्य दर्शन और इस बात पर एक नज़र कि सही स्किन प्रेप और शांत माहौल मेकअप को कैसे निखारते हैं।',
    },
    sections: [
      {
        body: {
          en: 'Over more than seven years serving brides, families and models in Indore, Jeevika Sharma built Jeevika Makeovers around a straightforward promise: makeup should highlight who you are rather than mask your features.',
          hi: 'इंदौर में सात वर्षों से अधिक समय से दुल्हनों, परिवारों और मॉडल्स के साथ काम करते हुए जीविका शर्मा ने एक सरल सिद्धांत अपनाया है: मेकअप आपकी प्राकृतिक सुंदरता को निखारे, न कि उसे छिपा दे।',
        },
      },
      {
        heading: { en: 'From Skin Prep to Final Drape', hi: 'स्किन प्रेप से अंतिम ड्रेप तक' },
        body: {
          en: 'Every bridal booking at our AB Road, Manglaya Sadak studio begins with hydration, undertone matching and conversation around jewelry weight and dupatta style so the entire look holds comfortably through long wedding rituals.',
          hi: 'मांगलिया सड़क, एबी रोड स्टूडियो में हर ब्राइडल बुकिंग हाइड्रेशन, सही अंडरटोन मैच और ज्वेलरी व दुपट्टे के तालमेल से शुरू होती है ताकि लुक पूरे समारोह के दौरान सहज व टिकाऊ रहे।',
        },
      },
    ],
    sourceUrl: STUDIO_INFO.blogspotUrl,
  },
  {
    id: 'post-party-makeup',
    category: 'bridal',
    dateLabel: { en: 'Bridal & Party Guide', hi: 'ब्राइडल व पार्टी गाइड' },
    readTime: { en: '4 min read', hi: '4 मिनट' },
    title: {
      en: 'Balancing Party Makeup for Day vs. Evening Lighting',
      hi: 'दिन और रात की रोशनी के लिए सही पार्टी मेकअप कैसे चुनें',
    },
    excerpt: {
      en: 'Practical guidance inspired by the Blogspot party makeup notes on choosing base coverage, shimmer placement and lip tone for Indian celebrations.',
      hi: 'भारतीय समारोहों में दिन व शाम के हिसाब से बेस, शिमर और लिप शेड चुनने की सरल जानकारी।',
    },
    sections: [
      {
        body: {
          en: 'Natural daylight shows texture immediately, so daytime engagements and Haldi events shine with sheer, well-hydrated skin, peach or rose blush, and softly defined lashes.',
          hi: 'दिन की रोशनी में त्वचा का टेक्सचर तुरंत दिखता है, इसलिए हल्दी या दिन के कार्यक्रमों के लिए हल्का बेस, पीच/रोज़ ब्लश और सॉफ्ट आईज़ सबसे सुंदर लगते हैं।',
        },
      },
      {
        heading: { en: 'For Evening Receptions', hi: 'शाम के रिसेप्शन के लिए' },
        body: {
          en: 'Warm hotel lighting and flash photography benefit from gentle sculpting along the cheekbone, satin bronze eyeshadow and deeper berry or classic rosewood lip colors.',
          hi: 'शाम की लाइटिंग और फ़ोटोग्राफ़ी में हल्की कॉन्टूरिंग, ब्रॉन्ज़ सैटिन आईशैडो और बेरी या रोज़वुड लिप शेड चेहरे को उभारते हैं।',
        },
      },
    ],
    sourceUrl: STUDIO_INFO.blogspotUrl,
  },
  {
    id: 'post-festive-looks',
    category: 'festive',
    dateLabel: { en: 'Festive Archive', hi: 'फेस्टिव संग्रह' },
    readTime: { en: '2 min read', hi: '2 मिनट' },
    title: {
      en: 'Festive Grace: Ganesh Chaturthi & Janmashtami Styling',
      hi: 'गणेश चतुर्थी एवं जन्माष्टमी पर पारंपरिक फेस्टिव लुक',
    },
    excerpt: {
      en: 'Seasonal notes reflected across Jeevika Makeovers’ Blogspot festival posts — fresh bindis, breathable glow and jasmine hair accents.',
      hi: 'ब्लॉगस्पॉट के त्योहारों वाले पोस्ट से प्रेरित — बिंदी, हल्का निखार और मोगरे की हेयर स्टाइलिंग।',
    },
    sections: [
      {
        body: {
          en: 'Indian festivals like Ganesh Chaturthi and Shree Krishna Janmashtami bring warm traditions, family photography and hours near incense and lamps. Minimal, luminous makeup keeps your face looking fresh all day.',
          hi: 'गणेश चतुर्थी और श्री कृष्ण जन्माष्टमी जैसे त्योहारों पर पारंपरिक रंगों और लंबे समय की पूजा के बीच हल्का और टिकाऊ मेकअप पूरे दिन चेहरे पर ताज़गी बनाए रखता है।',
        },
      },
      {
        heading: { en: 'Hair & Traditional Finishes', hi: 'हेयरस्टाइल और पारंपरिक टच' },
        body: {
          en: 'Pair silk sarees with a neat mid-parted low bun and fresh white jasmine gajra, finishing with waterproof kajal and a classic bindi matching your border.',
          hi: 'सिल्क साड़ी के साथ बीच की मांग वाला जूड़ा, ताज़ा मोगरे का गजरा, वाटरप्रूफ काजल और परिधान से मेल खाती बिंदी सुंदर लगती है।',
        },
      },
    ],
    sourceUrl: STUDIO_INFO.blogspotAltUrl,
  },
  {
    id: 'post-academy-notes',
    category: 'academy',
    dateLabel: { en: 'Academy Notes', hi: 'अकादमी नोट्स' },
    readTime: { en: '3 min read', hi: '3 मिनट' },
    title: {
      en: 'What Aspiring Artists Learn in Our Studio Courses',
      hi: 'हमारे ब्यूटी व मेकअप कोर्स में विद्यार्थी क्या सीखते हैं',
    },
    excerpt: {
      en: 'An overview of foundational makeup artistry, hair styling, coloring, waxing hygiene and client consultation taught in Indore.',
      hi: 'इंदौर में सिखाए जाने वाले बेसिक से एडवांस मेकअप, हेयर स्टाइलिंग, कलरिंग और सैलून हाइजीन की झलक।',
    },
    sections: [
      {
        body: {
          en: 'Confidence behind the vanity chair comes from mastering skin prep, hygiene, brush control and Indian skin undertone correction before experimenting with heavy editorial trends.',
          hi: 'सफल मेकअप आर्टिस्ट बनने के लिए स्किन प्रेप, हाइजीन, ब्रश कंट्रोल और भारतीय स्किन अंडरटोन की समझ सबसे पहले आवश्यक है।',
        },
      },
      {
        heading: { en: 'Practical Salon Curriculum', hi: 'प्रैक्टिकल सैलून पाठ्यक्रम' },
        body: {
          en: 'Students gain hands-on exposure to party and bridal looks, haircuts, hair coloring and highlights, facials, and courteous client communication.',
          hi: 'विद्यार्थी पार्टी व ब्राइडल मेकअप, हेयरकट, कलरिंग व हाइलाइट्स, फेशियल और ग्राहक संवाद का सीधा व्यावहारिक अनुभव प्राप्त करते हैं।',
        },
      },
    ],
    sourceUrl: STUDIO_INFO.blogspotUrl,
  },
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'course-bridal',
    index: '01',
    duration: { en: 'Intensive Track', hi: 'इंटेंसिव ट्रैक' },
    title: { en: 'Professional Bridal Makeup', hi: 'प्रोफेशनल ब्राइडल मेकअप' },
    description: {
      en: 'Skin analysis, HD and airbrush base techniques, traditional & modern eye work, draping and live practice.',
      hi: 'स्किन एनालिसिस, एचडी व एयरब्रश बेस, पारंपरिक व आधुनिक आई मेकअप और ड्रेपिंग अभ्यास।',
    },
    serviceId: 'course-inquiry',
  },
  {
    id: 'course-hair',
    index: '02',
    duration: { en: 'Foundation Track', hi: 'फाउंडेशन ट्रैक' },
    title: { en: 'Hair Styling, Cuts & Color', hi: 'हेयर स्टाइलिंग, कट व कलर' },
    description: {
      en: 'Sectioning, haircuts, global color and highlights, bridal buns, floral gajra placement and finishing.',
      hi: 'सेक्शनिंग, हेयरकट, ग्लोबल कलर व हाइलाइट्स, ब्राइडल जूड़ा और गजरा सेटिंग।',
    },
    serviceId: 'course-inquiry',
  },
  {
    id: 'course-grooming',
    index: '03',
    duration: { en: 'Short Workshop', hi: 'शॉर्ट वर्कशॉप' },
    title: { en: 'Self-Grooming & Party Looks', hi: 'सेल्फ ग्रूमिंग व पार्टी लुक' },
    description: {
      en: 'Everyday office-to-festive base routines, clean brow framing, smudge-proof kajal and product selection.',
      hi: 'रोज़मर्रा व त्योहारों के लिए बेस, आइब्रो शेपिंग, काजल तकनीक और सही उत्पाद चयन।',
    },
    serviceId: 'course-inquiry',
  },
];

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'theme-staff',
    title: { en: 'Polite, Experienced Team', hi: 'विनम्र और अनुभवी स्टाफ' },
    body: {
      en: 'Visitors consistently note warm hospitality, patient listening during consultations and skilled handling across hair and makeup appointments.',
      hi: 'ग्राहकों ने स्टाफ के विनम्र व्यवहार, ध्यानपूर्वक परामर्श और हेयर व मेकअप में दक्षता की सराहना की है।',
    },
    source: { en: 'Justdial & Magicpin review theme', hi: 'जस्टडायल व मैजिकपिन समीक्षा सार' },
  },
  {
    id: 'theme-ambience',
    title: { en: 'Clean & Relaxing Space', hi: 'स्वच्छ और शांत माहौल' },
    body: {
      en: 'Local reviews highlight a tidy, welcoming studio atmosphere on AB Road that feels comfortable for long bridal and facial sessions.',
      hi: 'एबी रोड स्थित स्टूडियो को साफ-सुथरा, आरामदायक और ब्राइडल व फेशियल सेशन के लिए अनुकूल बताया गया है।',
    },
    source: { en: 'Justdial review theme', hi: 'जस्टडायल समीक्षा सार' },
  },
  {
    id: 'theme-quality',
    title: { en: 'Quality Products & Finish', hi: 'उत्कृष्ट उत्पाद एवं फ़िनिश' },
    body: {
      en: 'Clients appreciate authentic cosmetics, hygienic tools and salon treatments that deliver lasting freshness.',
      hi: 'ग्राहक गुणवत्तापूर्ण कॉस्मेटिक्स, साफ-सफाई और टिकाऊ फ़िनिश की प्रशंसा करते हैं।',
    },
    source: { en: 'Justdial & Magicpin review theme', hi: 'जस्टडायल व मैजिकपिन समीक्षा सार' },
  },
  {
    id: 'theme-value',
    title: { en: 'Punctual & Fairly Priced', hi: 'समय की पाबंदी एवं उचित शुल्क' },
    body: {
      en: 'Prompt appointment scheduling and transparent, reasonable local pricing make Jeevika Makeovers a repeat choice in Manglaya Sadak.',
      hi: 'सही समय पर सेवा और उचित दरों के कारण स्थानीय ग्राहक बार-बार स्टूडियो का चुनाव करते हैं।',
    },
    source: { en: 'Local directory feedback', hi: 'स्थानीय डायरेक्टरी प्रतिक्रिया' },
  },
];

export const ALL_BOOKING_OPTIONS: { id: string; label: LocalizedText }[] = [
  { id: 'bridal-hd', label: { en: 'Signature HD Bridal Makeup', hi: 'सिग्नेचर एचडी ब्राइडल मेकअप' } },
  { id: 'bridal-airbrush', label: { en: 'Airbrush Bridal Makeup', hi: 'एयरब्रश ब्राइडल मेकअप' } },
  { id: 'party-glam', label: { en: 'Party / Reception / Engagement Makeup', hi: 'पार्टी / रिसेप्शन / सगाई मेकअप' } },
  { id: 'festive-makeup', label: { en: 'Haldi / Festive Traditional Look', hi: 'हल्दी / फेस्टिव पारंपरिक लुक' } },
  { id: 'hair-bridal-bun', label: { en: 'Bridal Hair Styling & Gajra', hi: 'ब्राइडल हेयर स्टाइलिंग व गजरा' } },
  { id: 'hair-color-spa', label: { en: 'Haircut, Color, Highlights & Spa', hi: 'हेयरकट, कलर, हाइलाइट्स व स्पा' } },
  { id: 'skin-facial', label: { en: 'Facial & Pre-Bridal Cleanup (₹2,500+)', hi: 'फेशियल व प्री-ब्राइडल क्लीनअप (₹2,500+)' } },
  { id: 'skin-wax-thread', label: { en: 'Waxing, Threading & Mani-Pedi', hi: 'वैक्सिंग, थ्रेडिंग व मैनी-पेडी' } },
  { id: 'course-inquiry', label: { en: 'Makeup & Hair Academy Course Inquiry', hi: 'मेकअप व हेयर अकादमी कोर्स पूछताछ' } },
];
