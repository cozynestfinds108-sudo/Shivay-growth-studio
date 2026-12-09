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
  careOf: 'c/o Yash Cloth House',
  slogan: 'Digital Growth, Automated for Success',
  tagline: 'Innovative Growth Strategies',
  regionalOrigin: 'Kashipur, Uttarakhand 244713, India',
  email: 'Shivay1021@gmail.com',
  phone: '+91 92596 38078',
  phoneHref: 'tel:+919259638078',
  whatsappNumber: '919259638078',
  whatsappBusinessDisplay: '+91 92596 38078',
  whatsappSecondaryNumber: '917302451931',
  whatsappSecondaryDisplay: '+91 73024 51931',
  secondaryPhoneHref: 'tel:+917302451931',
  addressLine1: 'Anuj Vishnoi, c/o Yash Cloth House',
  addressLine2: 'Kashipur, Uttarakhand 244713, India',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Kashipur+Uttarakhand+244713+India',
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
};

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
        gallery: 'गैलरी',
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
        templateLabel: 'डिज़ाइन',
        templates: { growth: 'ग्रोथ', editorial: 'एडिटोरियल', swiss: 'स्विस' },
        studioLine: 'Shivay Growth Studio · काशीपुर, उत्तराखंड',
      },
      hero: {
        headline: 'Shivay डिजिटल एजेंसी',
        subheadline:
          'काशीपुर व पूरे भारत के व्यवसायों के लिए सोशल मीडिया, रील्स, WhatsApp Business, Google बिज़नेस, वेब ऐप्स और AI ChatBot ऑटोमेशन द्वारा लगातार ग्राहक लीड्स।',
        freeAuditBtn: 'फ्री ग्रोथ ऑडिट',
        contactUsBtn: 'संपर्क करें',
        whatsappBtn: 'WhatsApp चैट',
        exploreServicesBtn: 'सभी 8 सेवाएं देखें',
        viewPortfolioBtn: 'पोर्टफोलियो देखें',
        viewGalleryBtn: 'गैलरी',
        crestTitle: 'आधिकारिक पहचान · Shivay Growth Studio',
        crestSubtitle: 'मोबाइल-फर्स्ट वेबसाइट्स · 24/7 लीड कैप्चर · द्विभाषी सहायता',
      },
      common: {
        servicesEyebrow: 'सभी 8 मुख्य सेवाएं',
        servicesHeading: 'संपूर्ण डिजिटल ग्रोथ और ऑटोमेशन समाधान',
        exploreAllServices: 'सभी 8 सेवाएं विस्तार से देखें',
        viewServiceScope: 'सेवा विवरण देखें',
        inquireNow: 'अभी पूछताछ करें',
        requestProposal: 'प्रस्ताव मांगें',
        requestConsultation: 'परामर्श अनुरोध भेजें',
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
        pricingEyebrow: 'पारदर्शी पैकेज और कीमत',
        pricingHeading: 'स्पष्ट मासिक और प्रोजेक्ट पैकेज (बिना किसी छिपे शुल्क के)',
        whatsappGreeting:
          'नमस्ते Shivay Digital Marketing Agency, मैं अपने बिज़नेस के लिए डिजिटल ग्रोथ सेवाओं और फ्री ऑडिट के बारे में जानकारी चाहता/चाहती हूँ।',
      },
      footer: {
        contactHeading: 'संपर्क करें',
        pagesHeading: 'सभी पेजेस',
        legalHeading: 'कानूनी पेजेस',
        rights: '© 2026 Shivay Growth Studio. सर्वाधिकार सुरक्षित।',
        tagline: 'डिजिटल ग्रोथ, ऑटोमेशन द्वारा सफलता',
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

  return {
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      gallery: 'Gallery',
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
      templateLabel: 'Template',
      templates: { growth: 'Growth', editorial: 'Editorial', swiss: 'Swiss' },
      studioLine: 'Shivay Growth Studio · Kashipur, Uttarakhand',
    },
    hero: {
      headline: 'Shivay Digital Agency',
      subheadline:
        'Social Media Management, Content Creation, WhatsApp Business, Google Business Profile, Web & E-Commerce, SEO, Automation, and AI ChatBots built for daily customer leads.',
      freeAuditBtn: 'Free Growth Audit',
      contactUsBtn: 'Contact Us',
      whatsappBtn: 'WhatsApp Chat',
      exploreServicesBtn: 'Explore all 8 services',
      viewPortfolioBtn: 'View Portfolio',
      viewGalleryBtn: 'Gallery',
      crestTitle: 'Official Identity · Shivay Growth Studio',
      crestSubtitle: 'Mobile-First Websites · 24/7 Lead Capture · Bilingual Support',
    },
    common: {
      servicesEyebrow: 'All 8 Core Capabilities',
      servicesHeading: 'Full-Stack Digital Growth & Automation Systems',
      exploreAllServices: 'Explore all 8 services in detail',
      viewServiceScope: 'View Service Scope',
      inquireNow: 'Inquire Now',
      requestProposal: 'Request Proposal',
      requestConsultation: 'Send Consultation Request',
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
      pricingEyebrow: 'Transparent Pricing & Packages',
      pricingHeading: 'Clear Monthly & Project Packages Without Hidden Costs',
      whatsappGreeting:
        'Hello Shivay Digital Marketing Agency, I would like details about your digital growth services and a Free Audit for my business.',
    },
    footer: {
      contactHeading: 'Contact Us',
      pagesHeading: 'All Pages',
      legalHeading: 'Legal',
      rights: '© 2026 Shivay Growth Studio. All rights reserved.',
      tagline: 'Digital Growth, Automated for Success',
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
        id: 'social-media-management',
        index: '01',
        pillar: 'Social & Content',
        title: 'सोशल मीडिया मैनेजमेंट',
        tagline: 'पूरी कंटेंट कैलेंडर और रील्स सिस्टम',
        turnaround: '7 दिन में लाइव',
        startingPrice: '₹1,999/माह से',
        summary:
          'सोशल मीडिया पोस्ट, कैरोसेल, रील्स, शॉर्ट-फॉर्म वीडियो व विज्ञापन, स्क्रिप्ट, थंबनेल और मासिक प्रदर्शन रिपोर्ट ताकि हर पोस्ट ग्राहक पूछताछ में बदले।',
        problemSolved:
          'अनियमित पोस्टिंग, कम रीच और बिना स्क्रिप्ट के वीडियो से होने वाले समय व लीड के नुकसान को दूर करता है।',
        idealFor: 'लोकल व्यवसाय, D2C ब्रांड और B2B कंपनियाँ जो लगातार ऑनलाइन पहचान और लीड्स चाहती हैं।',
        deliverables: [
          'सोशल मीडिया पोस्ट, कैरोसेल, पोस्टर और बैनर डिजाइन',
          'रील्स, शॉर्ट-फॉर्म वीडियो, एड क्रिएटिव और वायरल हुक्स',
          'स्क्रिप्ट लेखन, कैप्शन, थंबनेल और मासिक कंटेंट कैलेंडर',
          'मासिक कंटेंट परफॉर्मेंस रिपोर्ट और एंगेजमेंट ट्रैकिंग',
        ],
        outcomes: [
          'हर हफ्ते नियमित, उच्च-गुणवत्ता वाली रील्स और पोस्ट्स का प्रकाशन',
          'ग्राहक के सवालों से सीधे DM और WhatsApp लीड्स',
          'मासिक डेटा रिपोर्ट के आधार पर स्पष्ट ग्रोथ निर्णय',
        ],
        relatedProjectId: 'studio-video-reels',
        featured: true,
      },
      {
        id: 'content-creation',
        index: '02',
        pillar: 'Social & Content',
        title: 'कंटेंट क्रिएशन स्टूडियो',
        tagline: 'लोगो, ब्रोशर, UGC वीडियो व AI अवतार',
        turnaround: '5–7 दिन',
        startingPrice: '₹999 से',
        summary:
          'ब्लॉग, आर्टिकल, लोगो, ब्रोशर, टेम्पलेट डिजाइन, UGC वीडियो व एड्स, ई-बुक, बिज़नेस कंटेंट राइटिंग, PDF, सर्टिफिकेट, AI अवतार और ऑनलाइन कोर्स क्रिएशन।',
        problemSolved: 'कमजोर ब्रांड प्रेजेंटेशन, बिखरे हुए डिजाइन और अधूरी मार्केटिंग सामग्री की समस्या को हल करता है।',
        idealFor: 'एजुकेटर्स, कोच, स्टार्टअप्स और व्यवसाय जिन्हें प्रोफेशनल ब्रांड एसेट्स चाहिए।',
        deliverables: [
          'ब्लॉग, आर्टिकल और बिज़नेस कंटेंट राइटिंग',
          'लोगो, ब्रोशर, ग्राफिक व टेम्पलेट डिजाइन, PDF व सर्टिफिकेट',
          'UGC वीडियो व विज्ञापन, AI अवतार और ई-बुक क्रिएशन',
          'ऑनलाइन कोर्स क्रिएशन और मासिक एनालिटिक्स रिपोर्ट्स',
        ],
        outcomes: [
          'वेबसाइट, सोशल मीडिया और सेल्स डेक में एकसमान प्रीमियम ब्रांड पहचान',
          'डिजिटल प्रोडक्ट्स, कोर्स और लीड मैग्नेट से तेज़ ग्राहक भरोसा',
        ],
        relatedProjectId: 'aurora-brand-content',
      },
      {
        id: 'whatsapp-business-setup',
        index: '03',
        pillar: 'WhatsApp & Google',
        title: 'WhatsApp बिज़नेस सेटअप',
        tagline: 'आधिकारिक कैटलॉग व त्वरित उत्तर प्रणाली',
        turnaround: '48 घंटे',
        startingPrice: '₹450 एकमुश्त',
        summary:
          'प्रोफेशनल WhatsApp Business अकाउंट, प्रोडक्ट व सर्विस कैटलॉग, ग्रीटिंग मैसेज, क्विक रिप्लाई और ग्राहक पूछताछ लेबलिंग का पूरा सेटअप।',
        problemSolved: 'WhatsApp पर बिखरी चैट, देर से मिलने वाले जवाब और छूटने वाले कस्टमर ऑर्डर को व्यवस्थित करता है।',
        idealFor: 'रिटेल दुकानें, क्लीनिक, रियल एस्टेट, कोचिंग और सर्विस व्यवसायों के लिए अनिवार्य।',
        deliverables: [
          'सत्यापित प्रोफाइल, बिज़नेस डिस्क्रिप्शन और लिंक कनेक्टिविटी',
          'फोटो व कीमत सहित प्रोडक्ट और सर्विस कैटलॉग सेटअप',
          'ऑटो-ग्रीटिंग, अवे मैसेज और 1-टैप क्विक रिप्लाई टेम्पलेट',
          'ग्राहक लीड लेबलिंग और सीधा WhatsApp कैटलॉग लिंक',
        ],
        outcomes: [
          'ग्राहक 30 सेकंड के भीतर आपकी सेवाएं और कीमतें WhatsApp पर देख सकते हैं',
          '24 घंटे तेज़ और प्रोफेशनल प्रारंभिक प्रतिक्रिया',
        ],
        relatedProjectId: 'devidass-bakery-saas',
      },
      {
        id: 'google-business-account',
        index: '04',
        pillar: 'WhatsApp & Google',
        title: 'Google बिज़नेस अकाउंट (GBP)',
        tagline: 'लोकल मैप सर्च में शीर्ष दृश्यता',
        turnaround: '5–10 दिन',
        startingPrice: '₹750 से',
        summary:
          'Google Maps व Search पर आपके बिज़नेस का पूरा सेटअप, कैटेगरी ऑप्टिमाइजेशन, सर्विस लिस्टिंग, फोटो अपलोड और कस्टमर रिव्यू स्ट्रेटेजी।',
        problemSolved: 'गूगल मैप्स और लोकल सर्च में बिज़नेस न दिखने के कारण ग्राहकों का प्रतिस्पर्धियों के पास जाना रोकता है।',
        idealFor: 'सभी लोकल व्यवसाय, ऑफिस, शोरूम, क्लीनिक और सेवा केंद्र।',
        deliverables: [
          'प्रोफाइल वेरिफिकेशन सुधार व सही कैटेगरी चयन',
          'स्थानीय कीवर्ड्स के साथ सर्विस व प्रोडक्ट लिस्टिंग',
          'रिव्यू बढ़ाने के लिए 1-टैप Google Review QR स्टैंडी डिज़ाइन',
          'साप्ताहिक Google पोस्ट्स व कॉल/मैप विज़िट रिपोर्ट',
        ],
        outcomes: [
          '“Near Me” सर्च पर अधिक डायरेक्ट फोन कॉल्स और मैप डायरेक्शन',
          'सत्यापित रिव्यू से तुरंत ग्राहक भरोसा',
        ],
        relatedProjectId: 'shivay-clinic-ai',
      },
      {
        id: 'web-agency-services',
        index: '05',
        pillar: 'Web & SEO',
        title: 'वेबसाइट और ई-कॉमर्स विकास',
        tagline: 'तेज़ मोबाइल-फर्स्ट वेबसाइट्स व WhatsApp चेकआउट',
        turnaround: '7–14 दिन',
        startingPrice: '₹3,500 से',
        summary:
          'मोबाइल-फर्स्ट बिज़नेस वेबसाइट, प्रोडक्ट कैटलॉग, ऑनलाइन बुकिंग पोर्टल और सीधे WhatsApp/UPI ऑर्डर वाले आधुनिक वेब एप्लिकेशन।',
        problemSolved: 'धीमी, पुरानी या बिना मोबाइल-फ्रेंडली वेबसाइट से ग्राहकों के लौट जाने की समस्या समाप्त करता है।',
        idealFor: 'बेकरी, रिटेल ब्रांड, क्लीनिक, जिम, इंस्टीट्यूट और B2B कंपनियाँ।',
        deliverables: [
          'रेस्पॉन्सिव मोबाइल + डेस्कटॉप कस्टम UI डिज़ाइन',
          'द्विभाषी (English + हिंदी) सहायता विकल्प',
          'सीधा WhatsApp ऑर्डर कार्ट और लीड कैप्चर फॉर्म',
          'SSL, कस्टम डोमेन व तेज़ स्पीड ऑप्टिमाइजेशन',
        ],
        outcomes: [
          '24/7 लाइव डिजिटल शोरूम जो विज़िटर को ग्राहक में बदले',
          'Google सर्च और विज्ञापनों के लिए तैयार संरचना',
        ],
        relatedProjectId: 'bakeflow-saas-demo',
        featured: true,
      },
      {
        id: 'seo-lead-generation',
        index: '06',
        pillar: 'Web & SEO',
        title: 'On-Page SEO व लीड जनरेशन',
        tagline: 'Google सर्च रैंकिंग व लक्षित Meta/Google Ads',
        turnaround: '3–7 दिन सेटअप',
        startingPrice: '₹2,499/माह से',
        summary:
          'टेक्निकल On-Page SEO, लोकल कीवर्ड रैंकिंग और उच्च-ROI Meta व Google लीड जनरेशन विज्ञापन।',
        problemSolved: 'गलत टारगेटिंग में विज्ञापन बजट बर्बाद होने और कम क्वालिटी पूछताछ की समस्या को रोकता है।',
        idealFor: 'क्लीनिक, रियल एस्टेट, कोचिंग, शोरूम और B2B व्यवसाय।',
        deliverables: [
          'कीवर्ड रिसर्च, मेटा टैग्स और On-Page SEO सुधार',
          '15 किमी लोकल दायरे में Click-to-WhatsApp Meta विज्ञापन',
          'डेडिकेटेड लैंडिंग पेज व कन्वर्जन ट्रैकिंग',
          'साप्ताहिक कॉस्ट-पर-लीड (CPL) रिपोर्ट',
        ],
        outcomes: [
          'बर्बाद क्लिक कम करके सीधे खरीदने वाले ग्राहकों से संपर्क',
          'हर महीने लगातार आने वाली ऑर्गेनिक व पेड लीड्स',
        ],
        relatedProjectId: 'shivay-gym-ai',
      },
      {
        id: 'automation-workflows',
        index: '07',
        pillar: 'Automation & AI',
        title: 'बिज़नेस ऑटोमेशन वर्कफ़्लो',
        tagline: 'स्वचालित बिलिंग, रिन्यूअल रिमाइंडर व CRM सिंक',
        turnaround: '5–10 दिन',
        startingPrice: '₹3,999 से',
        summary:
          'वेबसाइट फॉर्म, Google Sheets, WhatsApp रिमाइंडर्स और इनवॉइसिंग को आपस में जोड़कर मैनुअल काम बचाना।',
        problemSolved: 'हाथ से रजिस्टर भरने और समय पर रिन्यूअल या फॉलो-अप न हो पाने की समस्या दूर करता है।',
        idealFor: 'जिम, क्लीनिक, बेकरी, कोचिंग और डिस्ट्रीब्यूशन टीमें।',
        deliverables: [
          'लीड का तुरंत Google Sheet व WhatsApp पर अलर्ट',
          'मेंबरशिप एक्सपायरी व अपॉइंटमेंट रिमाइंडर सिस्टम',
          '1-क्लिक WhatsApp बिल रसीद और कोटेशन जनरेटर',
          'आसान स्टाफ और एडमिन डैशबोर्ड',
        ],
        outcomes: [
          'हर सप्ताह 20–40 घंटे के मैनुअल एडमिन कार्य की बचत',
          'समय पर फॉलो-अप से रिपीट सेल्स में 30%+ बढ़ोतरी',
        ],
        relatedProjectId: 'global-logistics-automation',
      },
      {
        id: 'personal-chatbot-messaging',
        index: '08',
        pillar: 'Automation & AI',
        title: 'पर्सनल व बिज़नेस AI ChatBots',
        tagline: '24/7 हिंदी/अंग्रेज़ी AI रिसेप्शनिस्ट और लीड बॉट',
        turnaround: '5–7 दिन',
        startingPrice: '₹2,999 से',
        summary:
          'वेबसाइट और WhatsApp के लिए कस्टम AI ChatBot जो आपके दाम, समय और सेवाओं के आधार पर 24/7 हिंदी व अंग्रेज़ी में बात करे।',
        problemSolved: 'रात में या व्यस्त समय में आने वाले ग्राहकों के सवालों का जवाब न मिलने से होने वाले नुकसान को रोकता है।',
        idealFor: 'क्लीनिक, जिम, बेकरी, रियल एस्टेट और एजुकेशन संस्थान।',
        deliverables: [
          'आपके बिज़नेस के दाम, मेन्यू व FAQ पर प्रशिक्षित AI बॉट',
          '1-लाइन वेबसाइट फ्लोटिंग चैट विजेट एम्बेड',
          'हिंदी, English व हिंग्लिश में स्मार्ट बातचीत',
          'ग्राहक का नाम-नंबर लेकर एडमिन को भेजना',
        ],
        outcomes: [
          '3 सेकंड में 24×7 सटीक ग्राहक उत्तर',
          'प्री-क्वालिफाइड ग्राहक लीड्स सीधे आपके WhatsApp पर',
        ],
        relatedProjectId: 'shivay-digital-widget-demo',
      },
    ];
  }

  return [
    {
      id: 'social-media-management',
      index: '01',
      pillar: 'Social & Content',
      title: 'Social Media Management',
      tagline: 'Full Content Calendar & Reels Production System',
      turnaround: '7-Day Launch',
      startingPrice: 'From ₹1,999/mo',
      summary:
        'Social posts, carousels, Instagram Reels, short-form ad creatives, hook scripts, thumbnails, and monthly analytics reports engineered to generate inquiries.',
      problemSolved:
        'Eliminates inconsistent posting, low local reach, and unscripted videos that fail to convert viewers into inquiries.',
      idealFor: 'Local retail stores, D2C brands, showrooms, clinics, and B2B companies.',
      deliverables: [
        '12–16 branded posts, carousels, posters & promotional banners monthly',
        '8–12 short-form Reels with hook scripts, editing & captions',
        'Bio funnel optimization with direct WhatsApp inquiry links',
        'Monthly content performance & lead tracking report',
      ],
      outcomes: [
        'Consistent weekly publishing of high-retention Reels and carousels',
        'Direct DM and WhatsApp inquiries tied to high-intent local content',
        'Clear monthly ROI visibility based on actual reach & leads',
      ],
      relatedProjectId: 'studio-video-reels',
      featured: true,
    },
    {
      id: 'content-creation',
      index: '02',
      pillar: 'Social & Content',
      title: 'Content Creation Studio',
      tagline: 'Logos, Brochures, UGC Video & AI Avatars',
      turnaround: '5–7 Days',
      startingPrice: 'From ₹999',
      summary:
        'Blogs, articles, logos, brochures, template kits, UGC ad videos, e-books, business copywriting, PDF catalogs, certificates, AI avatars, and online course assets.',
      problemSolved:
        'Fixes disjointed visual templates and incomplete marketing collateral that hurt buyer trust.',
      idealFor: 'Educators, coaches, startups, and retail brands wanting cohesive brand collateral.',
      deliverables: [
        'Logo design, color typography system & print-ready brochures',
        'Shareable WhatsApp PDF product catalogs & price sheets',
        'UGC video ads, AI presenter explainers & e-book design',
        'Certificates, course kits & high-converting website copywriting',
      ],
      outcomes: [
        'Unified, trustworthy brand presentation across web, social & print',
        'Faster buyer trust through clear product photography and pricing sheets',
      ],
      relatedProjectId: 'aurora-brand-content',
    },
    {
      id: 'whatsapp-business-setup',
      index: '03',
      pillar: 'WhatsApp & Google',
      title: 'WhatsApp Business Setup',
      tagline: 'Verified Catalog, Auto-Greetings & Quick Replies',
      turnaround: '48 Hours',
      startingPrice: '₹450 One-Time',
      summary:
        'Complete WhatsApp Business profile setup with photo-first product & service catalogs, auto-greeting messages, quick replies, and customer lead labels.',
      problemSolved:
        'Organizes scattered customer chats, stops delayed pricing replies, and prevents lost counter orders.',
      idealFor: 'Bakeries, clothing stores, clinics, real estate, coaching, and service desks.',
      deliverables: [
        'Verified profile setup with timings, address & map link',
        'Complete product/service catalog with photos and clear INR rates',
        'Automated greeting, away messages & 1-tap quick-reply templates',
        'Customer lead labels (New / Pending / Completed) & QR counter poster',
      ],
      outcomes: [
        'Customers browse services and pricing inside WhatsApp in 30 seconds',
        'Professional 24-hour instant acknowledgment for every message',
      ],
      relatedProjectId: 'devidass-bakery-saas',
    },
    {
      id: 'google-business-account',
      index: '04',
      pillar: 'WhatsApp & Google',
      title: 'Google Business Account (GBP)',
      tagline: 'Top-3 Local Google Maps & Search Visibility',
      turnaround: '5–10 Days',
      startingPrice: 'From ₹750',
      summary:
        'End-to-end Google Maps & Search optimization: accurate categories, keyword service listings, storefront photos, and 1-tap customer review strategy.',
      problemSolved:
        'Stops local "near me" buyers from calling competitors simply because your business listing is unoptimized.',
      idealFor: 'Shops, clinics, restaurants, gyms, salons, and local offices.',
      deliverables: [
        'Profile verification fixes & primary/secondary category alignment',
        'Local keyword-rich service & product catalog uploads',
        '1-tap Google Review QR counter standee artwork',
        'Weekly Google Updates & monthly call/direction analytics',
      ],
      outcomes: [
        'Higher direct phone calls and “Get Directions” taps from Google Maps',
        'Stronger neighborhood credibility powered by verified reviews',
      ],
      relatedProjectId: 'shivay-clinic-ai',
    },
    {
      id: 'web-agency-services',
      index: '05',
      pillar: 'Web & SEO',
      title: 'Web & E-Commerce Services',
      tagline: 'Fast Mobile-First Websites & WhatsApp Checkout',
      turnaround: '7–14 Days',
      startingPrice: 'From ₹3,500',
      summary:
        'High-speed mobile-first websites, digital catalogs, appointment booking portals, and e-commerce storefronts wired directly to WhatsApp & UPI.',
      problemSolved:
        'Replaces slow, dated, or missing websites that cost you customer trust on mobile searches.',
      idealFor: 'Bakeries, showrooms, clinics, gyms, institutes, and regional B2B suppliers.',
      deliverables: [
        'Responsive custom web & mobile UI loading under 2 seconds',
        'Bilingual (English + Hindi) language support',
        'Interactive WhatsApp order cart & validated lead capture forms',
        'Custom domain, SSL security & clean technical SEO structure',
      ],
      outcomes: [
        '24/7 digital storefront converting search & social traffic into leads',
        'Clean foundation built for Google ranking and paid ad landing pages',
      ],
      relatedProjectId: 'bakeflow-saas-demo',
      featured: true,
    },
    {
      id: 'seo-lead-generation',
      index: '06',
      pillar: 'Web & SEO',
      title: 'On-Page SEO & Lead Gen',
      tagline: 'Organic Rankings + Targeted Meta & Google Ads',
      turnaround: '3–7 Days Setup',
      startingPrice: 'From ₹2,499/mo',
      summary:
        'Technical On-Page SEO, local search optimization, and geo-targeted Click-to-WhatsApp Meta & Google Ads built around qualified cost-per-lead.',
      problemSolved:
        'Stops wasted ad spend on generic "Boost Post" clicks that never turn into paying customers.',
      idealFor: 'Clinics, real estate, coaching institutes, gyms, and regional dealers.',
      deliverables: [
        'Local keyword research, metadata optimization & On-Page SEO fixes',
        '15km geo-fenced Click-to-WhatsApp & Lead Form ad campaigns',
        'Dedicated landing pages + pixel conversion tracking',
        'Weekly cost-per-lead (CPL) & ROI summary report',
      ],
      outcomes: [
        'Predictable weekly pipeline of qualified local inquiries',
        'Lower cost per inquiry by filtering out non-buyer clicks',
      ],
      relatedProjectId: 'shivay-gym-ai',
    },
    {
      id: 'automation-workflows',
      index: '07',
      pillar: 'Automation & AI',
      title: 'Automation Workflows & SaaS',
      tagline: 'Automated Billing, Renewal Reminders & CRM Sync',
      turnaround: '5–10 Days',
      startingPrice: 'From ₹3,999',
      summary:
        'Connect forms, Google Sheets, WhatsApp billing receipts, and membership renewal alerts so manual data entry and missed follow-ups disappear.',
      problemSolved:
        'Eliminates paper registers, missed membership renewals, and hours of manual WhatsApp follow-up.',
      idealFor: 'Gyms, clinics, bakeries, coaching centers, and B2B distribution teams.',
      deliverables: [
        'Instant lead sync from website/ads to Google Sheets & WhatsApp',
        'Membership expiry, appointment & payment reminder workflows',
        '1-click WhatsApp order receipts & quote generators',
        'Clean operator & owner revenue dashboard',
      ],
      outcomes: [
        'Saves 20–40+ hours weekly on repetitive manual admin tasks',
        'Lifts repeat customer renewals by 25–40% via timely reminders',
      ],
      relatedProjectId: 'global-logistics-automation',
    },
    {
      id: 'personal-chatbot-messaging',
      index: '08',
      pillar: 'Automation & AI',
      title: 'Personal & Business AI ChatBots',
      tagline: '24/7 Bilingual AI Receptionist & Lead Qualification',
      turnaround: '5–7 Days',
      startingPrice: 'From ₹2,999',
      summary:
        'Custom AI ChatBots for websites and WhatsApp trained on your pricing, menu, timings, and FAQs—answering in English, Hindi, and Hinglish 24/7.',
      problemSolved:
        'Stops losing after-hours prospects who message for prices or timings and leave when nobody replies.',
      idealFor: 'Clinics, gyms, bakeries, real estate, and educational institutes.',
      deliverables: [
        'Custom knowledge base trained on your menu, pricing & FAQs',
        'Single-line website floating chat widget (widget.js)',
        'Fluent English, Hindi & Hinglish conversational responses',
        'Automatic lead capture (Name, Phone, Need) routed to WhatsApp',
      ],
      outcomes: [
        'Under-3-second automated response rate 24/7, 365 days a year',
        'Pre-qualified customer inquiries delivered straight to your team',
      ],
      relatedProjectId: 'shivay-digital-widget-demo',
    },
  ];
}

export function getPricingPackages(lang: Language): PricingPackage[] {
  if (lang === 'hi') {
    return [
      {
        id: 'starter-local',
        name: 'लोकल प्रेज़ेंस स्टार्टर',
        audience: 'दुकानें, क्लीनिक, सैलून और स्थानीय सेवाएं',
        price: '₹450',
        billing: '/ माह (या ₹450 सेटअप)',
        turnaround: '5 दिन में लाइव',
        features: [
          'पूर्ण Google बिज़नेस प्रोफाइल (Maps SEO) ऑप्टिमाइजेशन',
          'WhatsApp बिज़नेस कैटलॉग और ऑटो-ग्रीटिंग सेटअप',
          'मासिक 8 ब्रांडेड सोशल पोस्ट व त्योहार बैनर',
          'प्रिंट-रेडी Google रिव्यू QR स्टैंडी डिज़ाइन',
        ],
        ctaLabel: 'स्टार्टर प्लान चुनें',
      },
      {
        id: 'growth-reels',
        name: 'ग्रोथ और रील्स इंजन',
        audience: 'बेकरी, शोरूम, जिम और सक्रिय ब्रांड्स',
        price: '₹1,999',
        billing: '/ माह',
        turnaround: '7 दिन में लॉन्च',
        recommended: true,
        features: [
          '12 कस्टम पोस्ट + 10 स्क्रिप्टेड व एडिटेड रील्स हर माह',
          'Google Maps सक्रिय प्रबंधन और साप्ताहिक अपडेट्स',
          'क्लिक-टू-WhatsApp Instagram/Facebook विज्ञापन संचालन',
          'PDF डिजिटल कैटलॉग और द्वि-साप्ताहिक ROI रिपोर्ट',
        ],
        ctaLabel: 'ग्रोथ इंजन शुरू करें',
      },
      {
        id: 'web-automation',
        name: 'वेबसाइट + AI ऑटोमेशन सूट',
        audience: 'वे व्यवसाय जो 24/7 ऑनलाइन ऑर्डर व बॉट चाहते हैं',
        price: '₹4,500',
        billing: 'प्रोजेक्ट (पूर्ण डिलीवरी)',
        turnaround: '10–14 दिन',
        features: [
          'कस्टम रेस्पॉन्सिव वेबसाइट या WhatsApp ई-कॉमर्स स्टोर',
          'द्विभाषी (English + हिंदी) सपोर्ट व On-Page SEO',
          '24/7 AI ChatBot (दाम, सेवाएं व लीड कैप्चर सहित)',
          'Google Sheets लीड सिंक और 30 दिन मुफ्त सपोर्ट',
        ],
        ctaLabel: 'वेब व AI सूट बनवाएं',
      },
    ];
  }

  return [
    {
      id: 'starter-local',
      name: 'Local Presence Starter',
      audience: 'Retail shops, clinics, salons & local services',
      price: '₹450',
      billing: '/ month (or ₹450 setup)',
      turnaround: 'Live in 5 Days',
      features: [
        'Full Google Business Profile (Maps SEO) optimization',
        'WhatsApp Business catalog + auto-greeting setup',
        '8 branded social posts & seasonal offer banners monthly',
        'Print-ready Google Review QR counter standee artwork',
      ],
      ctaLabel: 'Choose Local Starter',
    },
    {
      id: 'growth-reels',
      name: 'Growth & Reels Engine',
      audience: 'Bakeries, showrooms, gyms & growing brands',
      price: '₹1,999',
      billing: '/ month',
      turnaround: 'Launch in 7 Days',
      recommended: true,
      features: [
        '12 custom posts + 10 scripted & edited Reels monthly',
        'Active Google Maps management & weekly posts',
        'Geo-targeted Click-to-WhatsApp Meta Ad management',
        'Shareable PDF catalog & bi-weekly lead ROI review',
      ],
      ctaLabel: 'Start Growth Engine',
    },
    {
      id: 'web-automation',
      name: 'Web + AI Automation Suite',
      audience: 'Businesses ready for 24/7 orders & AI chatbots',
      price: '₹4,500',
      billing: 'project (complete launch)',
      turnaround: '10–14 Days',
      features: [
        'Custom mobile-first Website or WhatsApp E-Commerce Store',
        'Bilingual (English + Hindi) support & On-Page SEO',
        '24/7 AI ChatBot trained on your catalog, timings & FAQs',
        'Google Sheets lead sync + 30 days post-launch support',
      ],
      ctaLabel: 'Build Web + AI Suite',
    },
  ];
}

export function getPortfolioProjects(lang: Language): ProjectCaseStudy[] {
  if (lang === 'hi') {
    return [
      {
        id: 'devidass-bakery-saas',
        category: 'WhatsApp & Google Business',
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
        recommendedServiceId: 'whatsapp-business-setup',
        demoRoute: { page: 'bakery' },
      },
      {
        id: 'shivay-clinic-ai',
        category: 'Automation & ChatBot',
        client: 'Shivay Clinic AI (लाइव SaaS पोर्टल)',
        industry: 'हेल्थकेयर AI व क्लीनिक बुकिंग',
        title: 'Shivay Clinic AI — द्विभाषी AI रिसेप्शनिस्ट और अपॉइंटमेंट पोर्टल',
        metricValue: '24/7 AI',
        metricLabel: 'हिंदी + English क्लीनिक बॉट',
        timeframe: 'लाइव SaaS पोर्टल',
        image: AGENCY_MEDIA.clinicAiBanner,
        imageAlt: 'Shivay Clinic AI क्लीनिक अपॉइंटमेंट और रिसेप्शनिस्ट डैशबोर्ड',
        summary:
          'क्लीनिक और अस्पतालों के लिए 24/7 हिंदी व अंग्रेज़ी में बात करने वाला AI रिसेप्शनिस्ट, डॉक्टर शेड्यूल और स्टाफ अप्रूवल डैशबोर्ड।',
        challenge: 'रिसेप्शन पर व्यस्तता के कारण डॉक्टर टाइमिंग और अपॉइंटमेंट के लिए आने वाले कई फोन कॉल्स छूट जाते थे।',
        solution: 'ऑनलाइन स्लॉट बुकिंग, AI डॉक्टर सहायक और स्टाफ कन्फर्मेशन डैशबोर्ड (#/medical) एक साथ जोड़ा गया।',
        deliverables: [
          'हिंदी व English AI मेडिकल रिसेप्शनिस्ट चैटबॉट',
          'ऑनलाइन अपॉइंटमेंट बुकिंग व डॉक्टर डायरेक्टरी',
          'स्टाफ अप्रूवल व WhatsApp रिमाइंडर डैशबोर्ड',
        ],
        recommendedServiceId: 'personal-chatbot-messaging',
        demoRoute: { page: 'medical' },
      },
      {
        id: 'shivay-gym-ai',
        category: 'Automation & ChatBot',
        client: 'Shivay Gym AI (लाइव SaaS पोर्टल)',
        industry: 'फिटनेस AI व जिम मेंबरशिप SaaS',
        title: 'Shivay Gym AI — फिटनेस रिसेप्शनिस्ट, डाइट सहायक और रिन्यूअल डैशबोर्ड',
        metricValue: '+38%',
        metricLabel: 'मेंबर रिन्यूअल दर',
        timeframe: 'लाइव SaaS पोर्टल',
        image: AGENCY_MEDIA.gymAiBannerVertical,
        imageAlt: 'Shivay Gym AI फिटनेस डैशबोर्ड और मेंबरशिप सिस्टम (9:16)',
        summary:
          'जिम मालिकों के लिए ऑनलाइन एडमिशन फॉर्म, AI वर्कआउट/डाइट गाइड, मेंबर एक्सपायरी अलर्ट और WhatsApp रिन्यूअल सिस्टम।',
        challenge: 'कागज़ी रजिस्टर के कारण जिम मालिकों को समय पर पता नहीं चलता था कि किस सदस्य की मेंबरशिप खत्म हो रही है।',
        solution: 'डिजिटल एडमिशन, AI फिटनेस कोच बॉट और 1-क्लिक WhatsApp रिन्यूअल डैशबोर्ड (#/gym) लॉन्च किया।',
        deliverables: [
          'ऑनलाइन जिम एडमिशन और प्लान चयन फॉर्म',
          '24/7 AI डाइट व वर्कआउट चैट सहायक',
          'एक्सपायरी अलर्ट और एडमिन रेवेन्यू डैशबोर्ड',
        ],
        recommendedServiceId: 'automation-workflows',
        demoRoute: { page: 'gym' },
      },
      {
        id: 'yash-cloth-house-web',
        category: 'Web & E-Commerce',
        client: 'Yash Cloth House (काशीपुर)',
        industry: 'टेक्सटाइल, एथनिक व मेन्सवेयर वेबसाइट',
        title: 'Yash Cloth House — लाइव डिजिटल शोरूम और क्लॉथ स्टोरफ्रंट वेबसाइट',
        metricValue: 'लाइव वेब',
        metricLabel: 'yashcloth.vercel.app',
        timeframe: 'लॉन्च्ड वेबसाइट',
        image: AGENCY_MEDIA.yashClothBannerVertical,
        imageAlt: 'Yash Cloth House लाइव ई-कॉमर्स और क्लॉथ स्टोरफ्रंट वेबसाइट (9:16)',
        summary:
          'काशीपुर स्थित यश क्लॉथ हाउस के लिए साड़ी, शूटिंग-शर्टिंग, ब्राइडल व मेन्सवेयर कलेक्शन दिखाने वाली तेज़ मोबाइल-फर्स्ट वेबसाइट और WhatsApp ऑर्डर इंक्वायरी सिस्टम।',
        challenge: 'ग्राहकों को शादी व त्योहार के नए कलेक्शन की कीमत और डिज़ाइन देखने के लिए बार-बार दुकान पर आना या कॉल करना पड़ता था।',
        solution: 'yashcloth.vercel.app पर कैटेगरी-वार डिजिटल शोरूम वेबसाइट तैयार की गई जहाँ ग्राहक आसानी से कलेक्शन देखकर सीधे WhatsApp इंक्वायरी भेज सकते हैं।',
        deliverables: [
          'मोबाइल-फर्स्ट रिस्पॉन्सिव शोरूम वेबसाइट (Vercel पर लाइव)',
          'साड़ी, सूटिंग, ब्राइडल व मेन्सवेयर कैटेगरी शोकेस',
          'डायरेक्ट WhatsApp ऑर्डर व शॉप इंक्वायरी इंटीग्रेशन',
        ],
        recommendedServiceId: 'web-agency-services',
        liveUrl: 'https://yashcloth.vercel.app/',
      },
      {
        id: 'shivay-digital-widget-demo',
        category: 'Automation & ChatBot',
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
        recommendedServiceId: 'personal-chatbot-messaging',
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
        recommendedServiceId: 'web-agency-services',
        demoRoute: { page: 'bakeflow' },
      },
      {
        id: 'studio-video-reels',
        category: 'Social & Reels',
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
        category: 'Social & Reels',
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
        recommendedServiceId: 'content-creation',
      },
      {
        id: 'global-logistics-automation',
        category: 'Automation & ChatBot',
        client: 'ग्लोबल लॉजिस्टिक्स व क्षेत्रीय B2B डेस्क',
        industry: 'वर्कफ़्लो ऑटोमेशन व FAQ बॉट',
        title: 'Daily Enquiry ChatBot, Google Sheet सिंक और ऑटो फॉलो-अप',
        metricValue: '42 घंटे/सप्ताह',
        metricLabel: 'मैनुअल काम की बचत',
        timeframe: '4 हफ्तों में सेटअप',
        image: AGENCY_MEDIA.generatedStudio,
        imageAlt: 'ऑटोमेशन वर्कफ़्लो और लीड ट्रैकिंग स्टूडियो डेस्क',
        summary:
          'वेबसाइट, WhatsApp और Google Sheets को जोड़कर ग्राहक पूछताछ की ऑटोमैटिक एंट्री और फॉलो-अप ईमेल/संदेश प्रणाली।',
        challenge: 'टीम हर हफ्ते 40+ घंटे एक जैसे सवालों के जवाब देने और डेटा कॉपी करने में खर्च कर रही थी।',
        solution: 'कस्टम FAQ बॉट, ऑटो-शीट लॉगिंग और तुरंत स्टाफ WhatsApp अलर्ट वर्कफ़्लो बनाया गया।',
        deliverables: [
          'Daily Enquiry और FAQ ऑटोमेशन बॉट',
          'Google Sheet रीयल-टाइम लीड सिंक',
          'स्वचालित कोटेशन और फॉलो-अप संदेश',
        ],
        recommendedServiceId: 'automation-workflows',
      },
    ];
  }

  return [
    {
      id: 'devidass-bakery-saas',
      category: 'WhatsApp & Google Business',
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
      recommendedServiceId: 'whatsapp-business-setup',
      demoRoute: { page: 'bakery' },
    },
    {
      id: 'shivay-clinic-ai',
      category: 'Automation & ChatBot',
      client: 'Shivay Clinic AI (Live SaaS Portal)',
      industry: 'Healthcare AI & Clinic Booking',
      title: 'Shivay Clinic AI — Bilingual AI Receptionist & Appointment SaaS',
      metricValue: '24/7 AI',
      metricLabel: 'Hindi + English Healthcare Bot',
      timeframe: 'Live SaaS Portal',
      image: AGENCY_MEDIA.clinicAiBanner,
      imageAlt: 'Shivay Clinic AI receptionist dashboard and patient appointment booking',
      summary:
        'Virtual clinic receptionist speaking Hindi and English, handling doctor schedules, patient slot bookings, and staff approval workflows.',
      challenge:
        'Front-desk staff lost patient appointments during peak OPD hours and after clinic closing times.',
      solution:
        'Launched an interactive multi-doctor appointment portal (#/medical) with a bilingual AI triage assistant and staff approval console.',
      deliverables: [
        'Bilingual Hindi & English AI medical receptionist',
        'Doctor directory & online appointment slot request form',
        'Staff confirmation & WhatsApp follow-up console',
      ],
      recommendedServiceId: 'personal-chatbot-messaging',
      demoRoute: { page: 'medical' },
    },
    {
      id: 'shivay-gym-ai',
      category: 'Automation & ChatBot',
      client: 'Shivay Gym AI (Live SaaS Portal)',
      industry: 'Fitness AI & Gym Membership SaaS',
      title: 'Shivay Gym AI — Fitness Receptionist, Diet Assistant & Renewal SaaS',
      metricValue: '+38%',
      metricLabel: 'Member Renewal Rate',
      timeframe: 'Live SaaS Portal',
      image: AGENCY_MEDIA.gymAiBannerVertical,
      imageAlt: 'Shivay Gym AI membership dashboard and fitness assistant (9:16)',
      summary:
        'Complete gym membership SaaS with digital admission forms, AI workout/diet chatbot, expiry alerts, and 1-click WhatsApp renewal reminders.',
      challenge:
        'Paper attendance books hid upcoming membership expiries and trainers spent hours answering basic fee and diet questions.',
      solution:
        'Built the interactive Shivay Gym AI portal (#/gym) uniting digital admissions, AI fitness assistant, and owner renewal dashboard.',
      deliverables: [
        'Online gym admission & membership plan selector',
        '24/7 AI Workout & Diet Q&A assistant',
        'Owner revenue KPIs & 1-click WhatsApp expiry reminders',
      ],
      recommendedServiceId: 'automation-workflows',
      demoRoute: { page: 'gym' },
    },
    {
      id: 'yash-cloth-house-web',
      category: 'Web & E-Commerce',
      client: 'Yash Cloth House (Kashipur)',
      industry: 'Retail Apparel & Ethnic Storefront Website',
      title: 'Yash Cloth House — Live Digital Showroom & Clothing Storefront',
      metricValue: 'Live Site',
      metricLabel: 'yashcloth.vercel.app',
      timeframe: 'Deployed on Vercel',
      image: AGENCY_MEDIA.yashClothBannerVertical,
      imageAlt: 'Yash Cloth House live digital showroom and storefront website (9:16)',
      summary:
        'A fast, mobile-first retail storefront for Yash Cloth House (Kashipur) showcasing sarees, suiting, bridal wear, and menswear with direct WhatsApp order inquiry.',
      challenge:
        'Shoppers had to visit the store or call just to browse seasonal sarees, bridal collections, and menswear price ranges.',
      solution:
        'Designed and launched yashcloth.vercel.app with curated fabric categories, crisp INR pricing, and 1-tap WhatsApp showroom inquiries.',
      deliverables: [
        'Mobile-first responsive storefront deployed live on Vercel',
        'Sarees, Suiting, Bridal & Menswear curated product showcase',
        'Direct WhatsApp order inquiry & Kashipur store integration',
      ],
      recommendedServiceId: 'web-agency-services',
      liveUrl: 'https://yashcloth.vercel.app/',
    },
    {
      id: 'shivay-digital-widget-demo',
      category: 'Automation & ChatBot',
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
      recommendedServiceId: 'personal-chatbot-messaging',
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
      recommendedServiceId: 'web-agency-services',
      demoRoute: { page: 'bakeflow' },
    },
    {
      id: 'studio-video-reels',
      category: 'Social & Reels',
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
      category: 'Social & Reels',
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
      recommendedServiceId: 'content-creation',
    },
    {
      id: 'global-logistics-automation',
      category: 'Automation & ChatBot',
      client: 'Global Logistics Desk & Regional B2B Teams',
      industry: 'Workflow Automation & FAQ Bots',
      title: 'Daily Enquiry ChatBot, Google Sheet Sync & Automated Follow-Ups',
      metricValue: '42 hrs/wk',
      metricLabel: 'Manual Intake Automated',
      timeframe: 'Deployed in 4 Weeks',
      image: AGENCY_MEDIA.generatedStudio,
      imageAlt: 'Studio desk running automated workflow and lead capture pipelines',
      summary:
        'Connected website forms, FAQ chatbots, Google Sheets, and WhatsApp alerts so every inquiry is logged and followed up automatically.',
      challenge: 'Operations teams lost 40+ hours weekly answering repetitive FAQs and copying leads manually.',
      solution: 'Deployed FAQ & Automation ChatBots wired directly into live spreadsheets and WhatsApp alert flows.',
      deliverables: [
        'Daily Enquiry & FAQ automation chatbots',
        'Real-time Google Sheet lead logging',
        'Automated email & WhatsApp follow-up sequences',
      ],
      recommendedServiceId: 'automation-workflows',
    },
  ];
}

export function getGalleryMedia(lang: Language): GalleryMedia[] {
  return [
    {
      id: 'gal-crest',
      category: 'Brand & Emblem',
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
      category: 'Studio & Team',
      title: lang === 'hi' ? 'डिजिटल रणनीति और एनालिटिक्स डेस्क' : 'Campaign Strategy & Analytics Desk',
      location: 'Kashipur Studio',
      caption:
        lang === 'hi'
          ? 'क्लाइंट रील्स, Google Maps कीवर्ड और ऑटोमेशन रोडमैप की योजना बनाते हुए।'
          : 'Planning client Reels calendars, Google Maps keyword architecture, and automation pipelines.',
      src: AGENCY_MEDIA.heroStudio,
      alt: 'Shivay Digital Agency strategists collaborating on campaign architecture',
      linkedPage: { page: 'services' },
      linkedLabel: lang === 'hi' ? 'सभी 8 सेवाएं देखें →' : 'Explore 8 Services →',
    },
    {
      id: 'gal-web',
      category: 'Web & Production',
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
      category: 'Web & Production',
      title: lang === 'hi' ? 'शॉर्ट-फॉर्म रील्स और वीडियो प्रोडक्शन' : 'Short-Form Reels & Video Production',
      location: 'Creative Production',
      caption:
        lang === 'hi'
          ? 'प्रोडक्ट शोकेस रील्स, स्क्रिप्टिंग और उच्च-कन्वर्जन एड शूट्स।'
          : 'Product-focused vertical Reels, hook scripting, and high-retention commercial shoots.',
      src: AGENCY_MEDIA.portfolioVideo,
      alt: 'Video production setup for Instagram Reels and product showcases',
      linkedPage: { page: 'portfolio' },
      linkedLabel: lang === 'hi' ? 'पोर्टफोलियो देखें →' : 'View Portfolio →',
    },
    {
      id: 'gal-bp-1',
      category: 'Agency Blueprints',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · पृष्ठ 01' : 'Founder Planning Blueprint · Page 01',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? '8 मुख्य सेवाओं, WhatsApp फ्लो और लोकल ग्रोथ स्ट्रक्चर की हस्तलिखित रूपरेखा।'
          : 'Original handwritten architecture mapping our 8 core growth pillars and WhatsApp workflows.',
      src: AGENCY_MEDIA.blueprintPage1,
      alt: 'Handwritten Shivay Growth Studio service planning blueprint page 1',
      linkedPage: { page: 'services' },
      linkedLabel: lang === 'hi' ? 'सेवाएं देखें →' : 'View Services →',
    },
    {
      id: 'gal-bp-2',
      category: 'Agency Blueprints',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · पृष्ठ 02' : 'Founder Planning Blueprint · Page 02',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'गूगल बिज़नेस, सोशल मीडिया कैलेंडर और ChatBot ऑटोमेशन फ्रेमवर्क नोट्स।'
          : 'Detailed framework notes for Google Business Profile, Reels calendars, and AI ChatBot flows.',
      src: AGENCY_MEDIA.blueprintPage2,
      alt: 'Handwritten Shivay Growth Studio blueprint page 2',
      linkedPage: { page: 'about' },
      linkedLabel: lang === 'hi' ? 'स्टूडियो विज़न →' : 'Studio Vision →',
    },
    {
      id: 'gal-bp-3',
      category: 'Agency Blueprints',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · पृष्ठ 03' : 'Founder Planning Blueprint · Page 03',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'क्लाइंट डिलीवरी मानक और मासिक एनालिटिक्स रिपोर्टिंग ब्लूप्रिंट।'
          : 'Client delivery standards and monthly analytics reporting blueprint.',
      src: AGENCY_MEDIA.blueprintPage3,
      alt: 'Handwritten Shivay Growth Studio blueprint page 3',
      linkedPage: { page: 'blog' },
      linkedLabel: lang === 'hi' ? 'नॉलेज बेस पढ़ें →' : 'Read Knowledge Base →',
    },
    {
      id: 'gal-bp-4',
      category: 'Agency Blueprints',
      title: lang === 'hi' ? 'फाउंडर प्लानिंग ब्लूप्रिंट · पृष्ठ 04' : 'Founder Planning Blueprint · Page 04',
      location: 'Original Studio Notes',
      caption:
        lang === 'hi'
          ? 'स्थानीय व्यवसायों के लिए 24/7 लीड कैप्चर और डिजिटल स्केलिंग नोट्स।'
          : '24/7 lead capture and digital scaling blueprint for local businesses.',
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
          'पहले ग्राहक केक के दाम और डिज़ाइन पूछने के लिए बार-बार कॉल करते थे। अब हमारे WhatsApp कैटलॉग और मोबाइल मेन्यू से हर दिन सीधे स्पष्ट ऑर्डर आते हैं।',
        author: 'देविदास बेकरी प्रबंधन',
        role: 'संस्थापक',
        company: 'Devidass Confectionery & Bakers, काशीपुर',
        metric: '+210% WhatsApp केक ऑर्डर्स',
      },
      {
        id: 't2',
        quote:
          'हमारी Google Maps लिस्टिंग और शोरूम की रील्स पर काम शुरू होने के 60 दिनों के भीतर नए शादी व त्योहारी ग्राहकों की संख्या तिगुनी हो गई।',
        author: 'यश विश्नोई',
        role: 'निदेशक',
        company: 'Yash Cloth House, काशीपुर',
        metric: '3.4× शोरूम वॉक-इन वृद्धि',
      },
      {
        id: 't3',
        quote:
          'क्लीनिक अपॉइंटमेंट और Google रिव्यू QR सिस्टम से हमारे फ्रंट डेस्क पर फोन का दबाव बहुत कम हुआ और नए मरीजों की मैप बुकिंग दोगुनी से अधिक हो गई।',
        author: 'डॉ. आर. के. शर्मा',
        role: 'मुख्य चिकित्सक',
        company: 'कुमाऊँ डेंटल एंड केयर, उत्तराखंड',
        metric: '+145% मैप कॉल्स व बुकिंग',
      },
    ];
  }

  return [
    {
      id: 't1',
      quote:
        'Customers used to call repeatedly just to ask cake flavors and pricing. With our mobile catalog and 1-tap WhatsApp order summary, pre-orders come in cleanly every day.',
      author: 'Management Team',
      role: 'Founders',
      company: 'Devidass Confectionery & Bakers, Kashipur',
      metric: '+210% WhatsApp Cake Orders',
    },
    {
      id: 't2',
      quote:
        'Within 60 days of launching scripted collection Reels and local Click-to-WhatsApp ads, our showroom walk-ins and festive catalog inquiries more than tripled.',
      author: 'Yash Vishnoi',
      role: 'Director',
      company: 'Yash Cloth House, Kashipur',
      metric: '3.4× Showroom Walk-Ins',
    },
    {
      id: 't3',
      quote:
        'Combining Google Maps category fixes with a bilingual booking assistant cut our reception phone overload and boosted verified patient bookings.',
      author: 'Dr. R. K. Sharma',
      role: 'Lead Practitioner',
      company: 'Kumaon Dental & Care, Uttarakhand',
      metric: '+145% Map Calls & Bookings',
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
        relatedServiceId: 'google-business-account',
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
        relatedServiceId: 'whatsapp-business-setup',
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
      relatedServiceId: 'google-business-account',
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
      relatedServiceId: 'whatsapp-business-setup',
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
