// Adapty Configuration
export const ADAPTY_CONFIG = {
  // Replace with your actual Adapty public SDK key
  PUBLIC_SDK_KEY: 'YOUR_ADAPTY_PUBLIC_SDK_KEY',
  
  // Paywall IDs
  PAYWALL_IDS: {
    MAIN: 'main',
    SETTINGS: 'settings',
    FEATURE_UPGRADE: 'feature_upgrade'
  },
  
  // Product IDs (replace with your actual product IDs)
  PRODUCT_IDS: {
    MONTHLY: 'gradiwall_monthly',
    YEARLY: 'gradiwall_yearly',
    WEEKLY: 'gradiwall_weekly'
  },
  
  // Feature flags
  FEATURES: {
    UNLIMITED_GRADIENTS: 'unlimited_gradients',
    PREMIUM_PALETTES: 'premium_palettes',
    HIGH_RES_EXPORT: 'high_res_export',
    CUSTOM_EFFECTS: 'custom_effects',
    CLOUD_SYNC: 'cloud_sync'
  }
};

// Usage instructions:
// 1. Replace YOUR_ADAPTY_PUBLIC_SDK_KEY with your actual Adapty public SDK key
// 2. Update PRODUCT_IDS with your actual product IDs from App Store Connect
// 3. Configure your paywalls in the Adapty dashboard
// 4. Set up your products in App Store Connect 