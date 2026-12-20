export type Locale = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    pages: {
      home: { title: string; description: string };
      profile: { title: string; description: string };
      products: { title: string; description: string };
      training: { title: string; description: string };
      contact: { title: string; description: string };
      notFound: { title: string; description: string };
    };
  };
  common: {
    brandName: string;
    tagline: string;
    demoNotice: string;
    skipToContent: string;
    close: string;
    learnMore: string;
    viewAll: string;
    viewDetails: string;
    buyShopee: string;
    buyTokopedia: string;
    consultWhatsApp: string;
    openInMaps: string;
    previousSlide: string;
    nextSlide: string;
    goToSlide: string;
    toggleTheme: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
    dragHint: string;
    imageFallbackLabel: string;
    currencyPrefix: string;
    perUnit: string;
    perParticipant: string;
    backHome: string;
    quickLinks: string;
    connectWithUs: string;
    contactInfo: string;
    copyright: string;
    scrollProgressLabel: string;
  };
  nav: {
    home: string;
    profile: string;
    products: string;
    training: string;
    contact: string;
    ariaLabel: string;
    mobileAriaLabel: string;
  };
  whatsapp: {
    floatingLabel: string;
    floatingAria: string;
    contextMessages: {
      home: string;
      profile: string;
      products: string;
      training: string;
      contact: string;
      productDetailPrefix: string;
      trainingDetailPrefix: string;
      partnershipPrefix: string;
    };
  };
  home: {
    heroKicker: string;
    heroHeadline: string;
    heroSubheadline: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroVisualCaption: string;
    heroVisualMeta: string;
    statsTitle: string;
    statsSubtitle: string;
    servicesTitle: string;
    servicesSubtitle: string;
    services: Array<{
      index: string;
      title: string;
      description: string;
      outcome: string;
      href: string;
    }>;
    featuredTitle: string;
    featuredSubtitle: string;
    featuredCta: string;
    partnersTitle: string;
    partnersSubtitle: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
    ctaSecondary: string;
  };
  profile: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    storyTitle: string;
    storyParagraphs: string[];
    storyCaption: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionItems: string[];
    valuesTitle: string;
    valuesSubtitle: string;
    values: Array<{
      index: string;
      title: string;
      description: string;
      span: 'wide' | 'normal';
    }>;
    timelineTitle: string;
    timelineSubtitle: string;
    timeline: Array<{
      year: string;
      title: string;
      description: string;
    }>;
    ctaTitle: string;
    ctaButton: string;
  };
  products: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    filters: {
      all: string;
      plant: string;
      seaweed: string;
    };
    filterAriaLabel: string;
    resultsLabel: string;
    emptyState: string;
    featuredGridTitle: string;
    featuredGridSubtitle: string;
    specsLabel: string;
    stageLabel: string;
    acclimationLabel: string;
    minimumOrderLabel: string;
    leadTimeLabel: string;
    originLabel: string;
    priceNote: string;
  };
  training: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    programsTitle: string;
    programsSubtitle: string;
    durationLabel: string;
    levelLabel: string;
    capacityLabel: string;
    syllabusLabel: string;
    investmentLabel: string;
    registerCta: string;
    schemesTitle: string;
    schemesSubtitle: string;
    stepperTitle: string;
    stepperSubtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    faqTitle: string;
    faqSubtitle: string;
    faqs: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
  };
  contact: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    directCardTitle: string;
    directCardBody: string;
    whatsappButton: string;
    emailLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    socialTitle: string;
    socialSubtitle: string;
    locationsTitle: string;
    locationsSubtitle: string;
    locationTabs: {
      laboratory: string;
      nursery: string;
    };
    addressLabel: string;
    coordinatesLabel: string;
    facilitiesLabel: string;
    mapTitlePrefix: string;
    marketplaceTitle: string;
    marketplaceSubtitle: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
  };
}
