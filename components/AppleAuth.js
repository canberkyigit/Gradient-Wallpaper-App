import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

export default function AppleAuth({ onAuthSuccess, onAuthError }) {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    checkAppleAuthAvailability();
  }, []);

  const checkAppleAuthAvailability = async () => {
    const available = await AppleAuthentication.isAvailableAsync();
    setIsAvailable(available);
  };

  const handleAppleSignIn = async () => {
    try {
      setIsAuthenticating(true);
      
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      // Save user information
      await AsyncStorage.setItem('userProfile', JSON.stringify({
        id: credential.user,
        email: credential.email,
        fullName: credential.fullName,
        isPremium: true, // Users who sign in with Apple are premium
      }));

      // Activate premium features
      await AsyncStorage.setItem('isPremium', 'true');
      
      Alert.alert(
        'Welcome! 🎉',
        'Your premium features have been activated.',
        [{ text: 'OK' }]
      );

      onAuthSuccess?.(credential);
      
    } catch (error) {
      if (error.code === 'ERR_CANCELED') {
        // User canceled
      } else {
        Alert.alert('Error', 'An error occurred while signing in.');
        onAuthError?.(error);
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await AsyncStorage.removeItem('userProfile');
      await AsyncStorage.removeItem('isPremium');
      Alert.alert('Signed Out', 'You have been signed out of your account.');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Don't show if Apple Auth is not available on iOS
  if (Platform.OS !== 'ios' || !isAvailable) {
    return (
      <View style={styles.container}>
        <Text style={styles.notAvailableText}>
          Apple Sign In is not available on this device
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.appleButton}
        onPress={handleAppleSignIn}
        disabled={isAuthenticating}
      >
        <Ionicons name="logo-apple" size={24} color="#fff" />
        <Text style={styles.buttonText}>
          {isAuthenticating ? 'Signing in...' : 'Sign in with Apple'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.signOutButton}
        onPress={handleSignOut}
      >
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  appleButton: {
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  signOutButton: {
    padding: 12,
    alignItems: 'center',
  },
  signOutText: {
    color: '#666',
    fontSize: 14,
  },
  notAvailableText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
}); 