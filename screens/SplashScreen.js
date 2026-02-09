import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  ScrollView,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animations = [
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ];

    Animated.parallel(animations).start();

    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    // Continuous rotation animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();

    // Navigate to onboarding after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Animated Background */}
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e', '#16213e', '#0f0f23']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Floating Gradient Orbs */}
      <Animated.View
        style={[
          styles.floatingOrb1,
          {
            transform: [{ rotate: spin }],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(102, 126, 234, 0.4)', 'rgba(118, 75, 162, 0.4)']}
          style={styles.orb}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingOrb2,
          {
            transform: [{ rotate: spin }],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(240, 147, 251, 0.3)', 'rgba(245, 87, 108, 0.3)']}
          style={styles.orb}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingOrb3,
          {
            transform: [{ rotate: spin }],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(79, 172, 254, 0.2)', 'rgba(0, 242, 254, 0.2)']}
          style={styles.orb}
        />
      </Animated.View>

      {/* Main Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateY: slideAnim },
            ],
          },
        ]}
      >
        {/* App Icon */}
        <LinearGradient
          colors={['#667eea', '#764ba2', '#f093fb']}
          style={styles.appIcon}
        >
          <Image 
            source={require('../assets/GradiWall_1024x1024.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </LinearGradient>

        {/* Tagline */}
        <Text style={styles.tagline}>Create. Design. Inspire.</Text>
      </Animated.View>

      {/* Loading Indicator */}
      <Animated.View
        style={[
          styles.loadingContainer,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <View style={styles.loadingBarContainer}>
          <View style={styles.loadingBarBackground}>
            <Animated.View 
              style={[
                styles.loadingBarFill,
                {
                  width: progressWidth,
                },
              ]} 
            />
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingOrb1: {
    position: 'absolute',
    top: height * 0.1,
    right: -100,
    width: 300,
    height: 300,
  },
  floatingOrb2: {
    position: 'absolute',
    bottom: height * 0.2,
    left: -80,
    width: 200,
    height: 200,
  },
  floatingOrb3: {
    position: 'absolute',
    top: height * 0.6,
    right: -60,
    width: 150,
    height: 150,
  },
  orb: {
    width: '100%',
    height: '100%',
    borderRadius: 150,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  appIcon: {
    width: 200,
    height: 200,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '400',
    textAlign: 'center',
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 100,
  },
  loadingBarContainer: {
    width: 200,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  loadingBarBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
  },
  loadingBarFill: {
    height: '100%',
    backgroundColor: '#667eea',
    borderRadius: 3,
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
});

export default SplashScreen; 