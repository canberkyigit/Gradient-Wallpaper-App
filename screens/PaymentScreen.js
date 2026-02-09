import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function PaymentScreen() {
  const navigation = useNavigation();
  const [isTrialEnabled, setIsTrialEnabled] = useState(true);

  const handleStartTrial = () => {
    // Burada payment logic'i olacak
    navigation.navigate('MainApp');
  };

  const handleSkip = () => {
    navigation.navigate('MainApp');
  };

  const handleRestore = () => {
    // Restore purchases logic
    Alert.alert('Restore', 'Restore functionality will be implemented.');
  };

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
          
          <View style={styles.testimonialContainer}>
            <Text style={styles.testimonialText}>
              "This app is amazing! I can create beautiful gradients in seconds. The premium features are totally worth it!"
            </Text>
            <View style={styles.starsContainer}>
              <Ionicons name="star" size={20} color="#FFD700" />
              <Ionicons name="star" size={20} color="#FFD700" />
              <Ionicons name="star" size={20} color="#FFD700" />
              <Ionicons name="star" size={20} color="#FFD700" />
              <Ionicons name="star" size={20} color="#FFD700" />
            </View>
            <Text style={styles.reviewerName}>- Sarah M.</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Middle Section - Subscription Options */}
      <View style={styles.subscriptionSection}>
        <View style={styles.subscriptionContainer}>
          {/* Free Trial Row */}
          <View style={styles.subscriptionRow}>
            <Text style={styles.rowText}>Free Trial Enabled</Text>
            <TouchableOpacity
              style={[styles.toggleSwitch, isTrialEnabled && styles.toggleActive]}
              onPress={() => setIsTrialEnabled(!isTrialEnabled)}
            >
              <View style={[styles.toggleCircle, isTrialEnabled && styles.toggleCircleActive]} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.divider} />
          
          {/* Trial Period Row */}
          <View style={styles.subscriptionRow}>
            <Text style={styles.rowText}>7-Day Free Trial</Text>
            <Text style={styles.priceText}>then $5.00 per month</Text>
          </View>
          
          <View style={styles.divider} />
          
          {/* CTA Button */}
          <TouchableOpacity style={styles.ctaButton} onPress={handleStartTrial}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.ctaGradient}
            >
              <Text style={styles.ctaText}>Try for $0.00</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
          
          <View style={styles.noPaymentContainer}>
            <Ionicons name="time-outline" size={16} color="#fff" />
            <Text style={styles.noPaymentText}>NO PAYMENT NOW</Text>
          </View>
        </View>
      </View>

      {/* Bottom Section - Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton}>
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
        
        <TouchableOpacity style={styles.footerButton}>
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
  heroSection: {
    height: height * 0.6,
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
    marginBottom: 40,
  },
  heroTitleHighlight: {
    color: '#667eea',
  },
  testimonialContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  testimonialText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 15,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  reviewerName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  subscriptionSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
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
  subscriptionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  rowText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  priceText: {
    color: '#ccc',
    fontSize: 14,
  },
  toggleSwitch: {
    width: 50,
    height: 30,
    backgroundColor: '#333',
    borderRadius: 15,
    padding: 2,
  },
  toggleActive: {
    backgroundColor: '#667eea',
  },
  toggleCircle: {
    width: 26,
    height: 26,
    backgroundColor: '#fff',
    borderRadius: 13,
  },
  toggleCircleActive: {
    transform: [{ translateX: 20 }],
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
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