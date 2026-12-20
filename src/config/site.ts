// DUMMY config
export const SITE_CONFIG = {
  brandName: 'ERSAM Agro-Biotech',
  whatsappNumber: '6281234567890', // DUMMY
  email: 'halo@ersamagrobiotech.example', // DUMMY
  phoneDisplay: '+62 812-3456-7890', // DUMMY
  marketplace: {
    shopee: 'https://shopee.co.id/ersam-agrobiotech-demo', // DUMMY
    tokopedia: 'https://www.tokopedia.com/ersam-agrobiotech-demo', // DUMMY
  },
  social: {
    instagram: 'https://instagram.com/ersamagrobiotech.demo', // DUMMY
    facebook: 'https://facebook.com/ersamagrobiotech.demo', // DUMMY
    youtube: 'https://youtube.com/@ersamagrobiotechdemo', // DUMMY
  },
  locations: {
    laboratory: {
      id: 'laboratory' as const,
      // DUMMY
      mapEmbedUrl:
        'https://maps.google.com/maps?q=-6.597147,106.806039&z=15&output=embed',
      externalMapUrl:
        'https://www.google.com/maps/search/?api=1&query=-6.597147,106.806039',
    },
    nursery: {
      id: 'nursery' as const,
      // DUMMY
      mapEmbedUrl:
        'https://maps.google.com/maps?q=-6.256418,107.752312&z=14&output=embed',
      externalMapUrl:
        'https://www.google.com/maps/search/?api=1&query=-6.256418,107.752312',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
