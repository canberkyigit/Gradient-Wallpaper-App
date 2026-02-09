import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSubscription } from '../context/SubscriptionContext';

export const usePremiumFeature = () => {
  const { isPremium } = useSubscription();
  const navigation = useNavigation();
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

  const checkPremiumAccess = (featureName = 'This feature') => {
    if (isPremium) {
      return true;
    } else {
      setShowUpgradePrompt(true);
      return false;
    }
  };

  const handleUpgrade = () => {
    setShowUpgradePrompt(false);
    navigation.navigate('Payment');
  };

  const closeUpgradePrompt = () => {
    setShowUpgradePrompt(false);
  };

  return {
    isPremium,
    showUpgradePrompt,
    checkPremiumAccess,
    handleUpgrade,
    closeUpgradePrompt,
  };
}; 