import React, { useState, useEffect } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Share, Text } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import PalettesScreen from './screens/PalettesScreen';
import SettingsScreen from './screens/SettingsScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import SplashScreen from './screens/SplashScreen';
import AdaptyPaymentScreen from './screens/AdaptyPaymentScreen';
import { StatusBar } from 'expo-status-bar';
import TabBarIcon from './components/TabBarIcon';
import AnimatedTabButton from './components/AnimatedTabButton';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FastPreviewProvider, useFastPreview } from './context/FastPreviewContext';
import { ShareProvider, useShare } from './context/ShareContext';
import { SubscriptionProvider } from './context/SubscriptionContext';
import { TouchableOpacity } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming,
  interpolate,
  Easing
} from 'react-native-reanimated';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MyTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#fff', // Beyaz vurgu
    card: '#23242a',
    background: '#18181c',
    text: '#fff',
    border: '#23242a',
    notification: '#fff',
  },
};

const MainApp = () => {
  const { isFastPreviewMode } = useFastPreview();
  const { shareFunction } = useShare();
  
  // Tab bar animasyonu
  const tabBarOpacity = useSharedValue(1);
  const tabBarTranslateY = useSharedValue(0);
  const tabBarScale = useSharedValue(1);
  
  React.useEffect(() => {
    if (isFastPreviewMode) {
      tabBarOpacity.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.cubic) });
      tabBarTranslateY.value = withTiming(100, { duration: 300, easing: Easing.out(Easing.cubic) });
      tabBarScale.value = withTiming(0.9, { duration: 300, easing: Easing.out(Easing.cubic) });
    } else {
      tabBarOpacity.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
      tabBarTranslateY.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.cubic) });
      tabBarScale.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
    }
  }, [isFastPreviewMode]);
  
  const tabBarAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: tabBarOpacity.value,
      transform: [
        { translateY: tabBarTranslateY.value },
        { scale: tabBarScale.value }
      ],
    };
  });
  
  const handleSharePress = async () => {
    if (shareFunction) {
      await shareFunction();
    } else {
      // Fallback: normal share
      try {
        await Share.share({
          message: 'Check out this amazing gradient wallpaper!',
          url: 'https://your-app-store-link.com',
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    }
  };
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: [
          {
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 24,
            height: 80,
            backgroundColor: '#23242aee',
            borderTopColor: 'transparent',
            borderRadius: 32,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.18,
            shadowRadius: 16,
            elevation: 12,
            borderWidth: 0,
          },
          tabBarAnimatedStyle
        ],
        tabBarIcon: ({ color, size, focused }) => {
          let name;
          if (route.name === 'Home') name = 'Home';
          else if (route.name === 'Favorites') name = 'Favorites';
          else if (route.name === 'Palettes') name = 'Palettes';
          else if (route.name === 'Share') name = 'Share';
          else if (route.name === 'Settings') name = 'Settings';
          return <TabBarIcon name={name} color={color} focused={focused} />;
        },
        tabBarLabel: ({ focused, color }) => {
          let label;
          if (route.name === 'Home') label = 'Home';
          else if (route.name === 'Favorites') label = 'Favorites';
          else if (route.name === 'Palettes') label = 'Palettes';
          else if (route.name === 'Share') label = 'Share';
          else if (route.name === 'Settings') label = 'Settings';
          
          return (
            <Animated.Text style={{
              color: color,
              fontSize: 13,
              fontWeight: '600',
              textAlign: 'center',
              marginTop: 15,
              marginBottom: -8,
              transform: [{ scale: focused ? 1.1 : 1 }],
              opacity: focused ? 1 : 0.8,
            }}>
              {label}
            </Animated.Text>
          );
        },
        tabBarLabelStyle: {
          fontWeight: '600',
          fontSize: 13,
          textAlign: 'center',
          alignSelf: 'center',
          marginTop: 15,
          marginBottom: -8,
        },
        tabBarLabelPosition: 'below-icon',
        tabBarItemStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 28,
          paddingBottom: 0,
          paddingHorizontal: 0,
        },
        tabBarButton: (props) => {
          const { children, onPress, accessibilityState } = props;
          const isSelected = accessibilityState?.selected;
          
          return (
            <Animated.View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.8}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingTop: 28,
                  paddingBottom: 0,
                  paddingHorizontal: 0,
                }}
              >
                {children}
              </TouchableOpacity>
            </Animated.View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ unmountOnBlur: true }} />
      <Tab.Screen name="Palettes" component={PalettesScreen} options={{ unmountOnBlur: true }} />
      <Tab.Screen 
        name="Share" 
        component={HomeScreen} // Dummy component, we'll handle the press
        options={{ 
          unmountOnBlur: true,
          tabBarButton: (props) => (
            <TouchableOpacity
              {...props}
              onPress={handleSharePress}
              style={[props.style, { flex: 1, alignItems: 'center', justifyContent: 'center' }]}
              activeOpacity={0.8}
            />
          ),
        }} 
      />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ unmountOnBlur: true }} />
    </Tab.Navigator>
  );
};

export default function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);

  useEffect(() => {
    checkFirstLaunch();
  }, []);

  const checkFirstLaunch = async () => {
    try {
      const hasLaunched = await AsyncStorage.getItem('hasLaunched');
      if (hasLaunched === null) {
        setIsFirstLaunch(true);
      } else {
        setIsFirstLaunch(false);
      }
    } catch (error) {
      setIsFirstLaunch(true);
    }
  };

  const handleOnboardingComplete = async () => {
    try {
      await AsyncStorage.setItem('hasLaunched', 'true');
      setIsFirstLaunch(false);
    } catch (error) {
      console.error('Error saving launch state:', error);
    }
  };

  if (isFirstLaunch === null) {
    return null; // Loading state
  }

  return (
    <SubscriptionProvider>
      <ShareProvider>
        <FastPreviewProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer theme={MyTheme}>
              <StatusBar style="light" />
              <Stack.Navigator 
                screenOptions={{ 
                  headerShown: false,
                  gestureEnabled: false,
                  gestureDirection: 'horizontal'
                }}
              >
                {isFirstLaunch ? (
                  <>
                    <Stack.Screen name="Splash" component={SplashScreen} />
                    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                    <Stack.Screen name="MainApp" component={MainApp} />
                    <Stack.Screen name="Payment" component={AdaptyPaymentScreen} />
                  </>
                ) : (
                  <>
                    <Stack.Screen name="MainApp" component={MainApp} />
                    <Stack.Screen name="Payment" component={AdaptyPaymentScreen} />
                  </>
                )}
              </Stack.Navigator>
            </NavigationContainer>
          </GestureHandlerRootView>
        </FastPreviewProvider>
      </ShareProvider>
    </SubscriptionProvider>
  );
}
