export const SITE_CONFIG = {
  name: 'IT Blog',
  title: 'IT Blog - Your Source for Technology Insights',
  description: 'Discover the latest articles about software development, web technologies, programming best practices, and IT trends.',
  url: 'https://itblog.com',
  email: 'contact@itblog.com',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Tech Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States',
  },
  social: {
    twitter: 'https://twitter.com/itblog',
    linkedin: 'https://linkedin.com/company/itblog',
    github: 'https://github.com/itblog',
    youtube: 'https://youtube.com/@itblog',
  },
  contactFormUrl: 'https://forms.google.com/your-form-id',
} as const;

export const SUPPORTED_LANGUAGES = {
  en: { name: 'English', flag: '🇬🇧' },
  fr: { name: 'Français', flag: '🇫🇷' },
  ar: { name: 'العربية', flag: 'SA' },
} as const;

export const DEFAULT_LANGUAGE = 'en';
