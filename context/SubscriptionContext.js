import React, { createContext, useContext, useState, useEffect } from 'react';
import AdaptyService from '../services/AdaptyService';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [isPremium, setIsPremium] = useState(false); // Test için false bırakıyoruz
  const [isLoading, setIsLoading] = useState(true);
  const [paywallProducts, setPaywallProducts] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    initializeSubscription();
  }, []);

  const initializeSubscription = async () => {
    try {
      setIsLoading(true);
      
      // Initialize Adapty with delay
      await AdaptyService.initialize();
      
      // Load profile and check premium status
      const profile = await AdaptyService.getProfile();
      setProfile(profile);
      
      // Test için premium status'u false yapıyoruz
      const premiumStatus = false; // await AdaptyService.isPremium();
      setIsPremium(premiumStatus);
      
      // Load paywall products
      const products = await AdaptyService.getPaywallProducts();
      setPaywallProducts(products);
      
      // Store premium status locally for offline access
      await AsyncStorage.setItem('isPremium', JSON.stringify(premiumStatus));
      
    } catch (error) {
      console.error('Failed to initialize subscription:', error);
      // Try to load from local storage as fallback
      try {
        const localPremiumStatus = await AsyncStorage.getItem('isPremium');
        if (localPremiumStatus) {
          setIsPremium(JSON.parse(localPremiumStatus));
        }
      } catch (localError) {
        console.error('Failed to load local premium status:', localError);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const refreshSubscriptionStatus = async () => {
    try {
      const profile = await AdaptyService.getProfile();
      setProfile(profile);
      
      const premiumStatus = await AdaptyService.isPremium();
      setIsPremium(premiumStatus);
      
      await AsyncStorage.setItem('isPremium', JSON.stringify(premiumStatus));
      
      return premiumStatus;
    } catch (error) {
      console.error('Failed to refresh subscription status:', error);
      return false;
    }
  };

  const purchaseProduct = async (productId) => {
    try {
      setIsLoading(true);
      
      // Log the product view
      await AdaptyService.logShowPaywallProduct(productId);
      
      // Make the purchase
      const result = await AdaptyService.purchaseProduct(productId);
      
      // Refresh subscription status
      await refreshSubscriptionStatus();
      
      return result;
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const restorePurchases = async () => {
    try {
      setIsLoading(true);
      
      await AdaptyService.restorePurchases();
      await refreshSubscriptionStatus();
      
      return true;
    } catch (error) {
      console.error('Restore failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const showPaywall = async (paywallId = 'main') => {
    try {
      await AdaptyService.logShowPaywall(paywallId);
    } catch (error) {
      console.error('Failed to log show paywall:', error);
    }
  };

  const value = {
    isPremium,
    setIsPremium,
    isLoading,
    paywallProducts,
    profile,
    refreshSubscriptionStatus,
    purchaseProduct,
    restorePurchases,
    showPaywall,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}; 