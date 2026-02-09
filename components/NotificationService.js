import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

// Set notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function NotificationService() {
  const [expoPushToken, setExpoPushToken] = useState('');
  const [notification, setNotification] = useState(false);

  useEffect(() => {
    registerForPushNotificationsAsync();
    
    // Notification listener
    const notificationListener = Notifications.addNotificationReceivedListener(notification => {
      setNotification(notification);
    });

    // Notification response listener
    const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
      // Actions to perform when notification is tapped
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, []);

  const registerForPushNotificationsAsync = async () => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        Alert.alert('Notification Permission', 'You need to grant permission to receive notifications.');
        return;
      }
      
      // Try to get token for Expo Go
      try {
        const token = await Notifications.getExpoPushTokenAsync({
          projectId: 'gradiwall', // New app name
        });
        setExpoPushToken(token.data);
        await AsyncStorage.setItem('pushToken', token.data);
      } catch (tokenError) {
        // Notifications can still work even if token cannot be obtained
      }
      
    } catch (error) {
      console.error('Notification registration error:', error);
    }
  };

  // Daily gradient inspiration notification
  const scheduleDailyInspiration = async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "🎨 Daily Gradient Inspiration",
          body: "We have a great gradient suggestion for today! Open the app and discover new colors.",
          data: { type: 'daily_inspiration' },
        },
        trigger: {
          hour: 10, // Every day at 10 AM
          minute: 0,
          repeats: true,
        },
      });
      
      Alert.alert('Success', 'Your daily notifications have been activated!');
    } catch (error) {
      console.error('Notification scheduling error:', error);
    }
  };

  // Premium feature reminder
  const schedulePremiumReminder = async () => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "⭐ Premium Features",
          body: "Upgrade to premium for more gradients and special effects!",
          data: { type: 'premium_reminder' },
        },
        trigger: {
          seconds: 5, // 5 seconds later (for testing)
        },
      });
    } catch (error) {
      console.error('Premium reminder error:', error);
    }
  };

  // Send instant notification (for testing)
  const sendTestNotification = async () => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "🎉 New Feature!",
          body: "New gradient effects have been added. Try them now!",
          data: { type: 'new_feature' },
        },
        trigger: null, // Send immediately
      });
    } catch (error) {
      console.error('Test notification error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notification Settings</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={scheduleDailyInspiration}
      >
        <Ionicons name="notifications" size={24} color="#fff" />
        <Text style={styles.buttonText}>Daily Inspiration Notifications</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={schedulePremiumReminder}
      >
        <Ionicons name="star" size={24} color="#fff" />
        <Text style={styles.buttonText}>Premium Reminders</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.testButton}
        onPress={sendTestNotification}
      >
        <Ionicons name="flash" size={20} color="#fff" />
        <Text style={styles.testButtonText}>Send Test Notification</Text>
      </TouchableOpacity>
      
      {expoPushToken ? (
        <Text style={styles.tokenText}>
          Token: {expoPushToken.substring(0, 20)}...
        </Text>
      ) : (
        <Text style={styles.tokenText}>Loading token...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#667eea',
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
  testButton: {
    backgroundColor: '#764ba2',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  testButtonText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 6,
  },
  tokenText: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
  },
}); 