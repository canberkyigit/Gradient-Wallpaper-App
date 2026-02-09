import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppleAuth from '../components/AppleAuth';
import NotificationService from '../components/NotificationService';
import { useSubscription } from '../context/SubscriptionContext';
import { usePremiumFeature } from '../hooks/usePremiumFeature';
import PremiumFeaturePrompt from '../components/PremiumFeaturePrompt';

export default function SettingsScreen() {
  const { isPremium, setIsPremium, profile, restorePurchases } = useSubscription();
  const { checkPremiumAccess, showUpgradePrompt, handleUpgrade, closeUpgradePrompt } = usePremiumFeature();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const profile = await AsyncStorage.getItem('userProfile');
      const notifications = await AsyncStorage.getItem('notificationsEnabled');
      
      setNotificationsEnabled(notifications === 'true');
      
      // Only show if there's a valid Apple Auth profile
      const userProfileData = profile ? JSON.parse(profile) : null;
      if (userProfileData && userProfileData.id && userProfileData.email) {
        setUserProfile(userProfileData);
      } else {
        setUserProfile(null);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handlePremiumToggle = async (value) => {
    if (value && !isPremium) {
      checkPremiumAccess('Premium Features');
      return;
    }
  };

  const handleNotificationToggle = async (value) => {
    setNotificationsEnabled(value);
    await AsyncStorage.setItem('notificationsEnabled', value.toString());
  };

  const handleAuthSuccess = async (credential) => {
    try {
      // Use credential from Apple Auth
      const userProfileData = {
        id: credential.user,
        email: credential.email,
        fullName: credential.fullName,
        isPremium: true
      };
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('userProfile', JSON.stringify(userProfileData));
      await AsyncStorage.setItem('isPremium', 'true');
      
      // Update state
      setUserProfile(userProfileData);
      setIsPremium(true);
      
    } catch (error) {
      console.error('Apple Auth error:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await AsyncStorage.removeItem('userProfile');
      await AsyncStorage.removeItem('isPremium');
      setUserProfile(null);
      setIsPremium(false);
      Alert.alert('Signed Out', 'You have been signed out of your account.');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const handleResetOnboarding = async () => {
    Alert.alert(
      'Reset Onboarding',
      'This will show the onboarding screens again on next app launch. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('hasLaunched');
              Alert.alert('Success', 'Onboarding will be shown on next app launch.');
            } catch (error) {
              console.error('Reset onboarding error:', error);
              Alert.alert('Error', 'Failed to reset onboarding.');
            }
          }
        }
      ]
    );
  };

  const handleTestAds = async () => {
    Alert.alert(
      'Test Ad System',
      'This will reset your download count to 3, allowing you to test the ad system. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Test',
          style: 'default',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('downloadCount');
              Alert.alert('Success', 'Download count reset to 3. You can now test the ad system.');
            } catch (error) {
              console.error('Test ads error:', error);
              Alert.alert('Error', 'Failed to reset download count.');
            }
          }
        }
      ]
    );
  };

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

      {/* User Profile */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        {userProfile && userProfile.id ? (
          <View>
            <View style={styles.profileCard}>
              <Ionicons name="person-circle" size={48} color="#667eea" />
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>
                  {userProfile.fullName?.givenName && userProfile.fullName?.familyName 
                    ? `${userProfile.fullName.givenName} ${userProfile.fullName.familyName}`
                    : userProfile.fullName?.givenName 
                    ? userProfile.fullName.givenName
                    : userProfile.email?.split('@')[0] || 'User'
                  }
                </Text>
                <Text style={styles.profileEmail}>{userProfile.email}</Text>
                {isPremium && (
                  <View style={styles.premiumBadge}>
                    <Ionicons name="star" size={16} color="#FFD600" />
                    <Text style={styles.premiumText}>Premium</Text>
                  </View>
                )}
              </View>
            </View>
            <TouchableOpacity
              style={styles.signOutButton}
              onPress={handleSignOut}
            >
              <Text style={styles.signOutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <AppleAuth onAuthSuccess={handleAuthSuccess} />
        )}
      </View>



      {/* Subscription Management */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Subscription</Text>
        {isPremium ? (
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="star" size={24} color="#FFD700" />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Premium Active</Text>
                <Text style={styles.settingDescription}>You have access to all premium features</Text>
              </View>
            </View>
            <View style={styles.premiumBadge}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            </View>
          </View>
        ) : (
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => checkPremiumAccess('Premium Features')}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="star-outline" size={24} color="#667eea" />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Upgrade to Premium</Text>
                <Text style={styles.settingDescription}>Unlock all premium features</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={styles.settingItem}
          onPress={restorePurchases}
        >
          <View style={styles.settingInfo}>
            <Ionicons name="refresh" size={24} color="#667eea" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Restore Purchases</Text>
              <Text style={styles.settingDescription}>Restore your previous purchases</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="notifications" size={24} color="#667eea" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Daily Inspiration</Text>
              <Text style={styles.settingDescription}>Get new gradient suggestions every day</Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleNotificationToggle}
            trackColor={{ false: '#333', true: '#667eea' }}
            thumbColor={notificationsEnabled ? '#fff' : '#666'}
          />
        </View>
      </View>

      {/* Notification Settings - Removed to keep only Daily Inspiration toggle */}

      {/* Other Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Other</Text>
        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="help-circle" size={24} color="#667eea" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Help</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="star" size={24} color="#667eea" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Rate App</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="share-social" size={24} color="#667eea" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Recommend to Friends</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem} onPress={handleResetOnboarding}>
          <View style={styles.settingInfo}>
            <Ionicons name="refresh" size={24} color="#ff4757" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Reset Onboarding</Text>
              <Text style={styles.settingDescription}>Show onboarding screens again</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem} onPress={handleTestAds}>
          <View style={styles.settingInfo}>
            <Ionicons name="play" size={24} color="#4CAF50" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Test Ad System</Text>
              <Text style={styles.settingDescription}>Reset download count to test ads</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>
      </View>
    </ScrollView>
    
    {/* Premium Feature Prompt */}
    <PremiumFeaturePrompt
      isVisible={showUpgradePrompt}
      onClose={closeUpgradePrompt}
      onUpgrade={handleUpgrade}
      title="Upgrade to Premium"
      description="Unlock all premium features and create unlimited beautiful gradients."
      features={[
        "Unlimited gradient creation",
        "Premium color palettes",
        "Export high-resolution wallpapers",
        "Advanced customization tools",
        "Cloud sync across devices"
      ]}
    />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18181c',
  },
  contentContainer: {
    paddingBottom: 120, // Extra padding for tab bar
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
    marginHorizontal: 20,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23242a',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  premiumText: {
    color: '#FFD600',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#23242a',
    marginHorizontal: 20,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 16,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  signOutButton: {
    marginHorizontal: 20,
    marginTop: 12,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#23242a',
    borderRadius: 8,
  },
  signOutText: {
    color: '#ff4757',
    fontSize: 14,
    fontWeight: '600',
  },
}); 