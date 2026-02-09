# Adapty Paywall Integration Setup

This guide will help you set up Adapty paywall integration in your Gradient Wallpaper App.

## Prerequisites

1. **Adapty Account**: Sign up at [adapty.io](https://adapty.io)
2. **App Store Connect Account**: For iOS app configuration
3. **Google Play Console Account**: For Android app configuration

## Step 1: Adapty Dashboard Setup

1. **Create a new app** in your Adapty dashboard
2. **Get your Public SDK Key** from the dashboard
3. **Configure paywalls**:
   - Create a paywall with ID: `main`
   - Add your subscription products
   - Configure pricing and trial periods

## Step 2: App Store Connect Setup (iOS)

1. **Create subscription products**:
   - `gradiwall_monthly` - Monthly subscription
   - `gradiwall_yearly` - Annual subscription  
   - `gradiwall_weekly` - Weekly subscription

2. **Configure subscription groups** and pricing

3. **Set up App Store Connect**:
   - Add subscription products to your app
   - Configure pricing in all regions
   - Set up promotional offers if needed

## Step 3: Google Play Console Setup (Android)

1. **Create subscription products**:
   - `gradiwall_monthly` - Monthly subscription
   - `gradiwall_yearly` - Annual subscription
   - `gradiwall_weekly` - Weekly subscription

2. **Configure pricing** in all regions

## Step 4: Update Configuration

1. **Update `config/adapty.js`**:
   ```javascript
   export const ADAPTY_CONFIG = {
     PUBLIC_SDK_KEY: 'YOUR_ACTUAL_ADAPTY_PUBLIC_SDK_KEY',
     // ... rest of config
   };
   ```

2. **Update product IDs** in the config file to match your actual product IDs

## Step 5: Testing

### iOS Testing
1. Use **Sandbox accounts** from App Store Connect
2. Test with **TestFlight** builds
3. Verify purchases work in sandbox mode

### Android Testing
1. Use **Test accounts** from Google Play Console
2. Test with **Internal testing** builds
3. Verify purchases work in test mode

## Features Implemented

### ✅ Completed
- [x] Adapty service integration
- [x] Subscription context and state management
- [x] Premium feature prompts
- [x] Payment screen with product selection
- [x] Settings screen with subscription management
- [x] Restore purchases functionality
- [x] Premium status checking throughout the app

### 🔧 Usage Examples

#### Check Premium Status
```javascript
import { useSubscription } from '../context/SubscriptionContext';

const { isPremium } = useSubscription();
```

#### Show Premium Feature Prompt
```javascript
import { usePremiumFeature } from '../hooks/usePremiumFeature';

const { checkPremiumAccess } = usePremiumFeature();

// In your component
const handlePremiumFeature = () => {
  if (checkPremiumAccess('Premium Feature')) {
    // User has premium access
    executePremiumFeature();
  }
  // If not premium, upgrade prompt will show automatically
};
```

#### Purchase Product
```javascript
import { useSubscription } from '../context/SubscriptionContext';

const { purchaseProduct } = useSubscription();

const handlePurchase = async () => {
  try {
    await purchaseProduct('gradiwall_monthly');
    // Purchase successful
  } catch (error) {
    // Handle error
  }
};
```

## Troubleshooting

### Common Issues

1. **"Failed to initialize Adapty"**
   - Check your public SDK key
   - Verify internet connection
   - Check Adapty dashboard for app configuration

2. **"No products found"**
   - Verify product IDs in config match App Store/Play Store
   - Check paywall configuration in Adapty dashboard
   - Ensure products are active in store consoles

3. **"Purchase failed"**
   - Use test accounts for testing
   - Check sandbox/test mode configuration
   - Verify product availability in your region

### Debug Mode

Enable debug logging by adding to your app:
```javascript
// In your App.js or index.js
if (__DEV__) {
  console.log('Adapty Debug Mode Enabled');
}
```

## Support

- **Adapty Documentation**: [docs.adapty.io](https://docs.adapty.io)
- **React Native Adapty**: [github.com/adaptyteam/React-Native-Adapty](https://github.com/adaptyteam/React-Native-Adapty)

## Next Steps

1. **Replace placeholder SDK key** with your actual key
2. **Configure products** in App Store Connect and Google Play Console
3. **Test purchases** in sandbox/test mode
4. **Submit for review** with real products
5. **Monitor analytics** in Adapty dashboard 