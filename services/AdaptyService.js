// import Adapty from 'react-native-adapty'; // Temporarily disabled
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ADAPTY_CONFIG } from '../config/adapty';

class AdaptyService {
  constructor() {
    this.isInitialized = false;
    this.paywalls = [];
    this.profile = null;
  }

  async initialize() {
    try {
      // Temporarily disabled Adapty initialization
      this.isInitialized = true;
      
      // Load from local storage
      await this.loadProfile();
      
    } catch (error) {
      console.error('Failed to initialize Adapty:', error);
    }
  }

  async loadPaywalls() {
    try {
      // Temporarily return mock data
      const mockPaywalls = [
        {
          developerId: 'main',
          products: [
                    {
          vendorProductId: 'gradiwall_monthly',
          localizedPrice: '$3.00',
          subscriptionPeriod: 'P1M',
          price: 3.00
        },
        {
          vendorProductId: 'gradiwall_yearly',
          localizedPrice: '$29.99',
          subscriptionPeriod: 'P1Y',
          price: 29.99
        }
          ]
        }
      ];
      this.paywalls = mockPaywalls;
      return mockPaywalls;
    } catch (error) {
      console.error('Failed to load paywalls:', error);
      return [];
    }
  }

  async loadProfile() {
    try {
      // Load from local storage instead of Adapty
      const localPremium = await AsyncStorage.getItem('isPremium');
      const profile = {
        accessLevels: {
          premium: {
            isActive: localPremium === 'true'
          }
        }
      };
      this.profile = profile;
      return profile;
    } catch (error) {
      console.error('Failed to load profile:', error);
      return null;
    }
  }

  async getPaywalls() {
    if (!this.isInitialized) {
      await this.initialize();
    }
    return this.paywalls;
  }

  async getProfile() {
    if (!this.isInitialized) {
      await this.initialize();
    }
    return this.profile;
  }

  async isPremium() {
    try {
      const profile = await this.getProfile();
      return profile?.accessLevels?.premium?.isActive || false;
    } catch (error) {
      console.error('Failed to check premium status:', error);
      return false;
    }
  }

  async purchaseProduct(productId) {
    try {
      // Temporarily simulate purchase
      await AsyncStorage.setItem('isPremium', 'true');
      await this.loadProfile(); // Refresh profile after purchase
      return { success: true };
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  }

  async restorePurchases() {
    try {
      // Temporarily simulate restore
      await this.loadProfile(); // Refresh profile after restore
      return true;
    } catch (error) {
      console.error('Restore failed:', error);
      throw error;
    }
  }

  async getPaywallProducts(paywallId = 'main') {
    try {
      const paywalls = await this.getPaywalls();
      const paywall = paywalls.find(p => p.developerId === paywallId);
      return paywall?.products || [];
    } catch (error) {
      console.error('Failed to get paywall products:', error);
      // Return mock products if no paywalls found
      return [
        {
          vendorProductId: 'gradiwall_monthly',
          localizedPrice: '$3.00',
          subscriptionPeriod: 'P1M',
          price: 3.00
        },
        {
          vendorProductId: 'gradiwall_yearly',
          localizedPrice: '$29.99',
          subscriptionPeriod: 'P1Y',
          price: 29.99
        }
      ];
    }
  }

  async logShowPaywall(paywallId = 'main') {
    try {
      // Log show paywall
    } catch (error) {
      console.error('Failed to log show paywall:', error);
    }
  }

  async logShowPaywallProduct(productId, paywallId = 'main') {
    try {
      // Log show paywall product
    } catch (error) {
      console.error('Failed to log show paywall product:', error);
    }
  }

  async setUserProperty(key, value) {
    try {
      await Adapty.setUserProperty(key, value);
    } catch (error) {
      console.error('Failed to set user property:', error);
    }
  }

  async identify(userId) {
    try {
      await Adapty.identify(userId);
    } catch (error) {
      console.error('Failed to identify user:', error);
    }
  }
}

export default new AdaptyService(); 