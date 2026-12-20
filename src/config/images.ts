// DUMMY image URLs
export const IMAGE_URLS = {
  heroLab: 'https://picsum.photos/seed/ersam-biotech-lab/1200/900',
  profileStory: 'https://picsum.photos/seed/ersam-tissue-culture-room/1200/800',
  profileLabWide: 'https://picsum.photos/seed/ersam-micropropagation/1200/720',

  // Plant tissue culture
  productBananaCavendish: 'https://picsum.photos/seed/ersam-banana-seedling/900/700',
  productOrchidPhalaenopsis: 'https://picsum.photos/seed/ersam-orchid-culture/900/700',
  productPotatoGranola: 'https://picsum.photos/seed/ersam-potato-explant/900/700',
  productPorang: 'https://picsum.photos/seed/ersam-tropical-plant-lab/900/700',

  // Seaweed
  productSeaweedCottonii: 'https://picsum.photos/seed/ersam-seaweed-ocean/900/700',
  productSeaweedGracilaria: 'https://picsum.photos/seed/ersam-kelp-aquaculture/900/700',

  // Training
  trainingBasicTissue: 'https://picsum.photos/seed/ersam-training-pipette/900/700',
  trainingSeaweedSeed: 'https://picsum.photos/seed/ersam-training-marine/900/700',
  trainingAcclimatization: 'https://picsum.photos/seed/ersam-greenhouse-acclimation/900/700',
  trainingLabManagement: 'https://picsum.photos/seed/ersam-biotech-workshop/900/700',
} as const;

export type ImageKey = keyof typeof IMAGE_URLS;
