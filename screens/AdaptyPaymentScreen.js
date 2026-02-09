import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions, 
  ScrollView, 
  Alert,
  ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useSubscription } from '../context/SubscriptionContext';

const { width, height } = Dimensions.get('window');

export default function AdaptyPaymentScreen() {
  const navigation = useNavigation();
  const { 
    isPremium, 
    isLoading, 
    paywallProducts, 
    purchaseProduct, 
    restorePurchases,
    showPaywall 
  } = useSubscription();
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    // Log paywall show
    showPaywall('main');
    
    // Auto-select first product if available
    if (paywallProducts.length > 0 && !selectedProduct) {
      setSelectedProduct(paywallProducts[0]);
    }
  }, [paywallProducts]);

  const handlePurchase = async () => {
    // Auto-select first product if none selected
    const productToPurchase = selectedProduct || paywallProducts[0];
    
    if (!productToPurchase) {
      Alert.alert('Error', 'No subscription plans available');
      return;
    }

    try {
      setIsPurchasing(true);
      await purchaseProduct(productToPurchase.vendorProductId);
      
      Alert.alert(
        'Success!', 
        'Your subscription has been activated. Welcome to Gradient Pro!',
        [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('MainApp')
          }
        ]
      );
    } catch (error) {
      console.error('Purchase error:', error);
      Alert.alert(
        'Purchase Failed', 
        'There was an error processing your purchase. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  const handleRestore = async () => {
    try {
      await restorePurchases();
      if (isPremium) {
        Alert.alert(
          'Restore Successful', 
          'Your purchases have been restored!',
          [
            {
              text: 'Continue',
              onPress: () => navigation.navigate('MainApp')
            }
          ]
        );
      } else {
        Alert.alert('No Purchases Found', 'No previous purchases were found to restore.');
      }
    } catch (error) {
      Alert.alert('Restore Failed', 'There was an error restoring your purchases.');
    }
  };

  const handleSkip = () => {
    navigation.navigate('MainApp');
  };

  const handleTerms = () => {
    Alert.alert(
      'Terms of Service',
      'By using this app, you agree to our terms of service. This includes:\n\n• Acceptable use of the app\n• Payment terms for premium features\n• Cancellation and refund policies\n• Data usage and privacy\n\nFor full terms, visit our website.',
      [
        { text: 'OK', style: 'default' },
        { text: 'Visit Website', onPress: () => {
          // Here you can add a link to your terms page
        }}
      ]
    );
  };

  const handlePrivacy = () => {
    Alert.alert(
      'Privacy Policy',
      'Your privacy is important to us. We collect and use your data to:\n\n• Provide app functionality\n• Process payments securely\n• Improve user experience\n• Send important updates\n\nWe never sell your personal data to third parties.',
      [
        { text: 'OK', style: 'default' },
        { text: 'Learn More', onPress: () => {
          // Here you can add a link to your privacy policy
        }}
      ]
    );
  };

  const formatPrice = (product) => {
    if (!product) return '';
    
    const price = product.localizedPrice || product.price;
    const period = product.subscriptionPeriod || 'month';
    
    if (product.subscriptionPeriod === 'P1Y') {
      return `${price}/year`;
    } else if (product.subscriptionPeriod === 'P1W') {
      return `${price}/week`;
    } else {
      return `${price}/month`;
    }
  };

  const getProductTitle = (product) => {
    if (!product) return '';
    
    if (product.subscriptionPeriod === 'P1Y') {
      return 'Annual Plan';
    } else if (product.subscriptionPeriod === 'P1W') {
      return 'Weekly Plan';
    } else {
      return 'Monthly Plan';
    }
  };

  const getProductDescription = (product) => {
    if (!product) return '';
    
    if (product.subscriptionPeriod === 'P1Y') {
      return 'Best value - Save 50%';
    } else if (product.subscriptionPeriod === 'P1W') {
      return 'Try for a week';
    } else {
      return 'Most popular';
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading subscription options...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Section - Hero */}
      <LinearGradient
        colors={['#1a1a2e', '#16213e']}
        style={styles.heroSection}
      >
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>
            Unlock Premium Features with{' '}
            <Text style={styles.heroTitleHighlight}>Gradient Pro</Text>
          </Text>
          
          <View style={styles.featuresContainer}>
            <View style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.featureText}>Unlimited gradient creation</Text>
            </View>
            <View style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.featureText}>Premium color palettes</Text>
            </View>
            <View style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.featureText}>Export high-resolution wallpapers</Text>
            </View>
            <View style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.featureText}>Advanced customization tools</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Middle Section - Subscription Options */}
      <ScrollView style={styles.subscriptionSection} showsVerticalScrollIndicator={false}>
        <View style={styles.subscriptionContainer}>
          {paywallProducts.length > 0 ? (
            paywallProducts.map((product, index) => (
              <TouchableOpacity
                key={product.vendorProductId}
                style={[
                  styles.productOption,
                  selectedProduct?.vendorProductId === product.vendorProductId && styles.selectedProduct
                ]}
                onPress={() => setSelectedProduct(product)}
              >
                <View style={styles.productHeader}>
                  <Text style={styles.productTitle}>{getProductTitle(product)}</Text>
                  <Text style={styles.productDescription}>{getProductDescription(product)}</Text>
                </View>
                
                <View style={styles.productPrice}>
                  <Text style={styles.priceText}>{formatPrice(product)}</Text>
                  {selectedProduct?.vendorProductId === product.vendorProductId && (
                    <Ionicons name="checkmark-circle" size={24} color="#667eea" />
                  )}
                </View>
              </TouchableOpacity>
            ))
          ) : (
            // Fallback products if none loaded
            <>
              <TouchableOpacity
                style={[
                  styles.productOption,
                  selectedProduct?.vendorProductId === 'gradiwall_monthly' && styles.selectedProduct
                ]}
                onPress={() => setSelectedProduct({
                  vendorProductId: 'gradiwall_monthly',
                  localizedPrice: '$3.00',
                  subscriptionPeriod: 'P1M',
                  price: 3.00
                })}
              >
                <View style={styles.productHeader}>
                  <Text style={styles.productTitle}>Monthly Plan</Text>
                  <Text style={styles.productDescription}>Most popular</Text>
                </View>
                
                <View style={styles.productPrice}>
                  <Text style={styles.priceText}>$3.00/month</Text>
                  {selectedProduct?.vendorProductId === 'gradiwall_monthly' && (
                    <Ionicons name="checkmark-circle" size={24} color="#667eea" />
                  )}
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.productOption,
                  selectedProduct?.vendorProductId === 'gradiwall_yearly' && styles.selectedProduct
                ]}
                onPress={() => setSelectedProduct({
                  vendorProductId: 'gradiwall_yearly',
                  localizedPrice: '$29.99',
                  subscriptionPeriod: 'P1Y',
                  price: 29.99
                })}
              >
                <View style={styles.productHeader}>
                  <Text style={styles.productTitle}>Annual Plan</Text>
                  <Text style={styles.productDescription}>Best value - Save 50%</Text>
                </View>
                
                <View style={styles.productPrice}>
                  <Text style={styles.priceText}>$29.99/year</Text>
                  {selectedProduct?.vendorProductId === 'gradiwall_yearly' && (
                    <Ionicons name="checkmark-circle" size={24} color="#667eea" />
                  )}
                </View>
              </TouchableOpacity>
            </>
          )}
          
          {/* CTA Button */}
          <TouchableOpacity 
            style={[styles.ctaButton, (!selectedProduct || isPurchasing) && styles.ctaButtonDisabled]} 
            onPress={handlePurchase}
            disabled={isPurchasing}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.ctaGradient}
            >
              {isPurchasing ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Text style={styles.ctaText}>
                    {selectedProduct ? `Subscribe for ${formatPrice(selectedProduct)}` : 'Start Free Trial - $3.00/month'}
                  </Text>
                  <Ionicons name="arrow-forward" size={20} color="#fff" />
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>
          
          <View style={styles.noPaymentContainer}>
            <Ionicons name="time-outline" size={16} color="#fff" />
            <Text style={styles.noPaymentText}>FREE TRIAL INCLUDED</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Section - Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton} onPress={handleTerms}>
          <LinearGradient
            colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
            style={styles.footerButtonGradient}
          >
            <Ionicons name="document-text-outline" size={16} color="#fff" />
            <Text style={styles.footerButtonText}>Terms</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.footerButton} onPress={handleRestore}>
          <LinearGradient
            colors={['rgba(102,126,234,0.2)', 'rgba(118,75,162,0.2)']}
            style={styles.footerButtonGradient}
          >
            <Ionicons name="refresh-outline" size={16} color="#667eea" />
            <Text style={[styles.footerButtonText, { color: '#667eea' }]}>Restore</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.footerButton} onPress={handlePrivacy}>
          <LinearGradient
            colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
            style={styles.footerButtonGradient}
          >
            <Ionicons name="shield-checkmark-outline" size={16} color="#fff" />
            <Text style={styles.footerButtonText}>Privacy</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip for now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0f0f23',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 20,
  },
  heroSection: {
    height: height * 0.5,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 30,
  },
  heroTitleHighlight: {
    color: '#667eea',
  },
  featuresContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  featureText: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
  },
  subscriptionSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  subscriptionContainer: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  productOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedProduct: {
    borderColor: '#667eea',
    backgroundColor: 'rgba(102,126,234,0.1)',
  },
  productHeader: {
    flex: 1,
  },
  productTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  productDescription: {
    color: '#ccc',
    fontSize: 14,
  },
  productPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priceText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  ctaButton: {
    marginTop: 20,
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  ctaButtonDisabled: {
    opacity: 0.5,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 30,
    gap: 10,
  },
  ctaText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  noPaymentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    gap: 8,
  },
  noPaymentText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 12,
  },
  footerButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  footerButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 6,
  },
  footerButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 10,
  },
  skipText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
}); 