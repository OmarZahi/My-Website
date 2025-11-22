// Environment variables configuration
export const ENV = {
  // API endpoints
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.example.com',

  // Social links
  LINKEDIN_URL: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com/in/yourprofile',
  GITHUB_URL: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/yourprofile',
  TWITTER_URL: process.env.NEXT_PUBLIC_TWITTER_URL || 'https://twitter.com/yourprofile',

  // Site configuration
  SITE_NAME: 'Omar Zahi Portfolio',
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://omarzhahi.com',

  // Email
  CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'your.email@example.com',

  // Development
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
}
