import React, { useEffect, useState } from 'react';
import { TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

export default function FavoriteButton({ gradient }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  const [rotationAnim] = useState(new Animated.Value(0));
  const [glowAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const checkFavorite = async () => {
      const data = await AsyncStorage.getItem('favorites');
      const favs = data ? JSON.parse(data) : [];
      setIsFavorite(favs.some(g => JSON.stringify(g) === JSON.stringify(gradient)));
    };
    checkFavorite();
  }, [gradient]);

  const animatePress = () => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Scale animasyonu
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Rotation animasyonu
    Animated.timing(rotationAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      rotationAnim.setValue(0);
    });
    
    // Glow animasyonu (favori eklenirken)
    if (!isFavorite) {
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const toggleFavorite = async () => {
    // Animasyonu başlat
    animatePress();
    
    const data = await AsyncStorage.getItem('favorites');
    let favs = data ? JSON.parse(data) : [];
    if (isFavorite) {
      favs = favs.filter(g => JSON.stringify(g) !== JSON.stringify(gradient));
    } else {
      favs.push(gradient);
    }
    await AsyncStorage.setItem('favorites', JSON.stringify(favs));
    setIsFavorite(!isFavorite);
  };

  return (
    <TouchableOpacity onPress={toggleFavorite} activeOpacity={0.8}>
      <Animated.View
        style={{
          transform: [
            { scale: scaleAnim },
            {
              rotate: rotationAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '360deg'],
              }),
            },
          ],
          shadowColor: isFavorite ? '#FFD600' : 'transparent',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: glowAnim,
          shadowRadius: 10,
          elevation: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 8],
          }),
        }}
      >
        <Ionicons
          name={isFavorite ? 'star' : 'star-outline'}
          size={28}
          color={isFavorite ? '#FFD600' : '#fff'}
        />
      </Animated.View>
    </TouchableOpacity>
  );
} 