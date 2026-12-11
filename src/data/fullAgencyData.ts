import {
  BlogArticle,
  GalleryMedia,
  Language,
  PricingPackage,
  ProjectCaseStudy,
  RouteState,
  ServiceItem,
  Testimonial,
} from '../types';

export const AGENCY_INFO = {
  brand: 'SHIVAY',
  fullName: 'Shivay Growth Studio',
  studioBrand: 'Shivay Growth Studio · Daily Solutions Agency',
  contactPerson: 'Anuj Vishnoi',
  careOf: 'C/o Anuj Vishnoi · Yash Cloth House',
  slogan: 'Ideas to Impact · Zero Manual Effort. 100% Automated Growth.',
  tagline: 'Grow Smarter. Grow Faster.',
  regionalOrigin: 'Kashipur, Uttarakhand 244713, India',
  email: 'Shivay1021@gmail.com',
  phone: '+91 92596 38078',
  phoneHref: 'tel:+919259638078',
  whatsappNumber: '919259638078',
  whatsappBusinessDisplay: '+91 92596 38078',
  whatsappSecondaryNumber: '917302451931',
  whatsappSecondaryDisplay: '+91 73024 51931',
  secondaryPhoneHref: 'tel:+917302451931',
  addressLine1: 'C/o Anuj Vishnoi, Yash Cloth House, Front of Vaishali Colony',
  addressLine2: 'Kashipur, Uttarakhand – 244713, India',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Front+of+Vaishali+Colony+Kashipur+Uttarakhand+244713',
  instagramUrl: 'https://www.instagram.com/shivaygrowthstudio',
  instagramHandle: '@shivaygrowthstudio',
  youtubeUrl: 'https://www.youtube.com/@shivaygrowthstudio',
  youtubeHandle: '@shivaygrowthstudio',
};

export const AGENCY_MEDIA = {
  officialLogoPng: '/assets/aistudio/1796536098716_6eef48aa.png',
  growthLogo:
    '/assets/aistudio/Screenshot_2026-12-06-11-17-53-714_com.google.android.googlequicksearchbox-edit_d753d6ad.jpg',
  heroStudio: '/assets/aistudio/hero_agency_studio_1796369322188_b56ce199.jpg',
  portfolioEcommerce: '/assets/aistudio/portfolio_ecommerce_web_1796369321575_ec86ce9f.jpg',
  portfolioBrand: '/assets/aistudio/portfolio_brand_content_1796369323641_619e0943.jpg',
  portfolioVideo: '/assets/aistudio/portfolio_video_reels_1796369323470_55486540.jpg',
  teamStrategy: '/assets/aistudio/gallery_team_strategy_1796369324954_0486f2b7.jpg',
  blueprintPage1: '/assets/aistudio/IMG_20261204_083454_73178877.jpg',
  blueprintPage2: '/assets/aistudio/IMG_20261204_083520_a75b3385.jpg',
  blueprintPage3: '/assets/aistudio/IMG_20261204_083535_1ebc01fc.jpg',
  blueprintPage4: '/assets/aistudio/IMG_20261204_083547_4ca8a1d2.jpg',
  generatedStudio: '/src/assets/images/hero_shivay_studio_1796734465934.jpg',
  generatedStorefront: '/src/assets/images/work_local_seo_growth_1796734468353.jpg',
  devidassBakeryBanner: '/src/assets/images/devidass_bakery_vertical_1796742204221.jpg',
  clinicAiBanner: '/src/assets/images/shivay_clinic_vertical_1796742204540.jpg',
  gymAiBannerVertical: '/src/assets/images/shivay_gym_vertical_1796740829822.jpg',
  yashClothBannerVertical: '/src/assets/images/yash_cloth_vertical_1796788969190.jpg',
  serviceGoogleAdsVertical: '/src/assets/images/service_google_ads_vertical_1796838198919.jpg',
  testimonialYash: '/src/assets/images/testimonial_client_yash_1796838198838.jpg',
  testimonialSharma: '/src/assets/images/testimonial_client_sharma_1796838200333.jpg',
};

export interface ServiceDemoCategoryOption {
  id: string;
  labelEn: string;
  labelHi: string;
}

export const SERVICE_DEMO_CATEGORIES: ServiceDemoCategoryOption[] = [
  {
    id: 'Daily Social Media Management',
    labelEn: 'Daily Social Media Management',
    labelHi: 'दैनिक सोशल मीडिया मैनेजमेंट',
  },
  {
    id: 'Performance Marketing (Google & Meta Ads)',
    labelEn: 'Performance Marketing (Google & Meta Ads)',
    labelHi: 'परफॉर्मेंस मार्केटिंग (Google व Meta एड्स)',
  },
  {
    id: 'Local SEO & Google Business',
    labelEn: 'Local SEO & Google Business',
    labelHi: 'लोकल SEO व Google बिज़नेस',
  },
  {
    id: 'Daily Content Creation',
    labelEn: 'Daily Content Creation',
    labelHi: 'दैनिक कंटेंट क्रिएशन',
  },
  {
    id: 'Web & E-Commerce',
    labelEn: 'Web & E-Commerce',
    labelHi: 'वेबसाइट व ई-कॉमर्स',
  },
  {
    id: 'Automation & AI ChatBots',
    labelEn: 'Automation & AI ChatBots',
    labelHi: 'ऑटोमेशन व AI चैटबॉट',
  },
];

export function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'services':
      return route.serviceId ? `#/services/${encodeURIComponent(route.serviceId)}` : '#/services';
    case 'portfolio':
      return '#/portfolio';
    case 'project':
      return `#/portfolio/${encodeURIComponent(route.projectId)}`;
    case 'gallery':
      return '#/gallery';
    case 'about':
      return '#/about';
    case 'blog':
      return '#/blog';
    case 'post':
      return `#/blog/${encodeURIComponent(route.articleId)}`;
    case 'contact':
      return route.serviceId ? `#/contact?service=${encodeURIComponent(route.serviceId)}` : '#/contact';
    case 'legal':
      return `#/legal/${encodeURIComponent(route.docId)}`;
    case 'bakery':
      return '#/bakery';
    case 'medical':
      return '#/medical';
    case 'gym':
      return '#/gym';
    case 'widget-demo':
      return '#/widget-demo';
    case 'bakeflow':
      return '#/bakeflow';
    case 'live-agent':
      return '#/live-agent';
    case 'yash-cloth':
      return '#/yash-cloth';
    case 'restaurant':
      return '#/restaurant';
    case 'clothing-saas':
      return '#/clothing-saas';
    case 'crm':
      return '#/crm';
  }
}

export function parseHashRoute(hash: string): RouteState {
  const clean = (hash || '').replace(/^#/, '');
  if (!clean || clean === '/') return { page: 'home' };
  const [pathPart, queryPart] = clean.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const head = parts[0];

  if (head === 'services') {
    return { page: 'services', serviceId: parts[1] ? decodeURIComponent(parts[1]) : undefined };
  }
  if (head === 'portfolio') {
    if (parts[1]) return { page: 'project', projectId: decodeURIComponent(parts[1]) };
    return { page: 'portfolio' };
  }
  if (head === 'gallery') return { page: 'gallery' };
  if (head === 'about') return { page: 'about' };
  if (head === 'blog') {
    if (parts[1]) return { page: 'post', articleId: decodeURIComponent(parts[1]) };
    return { page: 'blog' };
  }
  if (head === 'contact') {
    const params = new URLSearchParams(queryPart || '');
    return { page: 'contact', serviceId: params.get('service') || undefined };
  }
  if (head === 'legal') {
    const d = parts[1];
    if (d === 'privacy' || d === 'terms' || d === 'cookies' || d === 'accessibility') {
      return { page: 'legal', docId: d };
    }
    return { page: 'legal', docId: 'privacy' };
  }
  if (head === 'bakery') return { page: 'bakery' };
  if (head === 'medical') return { page: 'medical' };
  if (head === 'gym') return { page: 'gym' };
  if (head === 'widget-demo') return { page: 'widget-demo' };
  if (head === 'bakeflow') return { page: 'bakeflow' };
  if (head === 'live-agent') return { page: 'live-agent' };
  if (head === 'yash-cloth') return { page: 'yash-cloth' };
  if (head === 'restaurant') return { page: 'restaurant' };
  if (head === 'clothing-saas') return { page: 'clothing-saas' };
  if (head === 'crm') return { page: 'crm' };

  return { page: 'home' };
}

export function navigateTo(route: RouteState) {
  window.location.hash = routeToHash(route);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function buildWhatsAppHref(message: string, number = AGENCY_INFO.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getTranslations(lang: Language) {
  if (lang === 'hi') {
    return {
      nav: {
        home: 'होम',
        services: 'सेवाएं',
        portfolio: 'पोर्टफोलियो',
        gallery: 'गैलरी व डेमो',
        about: 'हमारे बारे में',
        contact: 'संपर्क करें',
        blog: 'नॉलेज बेस ब्लॉग',
        getStarted: 'प्रस्ताव प्राप्त करें',
      },
      preferences: {
        languageLabel: 'भाषा',
        autoLabel: 'ऑटो',
        englishLabel: 'English',
        hindiLabel: 'हिंदी',
        themeLabel: 'थीम',
        darkLabel: 'डार्क',
        lightLabel: 'लाइट',
        saffronLabel: 'केसरिया-हरा',
        classicLabel: 'क्लासिक',
        templateLabel: 'डिज़ाइन',
        templates: { growth: 'ग्रोथ', editorial: 'एडिटोरियल', swiss: 'स्विस' },
        studioLine: 'Shivay Growth Studio · काशीपुर, उत्तराखंड',
      },
      hero: {
        headline: 'शून्य मैनुअल मेहनत। 100% ऑटोमेटेड ग्रोथ।',
        subheadline:
          'कस्टम AI चैटबॉट्स, हाई-स्पीड वेबसाइट्स और लोकल SEO से अपने बिज़नेस को 24/7 बढ़ाएं।',
        freeAuditBtn: 'फ्री ऑडिट पाएं',
        contactUsBtn: 'संपर्क करें',
        whatsappBtn: 'WhatsApp चैट',
        exploreServicesBtn: 'सभी सेवाएं देखें',
        viewPortfolioBtn: 'गैलरी व लाइव डेमो देखें',
        viewGalleryBtn: 'लाइव डेमो व गैलरी देखें →',
        crestTitle: 'आधिकारिक पहचान · Shivay Growth Studio',
        crestSubtitle: 'AI चैटबॉट्स · हाई-स्पीड वेबसाइट · लोकल SEO',
      },
      common: {
        servicesEyebrow: '8 मुख्य ऑटोमेशन व ग्रोथ सेवाएं',
        servicesHeading: 'परिणाम-केंद्रित 8-इन-1 डिजिटल व AI ग्रोथ सेवाएं',
        exploreAllServices: 'सभी 8 सेवाएं विस्तार से देखें',
        viewServiceScope: 'सेवा विवरण देखें',
        inquireNow: 'अभी पूछताछ करें',
        requestProposal: 'प्रस्ताव मांगें',
        requestConsultation: 'व्हाट्सऐप व शीट्स पर भेजें',
        portfolioEyebrow: 'पोर्टफोलियो और लाइव SaaS डेमो',
        portfolioHeading: 'वेब, रील्स, WhatsApp/GBP और AI ChatBot के प्रमाणित परिणाम',
        allWork: 'सभी कार्य',
        openProjectPage: 'पूरी केस स्टडी देखें',
        testimonialsEyebrow: 'क्लाइंट अनुभव',
        testimonialsHeading: 'हमारे क्लाइंट्स का अनुभव और मापने योग्य परिणाम',
        testimonialsSubheading:
          'वेब, SEO, रील्स, WhatsApp और AI ऑटोमेशन सेवाओं से वास्तविक व्यावसायिक वृद्धि प्राप्त करने वाले संस्थापकों की प्रतिक्रिया।',
        insightsEyebrow: 'नॉलेज बेस और लेख',
        insightsHeading: 'एजेंसी गाइड्स और ग्रोथ अंतर्दृष्टि',
        viewAllInsights: 'सभी गाइड्स पढ़ें',
        readFullBrief: 'पूरी गाइड पढ़ें',
        readArticle: 'लेख पढ़ें',
        pricingEyebrow: 'पारदर्शी पैकेज · ₹450 से शुरू',
        pricingHeading: 'अनुमानित पैकेज जो आपके स्कोप के साथ बढ़ें (₹450 – ₹4,500+)',
        pricingDisclaimer:
          'अनुमानित प्रारंभिक मूल्य। जब तक लिखित रूप से शामिल न हो, डोमेन, होस्टिंग, पेड APIs, विज्ञापन बजट या कस्टम तृतीय-पक्ष इंटीग्रेशन अलग से लागू होते हैं।',
        whatsappGreeting:
          'नमस्ते Shivay Growth Studio, मैं अपने बिज़नेस के लिए ऑटोमेटेड डिजिटल ग्रोथ और फ्री ऑडिट के बारे में जानकारी चाहता/चाहती हूँ।',
      },
      footer: {
        contactHeading: 'संपर्क करें',
        pagesHeading: 'सभी पेजेस',
        legalHeading: 'कानूनी पेजेस',
        rights: '© 2026 Shivay Growth Studio. सर्वाधिकार सुरक्षित।',
        tagline: 'Ideas से Impact तक · डिजिटल ग्रोथ और ऑटोमेशन',
      },
      liveAdvisor: {
        triggerLabel: 'लाइव एडवाइजर से बात करें',
        modalTitle: 'लाइव ग्रोथ एडवाइजर से बात करें',
        advisorName: 'अनुज विश्नोई · ग्रोथ एडवाइजर',
        officeHours: 'सोम – शनि · सुबह 10:00 – शाम 6:30 IST',
        tabConnect: 'तुरंत जुड़ें',
        tabCallback: 'कॉलबैक अनुरोध',
        topicLabel: 'आप किस सेवा में रुचि रखते हैं?',
        generalTopic: 'संपूर्ण डिजिटल ग्रोथ और लीड्स',
        noteLabel: 'अपना संक्षिप्त प्रश्न लिखें (वैकल्पिक)',
        notePlaceholder: 'उदा. हमें Instagram रील्स, वेबसाइट या WhatsApp ऑटोमेशन शुरू करना है...',
        callBusinessLabel: 'WhatsApp बिज़नेस लाइन पर कॉल करें',
        callDirectLabel: 'डायरेक्ट नंबर पर कॉल करें',
        waBusinessCta: 'WhatsApp बिज़नेस पर लाइव चैट',
        waDirectCta: 'WhatsApp पर लाइव चैट',
        callbackNameLabel: 'आपका नाम *',
        callbackPhoneLabel: 'फ़ोन या WhatsApp नंबर *',
        callbackSlotLabel: 'पसंदीदा समय',
        callbackSubmit: 'कॉलबैक अनुरोध भेजें',
        callbackSuccessTitle: 'लाइव कॉलबैक अनुरोध तैयार है',
        callbackSuccessBody:
          'नीचे दिए गए बटन से अपना विवरण सीधे हमारे एडवाइजर को WhatsApp पर भेजें या तुरंत कॉल करें।',
        sendOnWaBtn: 'WhatsApp पर विवरण भेजें',
        anotherCallbackBtn: 'नया अनुरोध लिखें',
      },
    };
  }

  if (lang === 'hing') {
    return {
      nav: {
        home: 'Home',
        services: 'Services',
        portfolio: 'Portfolio',
        gallery: 'Gallery & Demos',
        about: 'About Us',
        contact: 'Contact',
        blog: 'Guides',
        getStarted: 'Start Project',
      },
      preferences: {
        languageLabel: 'Bhasha',
        autoLabel: 'Auto',
        englishLabel: 'English',
        hindiLabel: 'हिंदी',
        themeLabel: 'Theme',
        darkLabel: 'Dark',
        lightLabel: 'Light',
        saffronLabel: 'Saffron & Green',
        classicLabel: 'Classic',
        templateLabel: 'Style',
        templates: { growth: 'Growth', editorial: 'Editorial', swiss: 'Swiss' },
        studioLine: 'Shivay Growth Studio · Kashipur, Uttarakhand',
      },
      hero: {
        headline: 'Zero Manual Effort. 100% Automated Growth.',
        subheadline:
          'Custom AI Chatbots, High-Speed Websites & Local SEO se apne business ko 24/7 grow karein — Kashipur se Pan-India.',
        freeAuditBtn: 'Get a Free Audit',
        contactUsBtn: 'Contact Karein',
        whatsappBtn: 'WhatsApp Chat',
        exploreServicesBtn: 'Services Dekhein',
        viewPortfolioBtn: 'Gallery & Live Demos',
        viewGalleryBtn: 'Live Demos & Gallery Dekhein →',
        crestTitle: 'Ideas se Impact tak · Shivay Growth Studio',
        crestSubtitle: 'Grow Smarter. Grow Faster. · Kashipur',
      },
      common: {
        servicesEyebrow: '8 Core Services · Digital Growth & Automation',
        servicesHeading: 'Websites, AI Chatbots, GBP aur WhatsApp — Sab Ek Jagah',
        exploreAllServices: 'Sabhi 8 services detail mein dekhein',
        viewServiceScope: 'Scope Dekhein',
        inquireNow: 'Inquire Karein',
        requestProposal: 'Get Quote',
        requestConsultation: 'WhatsApp & Sheets par Bhejein',
        portfolioEyebrow: 'Portfolio & Live SaaS Demos',
        portfolioHeading: 'Real Interactive Demos & Client Case Studies',
        allWork: 'All Work',
        openProjectPage: 'Case Study Dekhein',
        testimonialsEyebrow: 'Client Outcomes',
        testimonialsHeading: 'Verified Feedback from Local Business Owners',
        testimonialsSubheading:
          'Founders aur shop owners jo Shivay Growth Studio ke saath daily leads aur walk-ins generate kar rahe hain.',
        insightsEyebrow: 'Knowledge Base & Guides',
        insightsHeading: 'Business Growth Guides & Playbooks',
        viewAllInsights: 'Sabhi Guides Padhein',
        readFullBrief: 'Full Guide Padhein',
        readArticle: 'Article Padhein',
        pricingEyebrow: 'Transparent Pricing · ₹450 se Shuru',
        pricingHeading: 'Clear Packages jo Aapke Business ke Saath Scale Hon',
        pricingDisclaimer:
          'Indicative starting prices. Domain, hosting, paid APIs, ad spend ya custom integrations alag honge jab tak agreement mein include na hon.',
        whatsappGreeting:
          'Namaste Shivay Growth Studio, mujhe apne business ke liye website / AI chatbot aur Free Audit ki jankari chahiye.',
      },
      footer: {
        contactHeading: 'Contact Karein',
        pagesHeading: 'Quick Pages',
        legalHeading: 'Legal',
        rights: '© 2026 Shivay Growth Studio. All rights reserved.',
        tagline: 'Ideas to Impact · Grow Smarter. Grow Faster.',
      },
      liveAdvisor: {
        triggerLabel: 'Live Advisor se Baat Karein',
        modalTitle: 'Live Growth Advisor se Baat Karein',
        advisorName: 'Anuj Vishnoi · Growth Advisor',
        officeHours: 'Mon – Sat · 10:00 AM – 6:30 PM IST',
        tabConnect: 'Instant Connect',
        tabCallback: 'Request Callback',
        topicLabel: 'Kaunsi service chahiye?',
        generalTopic: 'Complete Digital Growth & Leads',
        noteLabel: 'Apna sawal likhein (optional)',
        notePlaceholder: 'Jaise website @ ₹1,499, AI Chatbot ya WhatsApp catalog...',
        callBusinessLabel: 'Call WhatsApp Business Line',
        callDirectLabel: 'Call Direct Line',
        waBusinessCta: 'WhatsApp Business par Chat',
        waDirectCta: 'Direct WhatsApp Chat',
        callbackNameLabel: 'Aapka Naam *',
        callbackPhoneLabel: 'Mobile / WhatsApp Number *',
        callbackSlotLabel: 'Preferred Time',
        callbackSubmit: 'Callback Request Bhejein',
        callbackSuccessTitle: 'Callback Request Ready Hai',
        callbackSuccessBody:
          'Neeche click karke apna message sidhe WhatsApp par bhejein ya direct call karein.',
        sendOnWaBtn: 'WhatsApp par Bhejein',
        anotherCallbackBtn: 'Naya Request Likhein',
      },
    };
  }

  return {
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      gallery: 'Gallery & Demos',
      about: 'About Us',
      contact: 'Contact Us',
      blog: 'Knowledge Base',
      getStarted: 'Get Started',
    },
    preferences: {
      languageLabel: 'Language',
      autoLabel: 'Auto',
      englishLabel: 'English',
      hindiLabel: 'हिंदी',
      themeLabel: 'Theme',
      darkLabel: 'Dark',
      lightLabel: 'Light',
      saffronLabel: 'Saffron & Green',
      classicLabel: 'Classic',
      templateLabel: 'Template',
      templates: { growth: 'Growth', editorial: 'Editorial', swiss: 'Swiss' },
      studioLine: 'Shivay Growth Studio · Kashipur, Uttarakhand',
    },
    hero: {
      headline: 'Zero Manual Effort. 100% Automated Growth.',
      subheadline:
        'Custom AI Chatbots, High-Speed Websites & Local SEO to Scale Your Business 24/7.',
      freeAuditBtn: 'Get a Free Audit',
      contactUsBtn: 'Contact Us',
      whatsappBtn: 'WhatsApp Chat',
      exploreServicesBtn: 'Explore Services',
      viewPortfolioBtn: 'Gallery & Live Demos',
      viewGalleryBtn: 'Live Demos & Gallery →',
      crestTitle: 'Official Identity · Shivay Growth Studio',
      crestSubtitle: 'AI Chatbots · High-Speed Websites · Local SEO',
    },
    common: {
      servicesEyebrow: '8 Core Services · Complete Digital Ecosystem',
      servicesHeading: 'Everything You Need to Scale on Autopilot',
      exploreAllServices: 'Explore all 8 services in detail',
      viewServiceScope: 'View Service Scope',
      inquireNow: 'Inquire Now',
      requestProposal: 'Get Quote',
      requestConsultation: 'Sync to WhatsApp & Sheets',
      portfolioEyebrow: 'Portfolio & Live SaaS Demos',
      portfolioHeading: 'Proven Outcomes Across Web, Reels, WhatsApp/GBP & AI ChatBots',
      allWork: 'All Work',
      openProjectPage: 'View Full Case Study',
      testimonialsEyebrow: 'Client Outcomes',
      testimonialsHeading: 'Verified Feedback from Business Owners',
      testimonialsSubheading:
        'Founders and local businesses generating daily store visits, bookings, and automated inquiries with Shivay Growth Studio.',
      insightsEyebrow: 'Knowledge Base & Guides',
      insightsHeading: 'Agency Playbooks & Growth Insights',
      viewAllInsights: 'Read All Guides',
      readFullBrief: 'Read Full Guide',
      readArticle: 'Read Article',
      pricingEyebrow: 'Transparent Packages · Starting ₹450',
      pricingHeading: 'Indicative Packages That Scale With Your Scope',
      pricingDisclaimer:
        'Indicative starting prices. Domain, hosting, paid APIs, ad spend, and custom third-party integrations are separate unless specified in writing.',
      whatsappGreeting:
        'Hello Shivay Growth Studio, I would like details about your automated growth services and a Free Audit for my business.',
    },
    footer: {
      contactHeading: 'Contact Us',
      pagesHeading: 'All Pages',
      legalHeading: 'Legal',
      rights: '© 2026 Shivay Growth Studio. All rights reserved.',
      tagline: 'Ideas to Impact · Grow Smarter. Grow Faster.',
    },
    liveAdvisor: {
      triggerLabel: 'Talk to Live Advisor',
      modalTitle: 'Talk to Live Growth Advisor',
      advisorName: 'Anuj Vishnoi · Growth Advisor',
      officeHours: 'Mon – Sat · 10:00 AM – 6:30 PM IST',
      tabConnect: 'Instant Connect',
      tabCallback: 'Request Callback',
      topicLabel: 'Which service are you looking for?',
      generalTopic: 'Complete Digital Growth & Lead Gen',
      noteLabel: 'Write a quick question (optional)',
      notePlaceholder: 'e.g. We need Instagram Reels, Website, or WhatsApp Catalog...',
      callBusinessLabel: 'Call WhatsApp Business Line',
      callDirectLabel: 'Call Direct Line',
      waBusinessCta: 'Live Chat on WhatsApp Business',
      waDirectCta: 'Live Chat on WhatsApp',
      callbackNameLabel: 'Your Name *',
      callbackPhoneLabel: 'Phone or WhatsApp Number *',
      callbackSlotLabel: 'Preferred Time Slot',
      callbackSubmit: 'Submit Callback Request',
      callbackSuccessTitle: 'Callback Request Ready',
      callbackSuccessBody:
        'Tap below to send your details straight to our advisor on WhatsApp or place a direct phone call.',
      sendOnWaBtn: 'Send Details on WhatsApp',
      anotherCallbackBtn: 'Write Another Request',
    },
  };
}

export function getServices(lang: Language): ServiceItem[] {
  if (lang === 'hi') {
    return [
      {
        id: 'ai-chatbots-automation',
        index: '01',
        pillar: '24/7 AI ऑटोमेशन',
        title: 'AI चैटबॉट्स और ऑटोमेशन',
        tagline: 'हिंदी, हिंग्लिश और अंग्रेज़ी में 24/7 सपोर्ट',
        turnaround: '3–5 दिन में लाइव',
        startingPrice: '₹1,499/माह से',
        outcomeHighlight: 'हिंदी, हिंग्लिश व English में तुरंत ग्राहक उत्तर',
        summary:
          'आपकी वेबसाइट व WhatsApp पर 24/7 काम करने वाला द्विभाषी AI चैटबॉट जो कीमत, टाइमिंग, सेवाएं समझाकर ग्राहक लीड्स बुक करे।',
        problemSolved: 'ऑफिस समय के बाद या व्यस्त समय में छूटने वाली ग्राहक पूछताछ को शून्य करता है।',
        idealFor: 'क्लीनिक, जिम, बेकरी, शोरूम और सर्विस व्यवसाय।',
        deliverables: [
          'हिंदी, हिंग्लिश व English स्मार्ट उत्तर इंजन',
          '1-लाइन वेबसाइट फ्लोटिंग चैट विजेट + WhatsApp हैंडऑफ',
          'ऑटोमैटिक लीड कैप्चर और Google Sheets एंट्री',
        ],
        outcomes: ['24/7 तुरंत रिस्पॉन्स', '3x तेज़ लीड क्वालिफिकेशन'],
        relatedProjectId: 'shivay-clinic-ai',
        featured: true,
      },
      {
        id: 'high-speed-websites',
        index: '02',
        pillar: 'वेब इंजीनियरिंग',
        title: 'हाई-स्पीड वेबसाइट्स',
        tagline: '₹3,500 से शुरू · WhatsApp व UPI इंटीग्रेशन',
        turnaround: '5–7 दिन डिलीवरी',
        startingPrice: '₹3,500 से शुरू',
        outcomeHighlight: '2 सेकंड से कम में लोड · WhatsApp व UPI रेडी',
        summary:
          '2 सेकंड से कम समय में खुलने वाली मोबाइल-फर्स्ट वेबसाइट्स जिनमें डायरेक्ट WhatsApp ऑर्डर रसीद और UPI भुगतान लिंक शामिल हैं।',
        problemSolved: 'धीमी, पुरानी या बिना WhatsApp चेकआउट वाली वेबसाइट्स से होने वाला ग्राहक ड्रॉप रोकता है।',
        idealFor: 'लोकल स्टोर्स, क्लॉथ शोरूम, बेकरी व प्रोफेशनल सर्विसेज।',
        deliverables: [
          '<2 सेकंड लोड स्पीड वाली रिस्पॉन्सिव वेबसाइट',
          'डायरेक्ट WhatsApp कार्ट व UPI पेमेंट बटन',
          'द्विभाषी (English + हिंदी) और On-Page SEO',
        ],
        outcomes: ['तुरंत ब्रांड भरोसा', '1-क्लिक WhatsApp ऑर्डर्स'],
        relatedProjectId: 'yash-cloth-house-web',
        featured: true,
      },
      {
        id: 'google-business-gbp',
        index: '03',
        pillar: 'लोकल SEO व Maps',
        title: 'Google बिज़नेस (GBP)',
        tagline: 'टॉप लोकल सर्च रैंकिंग व 1-टैप रिव्यू सिस्टम',
        turnaround: '5–7 दिन सेटअप',
        startingPrice: '₹1,499 से',
        outcomeHighlight: 'Google Maps टॉप-3 रैंकिंग व 1-टैप रिव्यूज़',
        summary:
          'सटीक कैटेगरी, लोकल कीवर्ड्स, INR प्राइस कैटलॉग और काउंटर QR स्टैंडी से Google Maps में टॉप-3 रैंकिंग पाएं।',
        problemSolved: '“Near Me” सर्च में ग्राहकों के प्रतिस्पर्धियों के पास जाने की समस्या दूर करता है।',
        idealFor: 'काशीपुर व आसपास की हर दुकान, क्लीनिक और ऑफिस।',
        deliverables: [
          'पूर्ण Google Business प्रोफाइल व कैटेगरी ऑप्टिमाइजेशन',
          'फोटो सहित प्रोडक्ट व सर्विस लिस्टिंग',
          '1-टैप Google Review QR स्टैंडी आर्टवर्क',
        ],
        outcomes: ['2x अधिक मैप कॉल्स', 'मुफ्त ऑर्गेनिक स्टोर विज़िट'],
        relatedProjectId: 'devidass-bakery-saas',
      },
      {
        id: 'whatsapp-business-setup',
        index: '04',
        pillar: 'WhatsApp कॉमर्स',
        title: 'WhatsApp बिज़नेस सेटअप',
        tagline: 'ऑटो-रिप्लाई व वेरिफाइड प्रोडक्ट कैटलॉग',
        turnaround: '48 घंटे सेटअप',
        startingPrice: '₹999 से',
        outcomeHighlight: 'ऑटो-रिप्लाई, 1-क्लिक ऑर्डर रसीद व कैटलॉग',
        summary:
          'प्रोफेशनल WhatsApp बिज़नेस प्रोफाइल, ऑटोमैटिक वेलकम/अवे मैसेज, रेट लिस्ट कैटलॉग और तुरंत ऑर्डर रसीद सिस्टम।',
        problemSolved: 'बार-बार एक जैसे रेट और फोटो भेजने में बर्बाद होने वाले समय की बचत करता है।',
        idealFor: 'रिटेल दुकानें, बेकरी, सैलून व होम-बिज़नेस।',
        deliverables: [
          'फोटो और कीमत सहित वेरिफाइड WhatsApp कैटलॉग',
          'क्विक रिप्लाई व ऑटो-ग्रीटिंग फ्लो',
          '1-क्लिक WhatsApp ऑर्डर समरी टेम्पलेट्स',
        ],
        outcomes: ['30 सेकंड में ग्राहक ऑर्डर', 'ज़ीरो मार्केटप्लेस कमीशन'],
        relatedProjectId: 'bakeflow-saas-demo',
      },
      {
        id: 'performance-marketing',
        index: '05',
        pillar: 'पेड लीड जनरेशन',
        title: 'परफॉर्मेंस मार्केटिंग',
        tagline: '15KM जिओ-टारगेटेड Meta व Google एड्स',
        turnaround: '48 घंटे में लाइव',
        startingPrice: '₹2,499/माह से',
        outcomeHighlight: '15KM दायरे में हाई-इंटेंट लोकल ग्राहक लीड्स',
        summary:
          'आपके शहर और 15KM दायरे के असली खरीदारों को टारगेट करने वाले Google Search व Click-to-WhatsApp Meta विज्ञापन।',
        problemSolved: 'गलत लोकेशन और बिना खरीदार वाले “Boost Post” पर पैसा बर्बाद होने से बचाता है।',
        idealFor: 'शोरूम, क्लीनिक, रियल एस्टेट व तेज़ सेल अभियान।',
        deliverables: [
          '15KM जिओ-टारगेटेड Meta Click-to-WhatsApp एड्स',
          'Google Search हाई-इंटेंट कॉल एक्सटेंशन कैंपेन',
          'साप्ताहिक कॉस्ट-पर-लीड (CPL) रिपोर्ट',
        ],
        outcomes: ['7 दिनों में 3x लीड्स', 'नियंत्रित विज्ञापन बजट'],
        relatedProjectId: 'global-logistics-automation',
      },
      {
        id: 'content-branding',
        index: '06',
        pillar: 'क्रिएटिव स्टूडियो',
        title: 'कंटेंट व ब्रांडिंग',
        tagline: 'लोगो, UGC एड्स व WhatsApp PDF कैटलॉग',
        turnaround: '5 दिन डिलीवरी',
        startingPrice: '₹999 से',
        outcomeHighlight: 'प्रीमियम लोगो, UGC वीडियो एड्स व PDF कैटलॉग',
        summary:
          'आपके बिज़नेस के लिए प्रीमियम लोगो, सोशल व प्रिंट ब्रोशर, WhatsApp PDF प्राइस कैटलॉग और कन्वर्जन UGC वीडियो एड्स।',
        problemSolved: 'कमज़ोर और साधारण डिज़ाइन के कारण ब्रांड पर भरोसा न बन पाने की समस्या दूर करता है।',
        idealFor: 'नए ब्रांड्स, शोरूम, कोच और D2C स्टोर्स।',
        deliverables: [
          'आधुनिक ब्रांड लोगो, रंग पैलेट व सोशल किट',
          'मोबाइल पर खुलने वाला WhatsApp PDF कैटलॉग',
          'UGC वीडियो एड स्क्रिप्ट्स व थंबनेल',
        ],
        outcomes: ['2.5x बेहतर ब्रांड छवि', 'तेज़ ग्राहक निर्णय'],
        relatedProjectId: 'aurora-brand-content',
      },
      {
        id: 'social-media-management',
        index: '07',
        pillar: 'दैनिक सोशल ग्रोथ',
        title: 'सोशल मीडिया मैनेजमेंट',
        tagline: 'रील्स, कैरोसेल पोस्ट व मासिक रिपोर्ट्स',
        turnaround: '7 दिन में लॉन्च',
        startingPrice: '₹1,999/माह से',
        outcomeHighlight: 'नियमित रील्स व पोस्ट से रोज़ाना DM व वॉक-इन',
        summary:
          'Instagram व Facebook पर स्क्रिप्टेड रील्स, ब्रांडेड कैरोसेल, त्योहार पोस्ट्स और मासिक ग्रोथ एनालिटिक्स रिपोर्ट्स।',
        problemSolved: 'अकाउंट के निष्क्रिय रहने और नियमित ग्राहक जुड़ाव की कमी को दूर करता है।',
        idealFor: 'कपड़े के शोरूम, रेस्टोरेंट, जिम व सैलून।',
        deliverables: [
          'स्क्रिप्टेड Instagram Reels व एडिटिंग',
          'मासिक ब्रांडेड पोस्ट व कैरोसेल कैलेंडर',
          'मासिक रीच, एंगेजमेंट और लीड रिपोर्ट',
        ],
        outcomes: ['3.4x शोरूम वॉक-इन', 'दैनिक ब्रांड मौजूदगी'],
        relatedProjectId: 'studio-video-reels',
      },
      {
        id: 'workflows-saas',
        index: '08',
        pillar: 'SaaS व डैशबोर्ड',
        title: 'वर्कफ़्लो और SaaS सिस्टम्स',
        tagline: 'लीड सिंक, ऑटो-रसीद और ओनर डैशबोर्ड',
        turnaround: '7–14 दिन',
        startingPrice: '₹799/माह से',
        outcomeHighlight: 'Google Sheet लीड सिंक व क्लीन रेवेन्यू डैशबोर्ड',
        summary:
          'ऑनलाइन फॉर्म को सीधे Google Sheets व WhatsApp से जोड़ें और पाएं साफ-सुथरा ओनर व रेवेन्यू ट्रैकिंग डैशबोर्ड।',
        problemSolved: 'हाथ से डेटा लिखने और फॉलो-अप भूलने की गलती को हमेशा के लिए खत्म करता है।',
        idealFor: 'मल्टी-स्टाफ क्लिनिक, जिम, बेकरी व एजेंसी टीमें।',
        deliverables: [
          'इंस्टेंट WhatsApp + Google Sheets लीड सिंक',
          'ऑटोमैटिक कस्टमर ऑर्डर/बुकिंग रसीद',
          'क्लीन ओनर, स्टॉक व रेवेन्यू डैशबोर्ड',
        ],
        outcomes: ['42 घंटे/सप्ताह बचत', '100% सटीक लीड ट्रैकिंग'],
        relatedProjectId: 'shivay-gym-ai',
      },
    ];
  }

  return [
    {
      id: 'ai-chatbots-automation',
      index: '01',
      pillar: '24/7 AI Automation',
      title: 'AI Chatbots & Automation',
      tagline: 'Hindi, Hinglish, English 24/7 support',
      turnaround: 'Live in 3–5 Days',
      startingPrice: 'From ₹1,499/mo',
      outcomeHighlight: 'Hindi, Hinglish & English 24/7 automated customer replies',
      summary:
        'Bilingual AI receptionists on your website & WhatsApp that answer pricing, timings, and catalog FAQs while qualifying leads around the clock.',
      problemSolved: 'Eliminates missed after-hours inquiries and repetitive phone calls.',
      idealFor: 'Clinics, gyms, bakeries, showrooms & service brands.',
      deliverables: [
        'Hindi, Hinglish & English smart AI conversation engine',
        '1-line floating chat widget + direct WhatsApp handoff',
        'Automated lead capture routed into Google Sheets',
      ],
      outcomes: ['24/7 instant responses', '3x faster lead qualification'],
      relatedProjectId: 'shivay-clinic-ai',
      featured: true,
    },
    {
      id: 'high-speed-websites',
      index: '02',
      pillar: 'Web Engineering',
      title: 'High-Speed Websites',
      tagline: 'Starting @ ₹3,500 · WhatsApp & UPI integration',
      turnaround: '5–7 Days Launch',
      startingPrice: 'Starting @ ₹3,500',
      outcomeHighlight: 'Loads under 2 seconds with WhatsApp & UPI checkout',
      summary:
        'Mobile-first business websites engineered to load under 2 seconds, complete with 1-click WhatsApp order receipts and UPI payment integration.',
      problemSolved: 'Replaces slow brochure pages that lose mobile buyers before loading.',
      idealFor: 'Showrooms, retail stores, bakeries & local businesses.',
      deliverables: [
        'Under-2-second mobile-first web architecture',
        'Direct WhatsApp order cart & UPI payment links',
        'Bilingual (English + Hindi) UI & On-Page SEO',
      ],
      outcomes: ['Instant buyer trust', 'Zero-commission direct orders'],
      relatedProjectId: 'yash-cloth-house-web',
      featured: true,
    },
    {
      id: 'google-business-gbp',
      index: '03',
      pillar: 'Local SEO & Maps',
      title: 'Google Business (GBP)',
      tagline: 'Top local search ranking, 1-tap reviews',
      turnaround: '5–7 Days Setup',
      startingPrice: 'From ₹1,499',
      outcomeHighlight: 'Top-3 Google Maps ranking & 1-tap customer reviews',
      summary:
        'Complete Local SEO & Google Business Profile tuning—precision categories, INR product catalogs, and counter 1-tap review QR standees.',
      problemSolved: 'Stops “Near Me” buyers in your city from calling higher-ranked competitors.',
      idealFor: 'All local shops, clinics, bakeries, gyms & offices.',
      deliverables: [
        'Primary/secondary category & local keyword alignment',
        'Service & product catalog upload with INR pricing',
        'Print-ready 1-tap Google Review QR counter standee',
      ],
      outcomes: ['2x more Maps phone calls', 'Compounding free organic visits'],
      relatedProjectId: 'devidass-bakery-saas',
    },
    {
      id: 'whatsapp-business-setup',
      index: '04',
      pillar: 'WhatsApp Commerce',
      title: 'WhatsApp Business Setup',
      tagline: 'Auto-replies & verified product catalog',
      turnaround: '48-Hour Setup',
      startingPrice: 'From ₹999',
      outcomeHighlight: 'Auto-replies, verified catalog & 1-click order receipts',
      summary:
        'Structured WhatsApp Business storefront with verified item catalogs, instant auto-replies, quick templates, and formatted customer receipts.',
      problemSolved: 'Saves hours spent manually replying to repeat rate inquiries.',
      idealFor: 'Apparel stores, bakeries, salons & home businesses.',
      deliverables: [
        'Verified WhatsApp Business catalog with photos & rates',
        'Instant away/welcome auto-reply & quick response flows',
        '1-click formatted WhatsApp order receipt templates',
      ],
      outcomes: ['30-second buyer checkout', 'Zero aggregator commissions'],
      relatedProjectId: 'bakeflow-saas-demo',
    },
    {
      id: 'performance-marketing',
      index: '05',
      pillar: 'Paid Lead Gen',
      title: 'Performance Marketing',
      tagline: '15KM Geo-targeted Ads, Meta & Google',
      turnaround: '48-Hour Launch',
      startingPrice: 'From ₹2,499/mo',
      outcomeHighlight: '15KM geo-fenced buyer calls & WhatsApp leads',
      summary:
        'Precision 15KM geo-targeted Meta Click-to-WhatsApp ads and high-intent Google Search campaigns delivering ready buyers to your phone.',
      problemSolved: 'Stops wasted ad budgets on un-targeted “Boost Post” clicks.',
      idealFor: 'Showrooms, clinics, coaching & high-ticket services.',
      deliverables: [
        '15KM geo-targeted Meta Click-to-WhatsApp campaigns',
        'Google Search buyer-intent ads & call extensions',
        'Weekly Cost-Per-Lead (CPL) & ROI breakdown',
      ],
      outcomes: ['3x qualified leads in 7 days', 'Zero wasted out-of-area clicks'],
      relatedProjectId: 'global-logistics-automation',
    },
    {
      id: 'content-branding',
      index: '06',
      pillar: 'Creative Studio',
      title: 'Content & Branding',
      tagline: 'Logos, UGC ads & WhatsApp PDF catalogs',
      turnaround: '5-Day Delivery',
      startingPrice: 'From ₹999',
      outcomeHighlight: 'Premium logos, UGC video ads & shareable PDF catalogs',
      summary:
        'Cohesive brand identities—custom logos, high-converting UGC video ads, print brochures, and mobile-friendly WhatsApp PDF price catalogs.',
      problemSolved: 'Replaces generic graphics that weaken buyer confidence.',
      idealFor: 'Retail brands, clinics, coaches & local startups.',
      deliverables: [
        'Logo crest, typography & brand visual guidelines',
        'Shareable WhatsApp PDF price catalogs & brochures',
        'UGC video ad scripts & custom cover thumbnails',
      ],
      outcomes: ['2.5x stronger brand recall', 'Faster customer buying decisions'],
      relatedProjectId: 'aurora-brand-content',
    },
    {
      id: 'social-media-management',
      index: '07',
      pillar: 'Daily Social Growth',
      title: 'Social Media Management',
      tagline: 'Reels, carousels & monthly reports',
      turnaround: '7-Day Launch',
      startingPrice: 'From ₹1,999/mo',
      outcomeHighlight: 'Daily Reels, carousels & transparent monthly ROI reports',
      summary:
        'Consistent Instagram & Facebook execution—scripted vertical Reels, branded carousels, bio funnels, and monthly attribution reports.',
      problemSolved: 'Fixes irregular posting and low local reach on social channels.',
      idealFor: 'Cloth houses, restaurants, gyms & lifestyle stores.',
      deliverables: [
        'Scripted & edited short-form vertical Reels',
        'Monthly branded carousels & festival offer graphics',
        'Monthly reach, DM & walk-in performance report',
      ],
      outcomes: ['3.4x store walk-ins & DMs', 'Daily local market presence'],
      relatedProjectId: 'studio-video-reels',
    },
    {
      id: 'workflows-saas',
      index: '08',
      pillar: 'SaaS & Dashboards',
      title: 'Workflows & SaaS',
      tagline: 'Lead sync, auto-receipts & dashboards',
      turnaround: '7–14 Days',
      startingPrice: 'From ₹799/mo',
      outcomeHighlight: 'Instant Sheet lead sync, auto-receipts & owner dashboards',
      summary:
        'End-to-end operational automation connecting forms, WhatsApp auto-receipts, Google Sheets lead sync, and clean owner revenue dashboards.',
      problemSolved: 'Eliminates manual spreadsheet entry and missed renewal follow-ups.',
      idealFor: 'Multi-staff clinics, gyms, bakeries & growing SMEs.',
      deliverables: [
        'Instant WhatsApp + Google Sheets lead sync pipelines',
        '1-click WhatsApp order & renewal auto-receipts',
        'Clean owner, inventory & revenue tracking dashboards',
      ],
      outcomes: ['42 hrs/wk manual work saved', '100% lead accountability'],
      relatedProjectId: 'shivay-gym-ai',
    },
  ];
}

export function getPricingPackages(lang: Language): PricingPackage[] {
  if (lang === 'hi') {
    return [
      {
        id: 'quick-start',
        name: 'स्टार्टर (Quick Start)',
        audience: 'नए स्थानीय व्यवसाय व त्वरित डिजिटल शुरुआत',
        price: '₹450',
        billing: 'प्रारंभिक (Single Setup)',
        turnaround: '24–48 घंटे',
        features: [
          'बेसिक प्रोफाइल / सेटअप गाइडेंस',
          'डायरेक्ट WhatsApp इंक्वायरी लिंक',
          'बेसिक कंटेंट व बायो सहायता',
          '1 रिवीजन शामिल',
        ],
        ctaLabel: 'स्टार्टर कोट लें',
      },
      {
        id: 'business-presence',
        name: 'बिज़नेस प्रेज़ेंस (Popular)',
        audience: 'दुकान, शोरूम और लोकल ब्रांड्स के लिए संपूर्ण वेबसाइट',
        price: '₹1,499',
        billing: 'सिंगल-पेज वेबसाइट',
        turnaround: '3–5 दिन में लाइव',
        recommended: true,
        features: [
          'सिंगल-पेज रिस्पॉन्सिव मोबाइल वेबसाइट',
          'सेवाएं, गैलरी और संपर्क सेक्शन',
          'WhatsApp चैट बटन + स्मार्ट इंक्वायरी फॉर्म',
          'Google Maps लोकेशन और बेसिक SEO लिंक',
        ],
        ctaLabel: 'पॉपुलर प्लान चुनें',
      },
      {
        id: 'growth-plus',
        name: 'ग्रोथ प्लस (Growth Plus)',
        audience: 'इंटरैक्टिव डेमो, AI चैट और लोकल SEO रैंकिंग',
        price: '₹2,999',
        billing: 'मल्टी-सेक्शन वेबसाइट + डेमो',
        turnaround: '5–7 दिन डिलीवरी',
        features: [
          'मल्टी-सेक्शन तेज़ वेबसाइट (Under 2s)',
          'सर्विस व लाइव पोर्टफोलियो डेमो सेक्शन',
          'FAQ सेक्शन व गाइडेड चैट विजेट डेमो',
          'ऑन-पेज SEO व Google Business सेटअप',
        ],
        ctaLabel: 'ग्रोथ कोट मांगें',
      },
      {
        id: 'automation-pro',
        name: 'ऑटोमेशन प्रो (Pro)',
        audience: 'पूर्ण AI चैटबॉट, CRM लीड सिंक और WhatsApp वर्कफ़्लो',
        price: '₹4,500',
        billing: 'फुल ऑटोमेशन स्कोप',
        turnaround: '7–10 दिन',
        features: [
          'कस्टम वेबसाइट + ई-कॉमर्स / SaaS सेक्शन',
          'लीड व बुकिंग Google Sheets सिंक प्लान',
          'WhatsApp ऑटोमेशन व 1-क्लिक ऑर्डर रसीद',
          'लाइव AI एजेंट व इंटीग्रेशन कंसल्टेशन',
        ],
        ctaLabel: 'प्रो इकोसिस्टम चुनें',
      },
    ];
  }

  if (lang === 'hing') {
    return [
      {
        id: 'quick-start',
        name: 'Starter · Quick Start',
        audience: 'Fast digital start & profile setup',
        price: '₹450',
        billing: 'Indicative Starter',
        turnaround: '24–48 Hours',
        features: [
          'Basic profile & digital setup guidance',
          'Direct WhatsApp enquiry link setup',
          'Basic content & bio assistance',
          '1 revision included',
        ],
        ctaLabel: 'Choose Quick Start',
      },
      {
        id: 'business-presence',
        name: 'Popular · Business Presence',
        audience: 'Clean single-page business website + WhatsApp form',
        price: '₹1,499',
        billing: 'Most Popular',
        turnaround: '3–5 Days Live',
        recommended: true,
        features: [
          'Single-page responsive mobile website',
          'Services, gallery & contact sections',
          'WhatsApp chat button + smart enquiry form',
          'Google Maps direction link setup',
        ],
        ctaLabel: 'Get Popular Plan',
      },
      {
        id: 'growth-plus',
        name: 'Advanced · Growth Plus',
        audience: 'Multi-section website with demos, FAQ & SEO',
        price: '₹2,999',
        billing: 'Growth & Local SEO',
        turnaround: '5–7 Days Delivery',
        features: [
          'Multi-section high-speed website',
          'Interactive service & portfolio demos',
          'FAQ accordion & guided AI chat demo',
          'Foundational Local SEO & GBP setup',
        ],
        ctaLabel: 'Request Growth Plus',
      },
      {
        id: 'automation-pro',
        name: 'Pro · Automation Pro',
        audience: 'Full website + Lead CRM + WhatsApp automation',
        price: '₹4,500',
        billing: 'Full Ecosystem Scope',
        turnaround: '7–10 Days',
        features: [
          'Custom website & e-commerce / SaaS modules',
          'Lead sync & appointment workflow plan',
          'WhatsApp catalog & auto-receipt scope',
          'AI Live Chatbot & API integration setup',
        ],
        ctaLabel: 'Book Automation Pro',
      },
    ];
  }

  return [
    {
      id: 'quick-start',
      name: 'Starter · Quick Start',
      audience: 'Quick profile setup & WhatsApp enquiry launch',
      price: '₹450',
      billing: 'Indicative Starter',
      turnaround: '24–48 Hours',
      features: [
        'Basic profile & digital setup guidance',
        'Direct WhatsApp enquiry link integration',
        'Basic copy & bio content assistance',
        '1 revision cycle included',
      ],
      ctaLabel: 'Get Quick Start',
    },
    {
      id: 'business-presence',
      name: 'Popular · Business Presence',
      audience: 'Responsive business website with WhatsApp & Maps',
      price: '₹1,499',
      billing: 'Most Popular',
      turnaround: '3–5 Days Live',
      recommended: true,
      features: [
        'Single-page mobile-first responsive website',
        'Services, highlights & contact sections',
        'WhatsApp chat button + smart enquiry form',
        'Direct Google Maps link integration',
      ],
      ctaLabel: 'Choose Popular Plan',
    },
    {
      id: 'growth-plus',
      name: 'Advanced · Growth Plus',
      audience: 'Multi-section showcase, interactive demos & Local SEO',
      price: '₹2,999',
      billing: 'Growth Package',
      turnaround: '5–7 Days Delivery',
      features: [
        'Multi-section website loading under 2 seconds',
        'Interactive service & portfolio demo showcases',
        'FAQ accordion & guided chat widget demo',
        'Foundational On-Page SEO & GBP setup',
      ],
      ctaLabel: 'Request Growth Plus',
    },
    {
      id: 'automation-pro',
      name: 'Pro · Automation Pro',
      audience: 'Custom sections, CRM lead sync & WhatsApp automation',
      price: '₹4,500',
      billing: 'Full Automation Scope',
      turnaround: '7–10 Days',
      features: [
        'Custom website sections & SaaS/Store demos',
        'Automated lead sync & booking workflow plan',
        'WhatsApp automation & 1-click receipts scope',
        'AI Live Agent & API integration consultation',
      ],
      ctaLabel: 'Book Automation Pro',
    },
  ];
}

export function getPortfolioProjects(lang: Language): ProjectCaseStudy[] {
  if (lang === 'hi') {
    return [
      {
        id: 'shivay-live-voice-agent',
        category: 'Automation & AI ChatBots',
        client: 'Shivay Growth Studio (लाइव वॉयस AI)',
        industry: 'Gemini Live API · वॉयस + ऑटोमेशन',
        title: 'AI Live Agent — रीयल-टाइम हिंदी/English वॉयस असिस्टेंट और टास्क ऑटोमेशन',
        metricValue: 'Live Voice',
        metricLabel: 'वॉयस + ऑर्डर व मीटिंग टूल',
        timeframe: 'Gemini Live API',
        image: AGENCY_MEDIA.heroStudio,
        imageAlt: 'AI Live Voice and Automation Agent console',
        summary:
          'माइक से सीधे हिंदी, हिंग्लिश या अंग्रेज़ी में बात करें — एजेंट लाइव ऑर्डर स्टेटस चेक करता है, 15-मिनट मीटिंग बुक करता है और तुरंत प्राइसिंग बताता है।',
        challenge: 'ग्राहकों को ऑर्डर स्टेटस या कॉल शेड्यूल करने के लिए मानव स्टाफ के फ्री होने का इंतज़ार करना पड़ता था।',
        solution: 'वेबसॉकेट स्ट्रीमिंग और Gemini Live फंक्शन कॉलिंग (#/live-agent) से 24/7 लाइव वॉयस + ऑटोमेशन एजेंट तैयार किया गया।',
        deliverables: [
          '16kHz लाइव वॉयस स्ट्रीमिंग और 24kHz नेचुरल ऑडियो उत्तर',
          'ऑटोमेटेड checkOrderStatus और scheduleMeeting टूल्स',
          'लाइव हिंदी/English ट्रांसक्रिप्ट और टूल एक्शन लॉग',
        ],
        recommendedServiceId: 'ai-chatbots-automation',
        demoRoute: { page: 'live-agent' },
      },
      {
        id: 'devidass-bakery-saas',
        category: 'Local SEO & Google Business',
        client: 'Devidass Confectionery & Bakers (काशीपुर)',
        industry: 'बेकरी SaaS व WhatsApp कैटलॉग',
        title: 'Devidass Bakery — WhatsApp कैटलॉग, लाइव कार्ट व 1-टैप री-ऑर्डर SaaS',
        metricValue: '+210%',
        metricLabel: 'WhatsApp केक ऑर्डर्स',
        timeframe: 'लाइव SaaS पोर्टल',
        image: AGENCY_MEDIA.devidassBakeryBanner,
        imageAlt: 'Devidass Bakery WhatsApp कैटलॉग और ऑनलाइन ऑर्डर पोर्टल',
        summary:
          'पटेल नगर, काशीपुर स्थित बेकरी के लिए 21+ आइटम वाला WhatsApp स्टोरफ्रंट, कस्टम केक ऑर्डर कार्ट और एडमिन ऑर्डर ट्रैकर।',
        challenge: 'ग्राहकों को हर बार केक डिज़ाइन और कीमत पूछने के लिए कॉल करना पड़ता था, जिससे शाम के व्यस्त समय में ऑर्डर छूटते थे।',
        solution: 'फोटो, कीमत और 1-टैप WhatsApp बिल समरी के साथ पूरा बेकरी ऑर्डर पोर्टल (#/bakery) तैयार किया गया।',
        deliverables: [
          '21+ बेकरी और स्नैक्स आइटम का वर्गीकृत कैटलॉग',
          'लाइव कार्ट और स्वतः WhatsApp ऑर्डर रसीद',
          'एडमिन ऑर्डर स्टेटस और तैयार-संदेश बटन',
        ],
        recommendedServiceId: 'google-business-gbp',
        demoRoute: { page: 'bakery' },
      },
      {
        id: 'shivay-clinic-ai',
        category: 'Automation & AI ChatBots',
        client: 'Shivay Care Clinic (लाइव SaaS पोर्टल)',
        industry: 'हेल्थकेयर AI व क्लीनिक बुकिंग',
        title: 'Shivay Care Clinic — द्विभाषी AI रिसेप्शनिस्ट और अपॉइंटमेंट पोर्टल',
        metricValue: '24/7 AI',
        metricLabel: 'हिंदी + English क्लीनिक बॉट',
        timeframe: 'लाइव SaaS पोर्टल',
        image: AGENCY_MEDIA.clinicAiBanner,
        imageAlt: 'Shivay Care Clinic AI अपॉइंटमेंट और रिसेप्शनिस्ट डैशबोर्ड',
        summary:
          'क्लीनिक और अस्पतालों के लिए 24/7 हिंदी व अंग्रेज़ी AI रिसेप्शनिस्ट, डॉक्टर शेड्यूल, मरीज़ अपॉइंटमेंट व पेशेंट पैनल।',
        challenge: 'रिसेप्शन पर व्यस्तता के कारण डॉक्टर टाइमिंग और अपॉइंटमेंट के लिए आने वाले कई फोन कॉल्स छूट जाते थे।',
        solution: 'ऑनलाइन स्लॉट बुकिंग, पेशेंट लुकअप पैनल, AI डॉक्टर सहायक और स्टाफ कन्फर्मेशन डैशबोर्ड (#/medical) तैयार किया गया।',
        deliverables: [
          'हिंदी व English AI मेडिकल रिसेप्शनिस्ट चैटबॉट',
          'ऑनलाइन अपॉइंटमेंट बुकिंग व डॉक्टर डायरेक्टरी',
          'पेशेंट पैनल लुकअप व स्टाफ अप्रूवल डैशबोर्ड',
        ],
        recommendedServiceId: 'google-business-gbp',
        demoRoute: { page: 'medical' },
      },
      {
        id: 'shivay-gym-ai',
        category: 'Automation & AI ChatBots',
        client: 'Herculis Gym & Shivay Fitness AI',
        industry: 'फिटनेस AI व जिम मेंबरशिप SaaS',
        title: 'Herculis Gym & Shivay Gym AI — प्लान्स, BMI, टाइमटेबल व रिन्यूअल डैशबोर्ड',
        metricValue: '+38%',
        metricLabel: 'मेंबर रिन्यूअल दर',
        timeframe: 'लाइव SaaS पोर्टल',
        image: AGENCY_MEDIA.gymAiBannerVertical,
        imageAlt: 'Herculis Gym & Shivay Gym AI फिटनेस डैशबोर्ड (9:16)',
        summary:
          'Herculis Gym मेंबरशिप प्लान्स, 6 ट्रेनिंग प्रोग्राम्स, BMI कैलकुलेटर, साप्ताहिक टाइमटेबल, मेंबर लुकअप और WhatsApp रिन्यूअल डैशबोर्ड।',
        challenge: 'कागज़ी रजिस्टर के कारण जिम मालिकों को समय पर पता नहीं चलता था कि किस सदस्य की मेंबरशिप खत्म हो रही है।',
        solution: 'डिजिटल एडमिशन, BMI टूल, AI फिटनेस असिस्टेंट और 1-क्लिक WhatsApp रिन्यूअल डैशबोर्ड (#/gym) लॉन्च किया।',
        deliverables: [
          'Herculis Gym प्लान्स, प्रोग्राम्स व साप्ताहिक टाइमटेबल',
          'इंटरैक्टिव BMI कैलकुलेटर व मेंबर लुकअप पैनल',
          'एक्सपायरी अलर्ट और एडमिन रेवेन्यू डैशबोर्ड',
        ],
        recommendedServiceId: 'performance-marketing',
        demoRoute: { page: 'gym' },
      },
      {
        id: 'yash-cloth-house-web',
        category: 'Web & E-Commerce',
        client: 'Yash Cloth House (काशीपुर)',
        industry: 'टेक्सटाइल, एथनिक व ऑनलाइन फैशन स्टोर',
        title: 'Yash Cloth House — ऑनलाइन फैशन स्टोर, कार्ट, एडमिन और WhatsApp ऑर्डर',
        metricValue: '12 आइटम्स',
        metricLabel: 'इंटरैक्टिव स्टोर + लाइव वेब',
        timeframe: 'लॉन्च्ड वेबसाइट + डेमो',
        image: AGENCY_MEDIA.yashClothBannerVertical,
        imageAlt: 'Yash Cloth House लाइव ई-कॉमर्स और क्लॉथ स्टोरफ्रंट वेबसाइट (9:16)',
        summary:
          'काशीपुर स्थित यश क्लॉथ हाउस के लिए Men/Women/Kids व Cotton Fabric स्टोर, कार्ट, चेकआउट, CSV एक्सपोर्ट व डेमो एडमिन पैनल (PIN 1234)।',
        challenge: 'ग्राहकों को शादी व त्योहार के नए कलेक्शन की कीमत और डिज़ाइन देखने के लिए बार-बार दुकान पर आना या कॉल करना पड़ता था।',
        solution: 'फुल इंटरैक्टिव ई-कॉमर्स डेमो (#/yash-cloth) और लाइव Vercel वेबसाइट (yashcloth.vercel.app) दोनों जोड़े गए।',
        deliverables: [
          '12-प्रोडक्ट कैटलॉग (सर्च, कैटेगरी और प्राइस सॉर्ट)',
          'लाइव कार्ट, डिलीवरी चेकआउट और WhatsApp ऑर्डर बिल',
          'डेमो एडमिन पैनल (PIN 1234) और CSV ऑर्डर एक्सपोर्ट',
        ],
        recommendedServiceId: 'high-speed-websites',
        demoRoute: { page: 'yash-cloth' },
        liveUrl: 'https://yashcloth.vercel.app/',
      },
      {
        id: 'restaurant-ordering-demo',
        category: 'Web & E-Commerce',
        client: 'काशीपुर कैफ़े व रेस्टोरेंट डेमो',
        industry: 'फूड मेन्यू व WhatsApp ऑर्डरिंग',
        title: 'Restaurant Ordering Demo — लाइव मेन्यू, कार्ट व WhatsApp बिलिंग',
        metricValue: '0% कमीशन',
        metricLabel: 'सीधा WhatsApp फूड ऑर्डर',
        timeframe: 'इंटरैक्टिव डेमो',
        image: AGENCY_MEDIA.portfolioEcommerce,
        imageAlt: 'रेस्टोरेंट ऑनलाइन मेन्यू और WhatsApp ऑर्डरिंग डेमो',
        summary:
          'रेस्टोरेंट व कैफ़े के लिए वेज बर्गर, पिज़्ज़ा, पनीर सैंडविच व कोल्ड कॉफ़ी का लाइव मेन्यू, तुरंत टोटल कैलकुलेशन और 1-क्लिक WhatsApp ऑर्डर।',
        challenge: 'थर्ड-पार्टी डिलीवरी ऐप्स को भारी कमीशन देने से छोटे कैफ़े और रेस्टोरेंट का मुनाफा कम हो रहा था।',
        solution: 'डायरेक्ट मेन्यू व WhatsApp ऑर्डर कार्ट पोर्टल (#/restaurant) बनाया गया।',
        deliverables: [
          'तुरंत आइटम ऐड/रिमूव और लाइव ₹ टोटल',
          'टेबल या डिलीवरी नोट के साथ WhatsApp ऑर्डर रसीद',
          'शून्य कमीशन डायरेक्ट रेस्टोरेंट चेकआउट',
        ],
        recommendedServiceId: 'whatsapp-business-setup',
        demoRoute: { page: 'restaurant' },
      },
      {
        id: 'clothing-ecommerce-saas',
        category: 'Web & E-Commerce',
        client: 'Clothing E-Commerce SaaS (प्रोटोटाइप)',
        industry: 'इन्वेंटरी व प्रोडक्ट SaaS डैशबोर्ड',
        title: 'Clothing E-Commerce SaaS — लाइव इन्वेंटरी और प्रोडक्ट डैशबोर्ड',
        metricValue: 'Live KPI',
        metricLabel: 'ऑनलाइन इन्वेंटरी मैनेजर',
        timeframe: 'SaaS प्रोटोटाइप',
        image: AGENCY_MEDIA.portfolioBrand,
        imageAlt: 'कपड़ा स्टोर ई-कॉमर्स प्रोडक्ट डैशबोर्ड प्रोटोटाइप',
        summary:
          'कपड़ों के शोरूम मालिकों के लिए प्रोडक्ट जोड़ने, हटाने, कैटेगरी फिल्टर करने और तुरंत स्टॉक काउंट देखने का सरल डैशबोर्ड।',
        challenge: 'नए स्टॉक और कीमतों को अपडेट करने के लिए हर बार डेवलपर पर निर्भर रहना पड़ता था।',
        solution: 'ब्राउज़र-आधारित सेल्फ-सर्विस प्रोडक्ट मैनेजर डैशबोर्ड (#/clothing-saas) तैयार किया।',
        deliverables: [
          'रियल-टाइम प्रोडक्ट काउंट और कैटेगरी ट्रैकिंग',
          '1-क्लिक नया प्रोडक्ट जोड़ें व डिलीट करें',
          'लोकल स्टोरेज सेफ प्रोटोटाइप परसिस्टेंस',
        ],
        recommendedServiceId: 'workflows-saas',
        demoRoute: { page: 'clothing-saas' },
      },
      {
        id: 'business-automation-crm',
        category: 'Automation & AI ChatBots',
        client: 'Shivay Automation CRM (लाइव डेमो)',
        industry: 'लीड ट्रैकिंग व सेल्स पाइपलाइन',
        title: 'Business Automation CRM — लीड कैप्चर, स्टेटस व कन्वर्जन डैशबोर्ड',
        metricValue: '100% ट्रैक',
        metricLabel: 'New → Contacted → Converted',
        timeframe: 'लाइव CRM डेमो',
        image: AGENCY_MEDIA.teamStrategy,
        imageAlt: 'बिज़नेस ऑटोमेशन CRM लीड मैनेजमेंट और स्टेटस ट्रैकर',
        summary:
          'ग्राहक पूछताछ जोड़ें, फॉलो-अप स्थिति (New / Contacted / Converted) बदलें, और लाइव लीड कन्वर्जन मेट्रिक्स व CSV एक्सपोर्ट देखें।',
        challenge: 'WhatsApp व कॉल से आने वाली लीड्स रजिस्टर या चैट में खो जाती थीं और फॉलो-अप समय पर नहीं हो पाता था।',
        solution: 'सरल Business Automation CRM डेमो (#/crm) बनाया गया जिसमें तुरंत लीड लॉगिंग और स्टेटस अपडेट शामिल है।',
        deliverables: [
          'लाइव Total Leads, New व Converted KPI कार्ड्स',
          'प्रति-लीड स्टेटस ड्रॉपडाउन व WhatsApp फॉलो-अप बटन',
          '1-क्लिक CSV एक्सपोर्ट और लोकल स्टोरेज सेव',
        ],
        recommendedServiceId: 'workflows-saas',
        demoRoute: { page: 'crm' },
      },
      {
        id: 'shivay-digital-widget-demo',
        category: 'Automation & AI ChatBots',
        client: 'Shivay Growth Studio (लाइव विजेट)',
        industry: 'वेबसाइट AI चैट विजेट',
        title: 'My Business Website — 1-लाइन फ्लोटिंग AI चैट विजेट डेमो',
        metricValue: '1-Line',
        metricLabel: 'हिंदी + English AI विजेट',
        timeframe: 'तुरंत एम्बेड',
        image: AGENCY_MEDIA.heroStudio,
        imageAlt: 'बिज़नेस वेबसाइट पर लाइव Shivay AI फ्लोटिंग चैट विजेट डेमो',
        summary:
          'किसी भी बिज़नेस वेबसाइट के कोने में जुड़ने वाला द्विभाषी AI चैट विजेट जो विज़िटर्स के कीमत, समय और सेवा के सवालों का तुरंत जवाब दे।',
        challenge: 'वेबसाइट विज़िटर ऑफिस समय के बाद कीमत या सेवा विवरण न मिलने पर बिना संपर्क किए लौट जाते हैं।',
        solution: 'इंटरैक्टिव फ्लोटिंग चैट विजेट सैंडबॉक्स (#/widget-demo) तैयार किया जिसे आप सीधे टेस्ट कर सकते हैं।',
        deliverables: [
          '1-लाइन स्क्रिप्ट एम्बेड आर्किटेक्चर',
          'हिंदी व English द्विभाषी स्मार्ट उत्तर',
          'लीड कैप्चर और WhatsApp हैंडऑफ',
        ],
        recommendedServiceId: 'social-media-management',
        demoRoute: { page: 'widget-demo' },
      },
      {
        id: 'bakeflow-saas-demo',
        category: 'Web & E-Commerce',
        client: 'BakeFlow SaaS (काशीपुर बेकरी प्रोटोटाइप)',
        industry: 'बेकरी ऑर्डर, स्टॉक व CRM',
        title: 'BakeFlow SaaS — केक ऑर्डर, स्टॉक टॉगल और WhatsApp बिलिंग सूट',
        metricValue: '₹799/माह',
        metricLabel: 'बेकरी SaaS मॉडल',
        timeframe: 'ऑर्डर + स्टॉक + CRM',
        image: AGENCY_MEDIA.portfolioEcommerce,
        imageAlt: 'BakeFlow SaaS ऑर्डर और स्टॉक प्रबंधन इंटरफेस',
        summary:
          'काउंटर बेकरी के लिए कस्टम केक नोट्स, लाइव स्टॉक ऑन/ऑफ टॉगल, दैनिक रेवेन्यू मीटर और तुरंत WhatsApp रसीद जनरेटर।',
        challenge: 'हाथ की पर्ची पर केक के फ्लेवर और पिकअप समय लिखने में गड़बड़ी और देरी होती थी।',
        solution: 'BakeFlow काउंटर डैशबोर्ड (#/bakeflow) जिसमें लाइव ऑर्डर एंट्री, स्टॉक स्विच और 1-क्लिक WhatsApp बिल शामिल है।',
        deliverables: [
          'लाइव कस्टम केक ऑर्डर एंट्री और काउंटर KPI',
          'मेन्यू आइटम इन-स्टॉक / आउट-ऑफ-स्टॉक टॉगल',
          '1-टैप WhatsApp तैयार-सूचना और बिल रसीद',
        ],
        recommendedServiceId: 'google-business-gbp',
        demoRoute: { page: 'bakeflow' },
      },
      {
        id: 'studio-video-reels',
        category: 'Daily Social Media Management',
        client: 'यश हेरिटेज क्लॉथ हाउस व स्थानीय ब्रांड्स',
        industry: 'रील्स, ब्रांडिंग व स्थानीय विज्ञापन',
        title: 'हाई-इम्पैक्ट Instagram रील्स व क्लिक-टू-WhatsApp लीड इंजन',
        metricValue: '3.4×',
        metricLabel: 'शोरूम वॉक-इन और DM',
        timeframe: '60 दिनों में',
        image: AGENCY_MEDIA.portfolioVideo,
        imageAlt: 'रील्स व वीडियो प्रोडक्शन स्टूडियो सेटअप',
        summary:
          'शोरूम उत्पाद रील्स, वायरल हुक स्क्रिप्टिंग और 15 किमी दायरे के Instagram विज्ञापनों से लगातार ग्राहक विज़िट और DM लीड्स।',
        challenge: 'साधारण फोटो पोस्ट पर स्थानीय ग्राहकों का जुड़ाव और बिक्री पूछताछ बहुत कम थी।',
        solution: 'साप्ताहिक 3 स्क्रिप्टेड रील्स, स्पष्ट कीमत कैप्शन और सीधे WhatsApp लीड विज्ञापन चलाए गए।',
        deliverables: [
          'स्क्रिप्ट, हुक व एडिटिंग सहित शॉर्ट-फॉर्म रील्स',
          'कस्टम पोस्ट, कैरोसेल और त्योहार ऑफ़र क्रिएटिव',
          '15 किमी लोकल दायरे में Meta क्लिक-टू-WhatsApp कैंपेन',
        ],
        recommendedServiceId: 'social-media-management',
      },
      {
        id: 'aurora-brand-content',
        category: 'Daily Content Creation',
        client: 'ऑरोरा ब्रांड स्टूडियो व कोचिंग पार्टनर्स',
        industry: 'ब्रांडिंग, ब्रोशर व AI अवतार',
        title: 'संपूर्ण ब्रांड किट, PDF कैटलॉग, ई-बुक और UGC विज्ञापन प्रणाली',
        metricValue: '4.1×',
        metricLabel: 'प्रोफाइल से लीड कन्वर्जन',
        timeframe: '45 दिनों में',
        image: AGENCY_MEDIA.portfolioBrand,
        imageAlt: 'ब्रांड डिजाइन और कंटेंट क्रिएशन लेआउट',
        summary:
          'लोगो सिस्टम, प्रिंट ब्रोशर, WhatsApp PDF कैटलॉग और AI अवतार एक्सप्लेनर वीडियो के साथ आधुनिक ब्रांड पहचान।',
        challenge: 'अव्यवस्थित ग्राफिक्स के कारण ऑनलाइन ग्राहकों के बीच ब्रांड की विश्वसनीयता कमजोर पड़ रही थी।',
        solution: 'एकीकृत ब्रांड गाइड, मोबाइल-रीडेबल PDF कैटलॉग और UGC एड क्रिएटिव पैक तैयार किया गया।',
        deliverables: [
          'लोगो, टाइपोग्राफी और प्रिंट ब्रोशर किट',
          'मोबाइल PDF प्रोडक्ट कैटलॉग',
          'UGC वीडियो एड और AI अवतार स्क्रिप्ट्स',
        ],
        recommendedServiceId: 'content-branding',
      },
      {
        id: 'global-logistics-automation',
        category: 'Performance Marketing (Google & Meta Ads)',
        client: 'ग्लोबल लॉजिस्टिक्स व क्षेत्रीय B2B डेस्क',
        industry: 'Google Ads, लीड फ़नल व ऑटो फॉलो-अप',
        title: 'Google व Meta परफॉर्मेंस एड्स + Google Sheet लीड सिंक',
        metricValue: '42 घंटे/सप्ताह',
        metricLabel: 'मैनुअल काम की बचत',
        timeframe: '4 हफ्तों में सेटअप',
        image: AGENCY_MEDIA.generatedStudio,
        imageAlt: 'परफॉर्मेंस एड्स और लीड ट्रैकिंग स्टूडियो डेस्क',
        summary:
          'वेबसाइट, Google Ads, WhatsApp और Google Sheets को जोड़कर ग्राहक पूछताछ की ऑटोमैटिक एंट्री और फॉलो-अप प्रणाली।',
        challenge: 'टीम हर हफ्ते 40+ घंटे एक जैसे सवालों के जवाब देने और डेटा कॉपी करने में खर्च कर रही थी।',
        solution: 'लक्षित एड लैंडिंग पेज, ऑटो-शीट लॉगिंग और तुरंत स्टाफ WhatsApp अलर्ट वर्कफ़्लो बनाया गया।',
        deliverables: [
          'Google Search व Meta Click-to-WhatsApp एड्स',
          'Google Sheet रीयल-टाइम लीड सिंक',
          'स्वचालित कोटेशन और फॉलो-अप संदेश',
        ],
        recommendedServiceId: 'performance-marketing',
      },
    ];
  }

  return [
    {
      id: 'shivay-live-voice-agent',
      category: 'Automation & AI ChatBots',
      client: 'Shivay Growth Studio (Live Voice AI)',
      industry: 'Gemini Live API · Voice + Automation',
      title: 'AI Live Agent — Real-Time Bilingual Voice & Task Automation Portal',
      metricValue: 'Live Voice',
      metricLabel: 'Voice + Order & Meeting Tools',
      timeframe: 'Gemini Live API',
      image: AGENCY_MEDIA.heroStudio,
      imageAlt: 'AI Live Voice and Automation Agent console',
      summary:
        'Speak naturally in Hindi, Hinglish, or English — the live AI voice agent checks real-time order statuses, schedules 15-min audit meetings, and answers pricing automatically.',
      challenge: 'Customers had to wait on hold or message repeatedly for order updates and meeting confirmations.',
      solution: 'Built a real-time Gemini Live API WebSocket voice agent (#/live-agent) with live function calling and instant audio responses.',
      deliverables: [
        'Low-latency 16kHz mic streaming & 24kHz voice playback',
        'Automated checkOrderStatus, scheduleMeeting & pricing tools',
        'Live conversation transcript & real-time tool execution log',
      ],
      recommendedServiceId: 'ai-chatbots-automation',
      demoRoute: { page: 'live-agent' },
    },
    {
      id: 'devidass-bakery-saas',
      category: 'Local SEO & Google Business',
      client: 'Devidass Confectionery & Bakers (Kashipur)',
      industry: 'Bakery SaaS & WhatsApp Catalog',
      title: 'Devidass Bakery — WhatsApp Catalog, Live Cart & 1-Tap Reorder SaaS',
      metricValue: '+210%',
      metricLabel: 'WhatsApp Cake Orders',
      timeframe: 'Live SaaS Portal',
      image: AGENCY_MEDIA.devidassBakeryBanner,
      imageAlt: 'Devidass Bakery WhatsApp catalog and online ordering storefront',
      summary:
        'A 21+ item mobile storefront for Patel Nagar, Kashipur with category filters, live cart builder, and 1-tap formatted WhatsApp order receipts.',
      challenge:
        'Customers had to call repeatedly for eggless cake rates and designs, slowing down counter operations during evening rush hours.',
      solution:
        'Built a dedicated interactive bakery storefront (#/bakery) with instant price totals, pickup/delivery mode, and WhatsApp order dispatch.',
      deliverables: [
        '21+ categorized bakery, cake, snack & party catalog items',
        'Live mobile cart with automated WhatsApp bill summary',
        'Counter order manager & occasion reminder templates',
      ],
      recommendedServiceId: 'google-business-gbp',
      demoRoute: { page: 'bakery' },
    },
    {
      id: 'shivay-clinic-ai',
      category: 'Automation & AI ChatBots',
      client: 'Shivay Care Clinic (Live SaaS Portal)',
      industry: 'Healthcare AI & Clinic Booking',
      title: 'Shivay Care Clinic — Bilingual AI Receptionist, Patient Panel & Booking SaaS',
      metricValue: '24/7 AI',
      metricLabel: 'Hindi + English Healthcare Bot',
      timeframe: 'Live SaaS Portal',
      image: AGENCY_MEDIA.clinicAiBanner,
      imageAlt: 'Shivay Care Clinic AI receptionist dashboard and patient appointment booking',
      summary:
        'Virtual clinic portal speaking Hindi and English, handling doctor schedules, department bookings, patient enquiry lookup, and staff approval workflows.',
      challenge:
        'Front-desk staff lost patient appointments during peak OPD hours and after clinic closing times.',
      solution:
        'Launched an interactive multi-department clinic portal (#/medical) with a bilingual AI assistant, patient lookup panel, and staff approval console.',
      deliverables: [
        'Bilingual Hindi & English AI medical receptionist',
        'Multi-department appointment form & Clinic Timetable',
        'Patient lookup panel & staff approval dashboard',
      ],
      recommendedServiceId: 'google-business-gbp',
      demoRoute: { page: 'medical' },
    },
    {
      id: 'shivay-gym-ai',
      category: 'Automation & AI ChatBots',
      client: 'Herculis Gym & Shivay Fitness AI',
      industry: 'Fitness AI & Membership SaaS',
      title: 'Herculis Gym & Shivay Gym AI — Plans, BMI, Timetable & Renewal SaaS',
      metricValue: '+38%',
      metricLabel: 'Member Renewal Rate',
      timeframe: 'Live SaaS Portal',
      image: AGENCY_MEDIA.gymAiBannerVertical,
      imageAlt: 'Herculis Gym & Shivay Gym AI membership dashboard (9:16)',
      summary:
        'Complete gym membership SaaS featuring Starter/Pro/Elite plans, 6 training programs, interactive BMI calculator, class timetable, member lookup, and WhatsApp renewal reminders.',
      challenge:
        'Paper attendance books hid upcoming membership expiries and trainers spent hours answering basic fee and diet questions.',
      solution:
        'Built the interactive Herculis & Shivay Gym portal (#/gym) uniting plans, BMI screening, digital admissions, AI assistant, and owner renewal dashboard.',
      deliverables: [
        '6 Training Programs, Weekly Timetable & BMI Calculator',
        'Digital gym admission & 10-digit member enquiry lookup',
        'Owner revenue KPIs & 1-click WhatsApp expiry reminders',
      ],
      recommendedServiceId: 'performance-marketing',
      demoRoute: { page: 'gym' },
    },
    {
      id: 'yash-cloth-house-web',
      category: 'Web & E-Commerce',
      client: 'Yash Cloth House (Kashipur)',
      industry: 'Retail Apparel & Online Fashion Store',
      title: 'Yash Cloth House — Online Fashion Store, Cart, Checkout & Admin Demo',
      metricValue: '12 Items',
      metricLabel: 'Interactive Store + Live Web',
      timeframe: 'Live Site + Store Demo',
      image: AGENCY_MEDIA.yashClothBannerVertical,
      imageAlt: 'Yash Cloth House live digital showroom and storefront website (9:16)',
      summary:
        'Complete e-commerce demo for Yash Cloth House (Kashipur) across Men, Women, Kids & Cotton Fabric with live cart, WhatsApp checkout, CSV order export, and Demo Admin (PIN 1234).',
      challenge:
        'Shoppers had to visit the store or call just to browse seasonal sarees, bridal collections, and menswear price ranges.',
      solution:
        'Paired the live Vercel storefront (yashcloth.vercel.app) with a full interactive cart, checkout, and admin store simulator (#/yash-cloth).',
      deliverables: [
        '12-product filterable apparel & cotton fabric catalog',
        'Interactive Cart, Delivery Checkout & WhatsApp order receipt',
        'Demo Admin panel (PIN 1234) + CSV Order Export',
      ],
      recommendedServiceId: 'high-speed-websites',
      demoRoute: { page: 'yash-cloth' },
      liveUrl: 'https://yashcloth.vercel.app/',
    },
    {
      id: 'restaurant-ordering-demo',
      category: 'Web & E-Commerce',
      client: 'Kashipur Cafe & Restaurant Demo',
      industry: 'Food Menu & WhatsApp Ordering',
      title: 'Restaurant Ordering Demo — Live Menu, Cart & 1-Click WhatsApp Order',
      metricValue: '0% Fee',
      metricLabel: 'Direct WhatsApp Orders',
      timeframe: 'Interactive Demo',
      image: AGENCY_MEDIA.portfolioEcommerce,
      imageAlt: 'Restaurant online menu and WhatsApp cart ordering portal',
      summary:
        'Fast food ordering storefront with Veg Burger, Pizza, Paneer Sandwich, and Cold Coffee—customers add items, see live ₹ totals, and send clean WhatsApp orders with zero app commission.',
      challenge:
        'Food delivery aggregators took 25–30% margin on every local repeat order.',
      solution:
        'Built an instant mobile menu & WhatsApp cart ordering portal (#/restaurant) for cafes and quick-service restaurants.',
      deliverables: [
        '1-tap menu item add/remove with live subtotal calculation',
        'Pickup/Delivery notes & clean formatted WhatsApp receipt',
        'Zero aggregator commission direct customer checkout',
      ],
      recommendedServiceId: 'whatsapp-business-setup',
      demoRoute: { page: 'restaurant' },
    },
    {
      id: 'clothing-ecommerce-saas',
      category: 'Web & E-Commerce',
      client: 'Clothing E-Commerce SaaS (Prototype)',
      industry: 'Inventory & Product Management SaaS',
      title: 'Clothing E-Commerce SaaS — Live Product Catalog & Inventory Console',
      metricValue: 'Live KPI',
      metricLabel: 'Self-Serve Inventory Manager',
      timeframe: 'SaaS Prototype',
      image: AGENCY_MEDIA.portfolioBrand,
      imageAlt: 'Clothing store SaaS inventory dashboard prototype',
      summary:
        'Clean retail inventory prototype where apparel owners add products, set INR prices, filter stock by category, and track live SKU counts directly in the browser.',
      challenge:
        'Store owners waited days for external developers just to add new seasonal arrivals or update prices.',
      solution:
        'Designed a self-serve Product Management SaaS console (#/clothing-saas) with instant SKU counters and category controls.',
      deliverables: [
        'Live SKU counter, category breakdown & search bar',
        'Add & delete apparel products with browser persistence',
        'Ready blueprint for full database & storefront sync',
      ],
      recommendedServiceId: 'workflows-saas',
      demoRoute: { page: 'clothing-saas' },
    },
    {
      id: 'business-automation-crm',
      category: 'Automation & AI ChatBots',
      client: 'Shivay Automation CRM (Live Demo)',
      industry: 'Lead Tracking & Sales Pipeline',
      title: 'Business Automation CRM — Lead Capture, Status Tracker & CSV Export',
      metricValue: '100% Sync',
      metricLabel: 'New → Contacted → Converted',
      timeframe: 'Live CRM Demo',
      image: AGENCY_MEDIA.teamStrategy,
      imageAlt: 'Business automation CRM lead management dashboard',
      summary:
        'Track every incoming business inquiry from New to Contacted to Converted with live pipeline KPIs, quick WhatsApp follow-up links, and 1-click CSV export.',
      challenge:
        'Inquiries arriving across WhatsApp chats and phone calls slipped through the cracks without structured follow-up tracking.',
      solution:
        'Built a lightweight Business Automation CRM (#/crm) with instant lead logging, stage selectors, and downloadable reports.',
      deliverables: [
        'Real-time Total Leads, New & Converted KPI scoreboard',
        'Per-lead status dropdown & direct WhatsApp follow-up button',
        '1-click CSV report download & local storage persistence',
      ],
      recommendedServiceId: 'workflows-saas',
      demoRoute: { page: 'crm' },
    },
    {
      id: 'shivay-digital-widget-demo',
      category: 'Automation & AI ChatBots',
      client: 'Shivay Growth Studio (Live Widget)',
      industry: 'Website AI Chat Widget',
      title: 'My Business Website — 1-Line Floating AI Chat Widget Demo',
      metricValue: '1-Line',
      metricLabel: 'Hindi + English AI Widget',
      timeframe: 'Instant Embed',
      image: AGENCY_MEDIA.heroStudio,
      imageAlt: 'Business website running the Shivay Digital floating AI chat widget',
      summary:
        'A plug-and-play bilingual (Hindi & English) floating AI chat widget embedded on any business website to answer pricing and booking questions 24/7.',
      challenge:
        'Website visitors leave without contacting sales when instant answers about pricing, location, or timelines are missing.',
      solution:
        'Built an interactive live website + floating widget sandbox (#/widget-demo) ready for immediate testing inside this app.',
      deliverables: [
        'Single-line floating chat widget architecture',
        'Bilingual Hindi, English & Hinglish response engine',
        'Instant lead capture & WhatsApp handoff flow',
      ],
      recommendedServiceId: 'social-media-management',
      demoRoute: { page: 'widget-demo' },
    },
    {
      id: 'bakeflow-saas-demo',
      category: 'Web & E-Commerce',
      client: 'BakeFlow SaaS (Kashipur Bakery Suite)',
      industry: 'Bakery Orders, Stock & CRM',
      title: 'BakeFlow SaaS — Cake Orders, Stock Toggle & WhatsApp Billing Suite',
      metricValue: '₹799/mo',
      metricLabel: 'Live Bakery SaaS Model',
      timeframe: 'Orders + Stock + CRM',
      image: AGENCY_MEDIA.portfolioEcommerce,
      imageAlt: 'BakeFlow SaaS order management and stock toggle interface',
      summary:
        'Counter bakery management suite featuring custom cake order logs, instant menu In-Stock/Sold-Out toggles, revenue KPIs, and WhatsApp billing.',
      challenge:
        'Manual counter notebooks made custom cake flavor notes, pickup times, and stock updates error-prone.',
      solution:
        'Created the interactive BakeFlow SaaS counter console (#/bakeflow) with live stock switches and 1-click WhatsApp customer receipts.',
      deliverables: [
        'Custom cake order entry & counter revenue KPIs',
        'Real-time menu In-Stock / Sold-Out toggle controls',
        '1-click WhatsApp order confirmation & ready alerts',
      ],
      recommendedServiceId: 'google-business-gbp',
      demoRoute: { page: 'bakeflow' },
    },
    {
      id: 'studio-video-reels',
      category: 'Daily Social Media Management',
      client: 'Yash Heritage Cloth House & Retail Brands',
      industry: 'Reels, Branding & Local Ads',
      title: 'High-Retention Instagram Reels & Click-to-WhatsApp Lead Engine',
      metricValue: '3.4×',
      metricLabel: 'Store Walk-ins & DMs',
      timeframe: 'Within 60 Days',
      image: AGENCY_MEDIA.portfolioVideo,
      imageAlt: 'Reels and short-form video production studio setup',
      summary:
        'In-store vertical product reels, scripted viral hooks, and 15km geo-targeted Instagram ads driving consistent showroom footfall and DMs.',
      challenge: 'Static catalog posts saw flat local reach and low buying intent from neighborhood audiences.',
      solution: 'Produced 3 scripted reels weekly with transparent pricing hooks and Click-to-WhatsApp ad routing.',
      deliverables: [
        'Scripted & edited short-form Reels with custom thumbnails',
        'Monthly branded carousel & festive offer creatives',
        '15km radius Meta Click-to-WhatsApp ad campaigns',
      ],
      recommendedServiceId: 'social-media-management',
    },
    {
      id: 'aurora-brand-content',
      category: 'Daily Content Creation',
      client: 'Aurora Brand Studio & Coaching Partners',
      industry: 'Brand Identity, Brochures & AI Avatars',
      title: 'Unified Brand Kit, WhatsApp PDF Catalogs & UGC Ad Creatives',
      metricValue: '4.1×',
      metricLabel: 'Profile-to-Lead Conversion',
      timeframe: 'Within 45 Days',
      image: AGENCY_MEDIA.portfolioBrand,
      imageAlt: 'Brand identity design and creative asset presentation',
      summary:
        'Complete visual brand kits, print-ready brochures, mobile-readable PDF product catalogs, and AI avatar explainer videos.',
      challenge: 'Inconsistent visuals across WhatsApp, print flyers, and social profiles weakened customer confidence.',
      solution: 'Built a cohesive brand identity kit paired with mobile PDF catalogs and high-clarity UGC ads.',
      deliverables: [
        'Logo system, typography hierarchy & print brochures',
        'WhatsApp-ready PDF product catalog',
        'UGC video ads & AI presenter scripts',
      ],
      recommendedServiceId: 'content-branding',
    },
    {
      id: 'global-logistics-automation',
      category: 'Performance Marketing (Google & Meta Ads)',
      client: 'Global Logistics Desk & Regional B2B Teams',
      industry: 'Google Ads, Funnels & Automated Follow-Ups',
      title: 'Google & Meta Performance Ads + Google Sheet Lead Sync',
      metricValue: '42 hrs/wk',
      metricLabel: 'Manual Intake Automated',
      timeframe: 'Deployed in 4 Weeks',
      image: AGENCY_MEDIA.generatedStudio,
      imageAlt: 'Studio desk running performance ads and automated lead capture pipelines',
      summary:
        'Connected Google Search Ads, Click-to-WhatsApp funnels, Google Sheets, and instant alerts so every lead is logged and followed up automatically.',
      challenge: 'Operations teams lost 40+ hours weekly answering repetitive FAQs and copying leads manually.',
      solution: 'Deployed high-intent ad landing flows wired directly into live spreadsheets and WhatsApp alert flows.',
      deliverables: [
        'Google Search & Meta Click-to-WhatsApp ad campaigns',
        'Real-time Google Sheet lead logging',
        'Automated email & WhatsApp follow-up sequences',
      ],
      recommendedServiceId: 'performance-marketing',
    },
  ];
}

export function getGalleryMedia(lang: Language): GalleryMedia[] {
  return [
    {
      id: 'gal-crest',
      category: 'Daily Content Creation',
      title: lang === 'hi' ? 'SHIVAY GROWTH STUDIO आधिकारिक लोगो' : 'SHIVAY GROWTH STUDIO Official Emblem',
      location: 'Kashipur, Uttarakhand',
      caption:
        lang === 'hi'
          ? 'त्रिशूल और अपवर्ड ग्रोथ एरो के साथ हमारा आधिकारिक स्टूडियो प्रतीक।'
          : 'Our official studio emblem pairing the Trishul crest with an upward growth trajectory.',
      src: AGENCY_MEDIA.officialLogoPng,
      alt: 'SHIVAY GROWTH STUDIO official emblem with Trishul and upward arrow',
      linkedPage: { page: 'about' },
      linkedLabel: lang === 'hi' ? 'हमारे बारे में पढ़ें →' : 'Read About Studio →',
    },
    {
      id: 'gal-studio',
      category: 'Performance Marketing (Google & Meta Ads)',
      title: lang === 'hi' ? 'डिजिटल रणनीति और एनालिटिक्स डेस्क' : 'Performance Ads & Analytics Desk',
      location: 'Kashipur Studio',
      caption:
        lang === 'hi'
          ? 'Google Ads, Meta एड्स और लोकल कैंपेन एनालिटिक्स की रणनीति योजना।'
          : 'Planning Google Search Ads, Meta Click-to-WhatsApp campaigns, and ROI dashboards.',
      src: AGENCY_MEDIA.heroStudio,
      alt: 'Shivay Digital Agency strategists collaborating on performance campaign architecture',
      linkedPage: { page: 'services', serviceId: 'performance-marketing' },
      linkedLabel: lang === 'hi' ? 'एड्स सेवाएं देखें →' : 'Explore Ads Services →',
    },
    {
      id: 'gal-web',
      category: 'Web & E-Commerce',
      title: lang === 'hi' ? 'ई-कॉमर्स और WhatsApp ऑर्डरिंग बिल्ड' : 'E-Commerce & WhatsApp Commerce Build',
      location: 'Web Engineering',
      caption:
        lang === 'hi'
          ? 'तेज़ मोबाइल वेबसाइट और WhatsApp कैटलॉग चेकआउट अनुभव।'
          : 'High-speed mobile storefront paired with frictionless WhatsApp checkout.',
      src: AGENCY_MEDIA.portfolioEcommerce,
      alt: 'Laptop displaying modern e-commerce storefront and WhatsApp integration',
      linkedPage: { page: 'bakery' },
      linkedLabel: lang === 'hi' ? 'बेकरी डेमो खोलें →' : 'Open Bakery Demo →',
    },
    {
      id: 'gal-reels',
      category: 'Daily Social Media Management',
      title: lang === 'hi' ? 'शॉर्ट-फॉर्म रील्स और वीडियो प्रोडक्शन' : 'Daily Reels & Social Video Production',
      location: 'Creative Production',
      caption:
        lang === 'hi'
          ? 'प्रोडक्ट शोकेस रील्स, स्क्रिप्टिंग और उच्च-कन्वर्जन एड शूट्स।'
          : 'Product-focused vertical Reels, hook scripting, and high-retention social campaigns.',
      src: AGENCY_MEDIA.portfolioVideo,
      alt: 'Video production setup for Instagram Reels and product showcases',
      linkedPage: { page: 'services', serviceId: 'social-media-management' },
      linkedLabel: lang === 'hi' ? 'सोशल मीडिया सेवाएं →' : 'Explore Reels Services →',
    },
    {
      id: 'gal-bp-1',
      category: 'Local SEO & Google Business',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · लोकल SEO' : 'Founder Planning Blueprint · Local SEO',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'Google Maps कीवर्ड और लोकल ग्रोथ स्ट्रक्चर की हस्तलिखित रूपरेखा।'
          : 'Original handwritten architecture mapping Local SEO and Google Maps lead workflows.',
      src: AGENCY_MEDIA.blueprintPage1,
      alt: 'Handwritten Shivay Growth Studio service planning blueprint page 1',
      linkedPage: { page: 'services', serviceId: 'google-business-gbp' },
      linkedLabel: lang === 'hi' ? 'लोकल SEO देखें →' : 'View Local SEO →',
    },
    {
      id: 'gal-bp-2',
      category: 'Daily Social Media Management',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · सोशल कैलेंडर' : 'Founder Planning Blueprint · Social Calendar',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'दैनिक सोशल मीडिया कैलेंडर और रील्स फ्रेमवर्क नोट्स।'
          : 'Detailed framework notes for daily social media Reels calendars and lead routing.',
      src: AGENCY_MEDIA.blueprintPage2,
      alt: 'Handwritten Shivay Growth Studio blueprint page 2',
      linkedPage: { page: 'about' },
      linkedLabel: lang === 'hi' ? 'स्टूडियो विज़न →' : 'Studio Vision →',
    },
    {
      id: 'gal-bp-3',
      category: 'Performance Marketing (Google & Meta Ads)',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · एड एनालिटिक्स' : 'Founder Planning Blueprint · Ads Reporting',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'क्लाइंट डिलीवरी मानक और मासिक एनालिटिक्स रिपोर्टिंग ब्लूप्रिंट।'
          : 'Client delivery standards and weekly Cost-Per-Lead reporting blueprint.',
      src: AGENCY_MEDIA.blueprintPage3,
      alt: 'Handwritten Shivay Growth Studio blueprint page 3',
      linkedPage: { page: 'blog' },
      linkedLabel: lang === 'hi' ? 'नॉलेज बेस पढ़ें →' : 'Read Knowledge Base →',
    },
    {
      id: 'gal-bp-4',
      category: 'Automation & AI ChatBots',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · AI ऑटोमेशन' : 'Founder Planning Blueprint · AI & Automation',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'स्थानीय व्यवसायों के लिए 24/7 लीड कैप्चर और AI ChatBot ऑटोमेशन नोट्स।'
          : '24/7 lead capture and AI ChatBot automation blueprint for local businesses.',
      src: AGENCY_MEDIA.blueprintPage4,
      alt: 'Handwritten Shivay Growth Studio blueprint page 4',
      linkedPage: { page: 'contact' },
      linkedLabel: lang === 'hi' ? 'संपर्क करें →' : 'Contact Studio →',
    },
  ];
}

export function getTestimonials(lang: Language): Testimonial[] {
  if (lang === 'hi') {
    return [
      {
        id: 't1',
        quote:
          'दैनिक Instagram रील्स और लोकल Meta/Google विज्ञापन शुरू करने के 60 दिनों के भीतर हमारी ग्राहक पूछताछ व लीड्स में 40% से अधिक की स्थायी बढ़ोतरी हुई।',
        author: 'यश विश्नोई',
        role: 'निदेशक',
        company: 'Yash Cloth House, काशीपुर',
        metric: 'लीड्स में 40%+ वृद्धि · 3.4× वॉक-इन',
        avatar: AGENCY_MEDIA.testimonialYash,
      },
      {
        id: 't2',
        quote:
          'Google Maps कीवर्ड और लोकल SEO सुधार से हमारे क्लीनिक की “Near Me” मैप रैंकिंग टॉप-3 में आ गई और मरीज़ों की डायरेक्ट बुकिंग 145% बढ़ गई।',
        author: 'डॉ. आर. के. शर्मा',
        role: 'मुख्य चिकित्सक',
        company: 'कुमाऊँ डेंटल एंड केयर, उत्तराखंड',
        metric: '+145% मैप कॉल्स व बुकिंग',
        avatar: AGENCY_MEDIA.testimonialSharma,
      },
      {
        id: 't3',
        quote:
          'पहले ग्राहक केक के दाम पूछने के लिए बार-बार कॉल करते थे। अब दैनिक सोशल मीडिया ऑफ़र और WhatsApp कैटलॉग से हर दिन सीधे कन्फर्म ऑर्डर आते हैं।',
        author: 'राजेश अग्रवाल',
        role: 'संस्थापक',
        company: 'Devidass Confectionery & Bakers, काशीपुर',
        metric: '+210% WhatsApp केक ऑर्डर्स',
      },
    ];
  }

  return [
    {
      id: 't1',
      quote:
        'Within 60 days of handing over our daily social media Reels and targeted local Google & Meta ads, qualified leads increased by 40%+ and showroom walk-ins more than tripled.',
      author: 'Yash Vishnoi',
      role: 'Director',
      company: 'Yash Cloth House, Kashipur',
      metric: 'Increased leads by 40%+ · 3.4× Walk-Ins',
      avatar: AGENCY_MEDIA.testimonialYash,
    },
    {
      id: 't2',
      quote:
        'Fixing our Google Business Profile categories and Local SEO pushed us into the Kashipur Top-3 map pack, driving +145% more verified patient calls and bookings.',
      author: 'Dr. R. K. Sharma',
      role: 'Lead Practitioner',
      company: 'Kumaon Dental & Care, Uttarakhand',
      metric: '+145% Map Calls & Bookings',
      avatar: AGENCY_MEDIA.testimonialSharma,
    },
    {
      id: 't3',
      quote:
        'Daily festive posts paired with Click-to-WhatsApp ordering transformed our evening counter rush—pre-booked custom cake orders jumped +210% without marketplace commissions.',
      author: 'Rajesh Agarwal',
      role: 'Founder',
      company: 'Devidass Confectionery & Bakers, Kashipur',
      metric: '+210% WhatsApp Cake Orders',
    },
  ];
}

export function getBlogArticles(lang: Language): BlogArticle[] {
  if (lang === 'hi') {
    return [
      {
        id: 'google-maps-kashipur-guide',
        topic: 'लोकल SEO · Google Maps',
        title: 'काशीपुर व छोटे शहरों के व्यवसाय Google Maps पर टॉप 3 में कैसे आएं?',
        author: 'अनुज विश्नोई',
        publishedLabel: 'दिसंबर 2026',
        readTime: '4 मिनट पठन',
        excerpt:
          'सही प्राइमरी कैटेगरी, कीवर्ड युक्त सर्विस लिस्ट, असली स्टोर फोटो और 1-टैप QR रिव्यू कार्ड से स्थानीय कॉल बढ़ाने की व्यावहारिक गाइड।',
        coverImage: AGENCY_MEDIA.generatedStorefront,
        coverAlt: 'स्थानीय व्यवसाय स्टोरफ्रंट और Google Maps दृश्यता',
        relatedServiceId: 'google-business-gbp',
        sections: [
          {
            heading: '1. प्राइमरी कैटेगरी और कीवर्ड का सही चुनाव',
            paragraphs: [
              'अधिकांश स्थानीय दुकानें Google Business Profile बनाते समय केवल एक सामान्य कैटेगरी चुनकर छोड़ देती हैं। उदाहरण के लिए, बेकरी को “Bakery” के साथ “Cake Shop” और “Confectionery Store” जैसी सटीक सेकेंडरी कैटेगरी भी जोड़नी चाहिए।',
            ],
          },
          {
            heading: '2. हर सर्विस और प्रोडक्ट को कीमत सहित जोड़ें',
            paragraphs: [
              'Google Search अब प्रोफाइल में दर्ज प्रोडक्ट्स व सेवाओं के नाम से लोकल सर्च मैच करता है। जब आप 10–15 मुख्य आइटम्स फोटो व कीमत सहित अपलोड करते हैं, तो “Near Me” सर्च में ऊपर आने की संभावना तुरंत बढ़ जाती है।',
            ],
          },
          {
            heading: '3. बिलिंग काउंटर पर 1-टैप रिव्यू QR स्टैंडी',
            paragraphs: [
              'संतुष्ट ग्राहक अक्सर रिव्यू देना भूल जाते हैं क्योंकि उन्हें खोजकर लिंक निकालना पड़ता है। काउंटर पर सीधा रिव्यू QR लगाने से हर हफ्ते 5–10 असली ग्राहक रिव्यू जुड़ते हैं।',
            ],
          },
        ],
      },
      {
        id: 'whatsapp-catalog-sales-playbook',
        topic: 'WhatsApp कॉमर्स',
        title: 'बिना भारी कमीशन के WhatsApp Business Catalog से दैनिक ऑर्डर कैसे लें?',
        author: 'अनुज विश्नोई',
        publishedLabel: 'नवंबर 2026',
        readTime: '3 मिनट पठन',
        excerpt:
          'थर्ड-पार्टी डिलीवरी ऐप्स को 25–30% कमीशन देने के बजाय अपने नियमित ग्राहकों को सीधे WhatsApp ऑर्डर लिंक पर लाएं।',
        coverImage: AGENCY_MEDIA.portfolioEcommerce,
        coverAlt: 'WhatsApp ई-कॉमर्स कैटलॉग और ऑर्डरिंग डेमो',
        relatedServiceId: 'performance-marketing',
        sections: [
          {
            heading: 'कमीशन बचाएं और सीधा ग्राहक डेटा रखें',
            paragraphs: [
              'जब ग्राहक सीधे आपके WhatsApp या मोबाइल कैटलॉग से ऑर्डर करता है, तो आपका मार्जिन सुरक्षित रहता है और आप त्योहारों पर सीधे ब्रॉडकास्ट/रिन्यूअल संदेश भेज सकते हैं।',
            ],
          },
          {
            heading: '30-सेकंड चेकआउट नियम',
            paragraphs: [
              'ग्राहक को कीमत, मात्रा और पिकअप/डिलीवरी चुनने के बाद एक प्री-फॉर्मेटेड WhatsApp बिल मिलना चाहिए ताकि एक टैप में ऑर्डर कन्फर्म हो जाए।',
            ],
          },
        ],
      },
      {
        id: 'reels-hooks-local-business',
        topic: 'रील्स और कंटेंट',
        title: 'स्थानीय दुकानों के लिए Instagram Reels: व्यूज़ नहीं, वॉक-इन ग्राहक कैसे लाएं?',
        author: 'Shivay Studio टीम',
        publishedLabel: 'नवंबर 2026',
        readTime: '4 मिनट पठन',
        excerpt:
          'पहले 3 सेकंड में शहर का नाम और स्पष्ट ग्राहक लाभ बताने वाले हुक्स का उपयोग करके स्थानीय रील्स को सेल्स में बदलें।',
        coverImage: AGENCY_MEDIA.portfolioVideo,
        coverAlt: 'इंस्टाग्राम रील्स और शॉर्ट वीडियो स्टूडियो',
        relatedServiceId: 'social-media-management',
        sections: [
          {
            heading: 'पहले 3 सेकंड में शहर और समस्या बताएं',
            paragraphs: [
              '“काशीपुर में सबसे बढ़िया वेडिंग लहंगा कलेक्शन ₹4,500 से शुरू” जैसा स्पष्ट हुक आपके लक्षित स्थानीय खरीदार को तुरंत रोक लेता है।',
            ],
          },
          {
            heading: 'हर रील का स्पष्ट Call-To-Action',
            paragraphs: [
              'रील के अंत में “दाम और उपलब्धता के लिए अभी WhatsApp करें” कहकर प्रोफाइल बायो में सीधा WhatsApp लिंक लगाएं।',
            ],
          },
        ],
      },
    ];
  }

  return [
    {
      id: 'google-maps-kashipur-guide',
      topic: 'Local SEO · Google Maps',
      title: 'How Local Businesses in Kashipur & Tier-2 Cities Rank Top 3 on Google Maps',
      author: 'Anuj Vishnoi',
      publishedLabel: 'December 2026',
      readTime: '4 min read',
      excerpt:
        'A practical checklist covering category precision, keyword service listings, authentic storefront photos, and 1-tap QR review standees.',
      coverImage: AGENCY_MEDIA.generatedStorefront,
      coverAlt: 'Modern local retail storefront and Google Maps visibility guide',
      relatedServiceId: 'google-business-gbp',
      sections: [
        {
          heading: '1. Match Primary & Secondary Categories to Buyer Intent',
          paragraphs: [
            'Most local shops set one broad category and forget their profile. A bakery should pair “Bakery” with “Cake Shop” and “Confectionery Store” so Google surfaces the listing across every specific intent.',
          ],
        },
        {
          heading: '2. Upload Your Top 10–15 Services & Products With INR Rates',
          paragraphs: [
            'Google Search matches “near me” queries directly against your listed services and product titles. Adding real prices builds instant buyer confidence before they call.',
          ],
        },
        {
          heading: '3. Countertop 1-Tap Google Review QR Standee',
          paragraphs: [
            'Happy walk-in customers rarely leave reviews if they have to search manually. Placing a direct QR standee at billing adds 5–10 authentic reviews every week.',
          ],
        },
      ],
    },
    {
      id: 'whatsapp-catalog-sales-playbook',
      topic: 'WhatsApp Commerce',
      title: 'Taking Daily Direct Orders on WhatsApp Without Paying 25% App Commissions',
      author: 'Anuj Vishnoi',
      publishedLabel: 'November 2026',
      readTime: '3 min read',
      excerpt:
        'How bakeries, retail stores, and clinics turn repeat customers onto a fast mobile catalog with 1-tap WhatsApp order receipts.',
      coverImage: AGENCY_MEDIA.portfolioEcommerce,
      coverAlt: 'WhatsApp e-commerce catalog and instant ordering interface',
      relatedServiceId: 'performance-marketing',
      sections: [
        {
          heading: 'Keep Your Margins & Own Customer Relationships',
          paragraphs: [
            'When customers order via your own mobile menu and WhatsApp link, you save marketplace commissions and keep direct contact for festival offers and occasion reminders.',
          ],
        },
        {
          heading: 'The 30-Second Checkout Rule',
          paragraphs: [
            'Let visitors pick items, see exact ₹ totals, choose pickup or delivery, and send a clean pre-formatted order message in a single tap.',
          ],
        },
      ],
    },
    {
      id: 'reels-hooks-local-business',
      topic: 'Reels & Local Ads',
      title: 'Instagram Reels for Local Businesses: Turning Views Into Real Store Walk-Ins',
      author: 'Shivay Studio Team',
      publishedLabel: 'November 2026',
      readTime: '4 min read',
      excerpt:
        'Why city-specific 3-second hooks, transparent price anchors, and Click-to-WhatsApp geo-targeting outperform generic viral dances.',
      coverImage: AGENCY_MEDIA.portfolioVideo,
      coverAlt: 'Short-form video and Instagram Reels production setup',
      relatedServiceId: 'social-media-management',
      sections: [
        {
          heading: 'Call Out Your City & Offer in the First 3 Seconds',
          paragraphs: [
            'Opening with “Kashipur’s newest bridal & festive collection starting ₹4,500” immediately filters for real local buyers rather than random out-of-state views.',
          ],
        },
        {
          heading: 'Pair Every Reel With Direct WhatsApp Routing',
          paragraphs: [
            'Always pair high-performing reels with a 15km radius Click-to-WhatsApp ad boost so local viewers can inquire with one tap.',
          ],
        },
      ],
    },
  ];
}

export function getLegalDocs(lang: Language) {
  if (lang === 'hi') {
    return {
      privacy: {
        id: 'privacy' as const,
        title: 'गोपनीयता नीति (Privacy Policy)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'Shivay Digital Marketing Agency केवल वही संपर्क विवरण एकत्र करती है जो आप परामर्श, फ्री ऑडिट या पूछताछ फॉर्म में स्वेच्छा से देते हैं।',
          'हम इस जानकारी का उपयोग केवल ऑडिट तैयार करने, प्रस्ताव भेजने और WhatsApp/ईमेल पर संवाद करने के लिए करते हैं। हम किसी तीसरे पक्ष को डेटा नहीं बेचते।',
          'डेटा से जुड़े किसी भी अनुरोध के लिए Shivay1021@gmail.com पर लिखें।',
        ],
      },
      terms: {
        id: 'terms' as const,
        title: 'सेवा की शर्तें (Terms of Service)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'हमारी सभी सेवाएं—सोशल मीडिया मैनेजमेंट, कंटेंट क्रिएशन, WhatsApp Business, Google बिज़नेस, वेब/ई-कॉमर्स, SEO, ऑटोमेशन और AI ChatBots—लिखित स्कोप और डिलीवरी समय-सीमा के अनुसार पूरी की जाती हैं।',
          'मासिक रिटेनर सेवाओं में कोई दीर्घकालिक लॉक-इन नहीं है और 15 दिन की पूर्व सूचना पर योजना बदली जा सकती है।',
        ],
      },
      cookies: {
        id: 'cookies' as const,
        title: 'कुकी नीति (Cookie Policy)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'यह वेबसाइट केवल आपकी चुनी हुई भाषा (English / हिंदी), थीम (Dark / Light), डिज़ाइन स्टाइल और आपके द्वारा जोड़े गए कस्टम डेमो वर्क को याद रखने के लिए स्थानीय ब्राउज़र स्टोरेज का उपयोग करती है।',
        ],
      },
      accessibility: {
        id: 'accessibility' as const,
        title: 'एक्सेसिबिलिटी विवरण (Accessibility)',
        updated: 'जनवरी 2026 से प्रभावी',
        body: [
          'Shivay Digital Marketing Agency सभी डिवाइस पर स्पष्ट कंट्रास्ट, कीबोर्ड नेविगेशन और मोबाइल पठनीयता बनाए रखने के लिए प्रतिबद्ध है।',
          'किसी भी सहायता के लिए Shivay1021@gmail.com या +91 92596 38078 पर संपर्क करें।',
        ],
      },
    };
  }

  return {
    privacy: {
      id: 'privacy' as const,
      title: 'Privacy Policy',
      updated: 'Effective January 2026',
      body: [
        'Shivay Digital Marketing Agency collects only the contact details you voluntarily submit through our consultation, free audit, and inquiry forms.',
        'We use this information strictly to prepare requested audits, deliver service proposals, and communicate regarding active projects. We never sell or broker client contact records.',
        'To inspect, update, or remove your inquiry data, write to Shivay1021@gmail.com.',
      ],
    },
    terms: {
      id: 'terms' as const,
      title: 'Terms of Service',
      updated: 'Effective January 2026',
      body: [
        'Agency engagements—spanning Social Media Management, Content Creation, WhatsApp Business, Google Business Profile, Web & E-Commerce, SEO, Automation, and AI ChatBots—follow written scope definitions.',
        'Monthly retainers carry no long-term lock-in contracts and can be adjusted with 15 days notice.',
      ],
    },
    cookies: {
      id: 'cookies' as const,
      title: 'Cookie Policy',
      updated: 'Effective January 2026',
      body: [
        'This site uses essential functional browser storage strictly to remember your selected language (English / Hindi), theme mode (Dark / Light), template preference, and custom demo entries.',
      ],
    },
    accessibility: {
      id: 'accessibility' as const,
      title: 'Accessibility Statement',
      updated: 'Effective January 2026',
      body: [
        'Shivay Digital Marketing Agency is committed to WCAG 2.1 AA legibility, keyboard-navigable controls, Android mobile responsiveness, and reduced-motion compliance.',
        'If you encounter any barrier while browsing, reach out at Shivay1021@gmail.com or +91 92596 38078.',
      ],
    },
  };
}

export function getApproachSteps(lang: Language) {
  if (lang === 'hi') {
    return [
      {
        num: '01',
        title: 'सुनें (Listen)',
        description:
          'आपका बिज़नेस मॉडल, ग्राहक लक्ष्य, बजट और मुख्य समस्याओं को विस्तार से समझना।',
      },
      {
        num: '02',
        title: 'प्लान और बिल्ड (Plan & Build)',
        description:
          'कम से कम और आसान स्टेप्स में तेज़ वेबसाइट, WhatsApp कैटलॉग और AI चैटबॉट तैयार करना।',
      },
      {
        num: '03',
        title: 'रिव्यू और लॉन्च (Review & Launch)',
        description:
          'मोबाइल पर टेस्ट करना, सुधार लागू करना और पूरे भरोसे के साथ लाइव लॉन्च करना।',
      },
    ];
  }
  if (lang === 'hing') {
    return [
      {
        num: '01',
        title: '01 Listen',
        description:
          'Aapka business model, target customers, budget aur real pain points ko samajhna.',
      },
      {
        num: '02',
        title: '02 Plan & Build',
        description:
          'Fast mobile website, WhatsApp catalog aur AI chatbot ko kam aur clear steps mein build karna.',
      },
      {
        num: '03',
        title: '03 Review & Launch',
        description:
          'Mobile par test karna, feedback refine karna aur confidence ke saath live launch karna.',
      },
    ];
  }
  return [
    {
      num: '01',
      title: 'Listen',
      description:
        'Understand your business model, audience goals, budget, and daily operational bottlenecks.',
    },
    {
      num: '02',
      title: 'Plan & Build',
      description:
        'Build a high-speed mobile website, WhatsApp catalog, and AI workflows with clean, usable steps.',
    },
    {
      num: '03',
      title: 'Review & Launch',
      description:
        'Test thoroughly on mobile, refine with your feedback, and launch cleanly for daily inquiries.',
    },
  ];
}

export function getFaqs(lang: Language) {
  if (lang === 'hi') {
    return [
      {
        q: 'क्या ये वेबसाइट और डेमो मोबाइल-फ्रेंडली होंगे?',
        a: 'हाँ, हर वेबसाइट और लाइव SaaS पोर्टल मोबाइल-फर्स्ट तरीके से बनाया जाता है और 2 सेकंड से कम समय में लोड होता है।',
      },
      {
        q: 'क्या वेबसाइट में WhatsApp पूछताछ बटन और UPI जुड़ सकता है?',
        a: 'जी हाँ। संपर्क फॉर्म, फ्लोटिंग WhatsApp चैट बटन, 1-क्लिक ऑर्डर रसीद और UPI लिंक शामिल किए जा सकते हैं।',
      },
      {
        q: 'क्या इस वेबसाइट का AI एजेंट सच में काम करता है?',
        a: 'हाँ! गैलरी में मौजूद "AI Live Agent" पोर्टल और फ्लोटिंग चैट असिस्टेंट असली Gemini AI वॉयस और ऑटोमेशन टूल्स से जुड़े हैं।',
      },
      {
        q: 'क्या फॉर्म से आने वाली पूछताछ सेव या Google Sheets में भेजी जा सकती है?',
        a: 'हाँ। स्मार्ट फॉर्म आपकी एंट्री Google Sheets वेबहुक, CSV और हमारे लाइव Business CRM डेमो में सेव करता है, साथ ही WhatsApp पर भी भेजता है।',
      },
      {
        q: 'क्या वेबसाइट की कीमतें स्थायी हैं?',
        a: '₹450 से ₹4,500+ तक दिए गए पैकेज प्रारंभिक और पारदर्शी संकेत हैं। आपके फीचर्स और स्कोप के अनुसार लिखित कोट दिया जाता है।',
      },
    ];
  }
  if (lang === 'hing') {
    return [
      {
        q: 'Kya ye websites mobile-friendly aur fast hongi?',
        a: 'Haan, har website aur interactive portal mobile-first design hota hai aur 2 seconds ke andar load hota hai.',
      },
      {
        q: 'Kya WhatsApp enquiry button aur UPI integration add ho sakta hai?',
        a: 'Ji haan! Smart form, floating WhatsApp chat widget, 1-click order receipt aur UPI payment links sab add ho sakte hain.',
      },
      {
        q: 'Kya AI Live Agent aur Chat Assistant sach mein live AI par chalte hain?',
        a: 'Haan! Hamara "AI Live Agent" aur Floating AI Assistant real Gemini AI backend se connected hain jo live voice aur automation tools chalate hain.',
      },
      {
        q: 'Kya contact form ki enquiries save ya Google Sheets mein sync hoti hain?',
        a: 'Haan! Smart contact form leads ko instant Google Sheets webhook, CSV aur local CRM mein sync karta hai aur 1-click WhatsApp dispatch deta hai.',
      },
      {
        q: 'Kya yeh pricing fixed hai?',
        a: '₹450 se ₹4,500+ wale plans indicative starting packages hain. Final quote aapke selected features aur scope par confirm hota hai.',
      },
    ];
  }
  return [
    {
      q: 'Will these websites and demos work cleanly on mobile phones?',
      a: 'Yes. Every site and interactive portal is built mobile-first with <2 second load times and 44px+ touch targets.',
    },
    {
      q: 'Can WhatsApp enquiry buttons and UPI checkout be included?',
      a: 'Yes. Contact forms, floating WhatsApp chat buttons, 1-click order receipts, and UPI checkout flows can all be wired in.',
    },
    {
      q: 'Is the AI Assistant live or a static mockup?',
      a: 'Our AI Live Voice Agent (#/live-agent) and Floating AI Chat connect directly to our live Gemini AI backend with real tool execution, while specialized niche sandboxes clearly indicate local demo behavior.',
    },
    {
      q: 'Can leads from the contact form be saved or synced to Google Sheets?',
      a: 'Yes. Our Smart Contact Form logs inquiries to Google Sheets CSV/webhook and formats a one-tap WhatsApp summary.',
    },
    {
      q: 'Are package prices fixed or indicative?',
      a: 'Listed packages from ₹450 to ₹4,500+ are indicative starting scopes. Final quotes are confirmed cleanly based on your exact pages, domain/hosting, and automation needs.',
    },
  ];
}

