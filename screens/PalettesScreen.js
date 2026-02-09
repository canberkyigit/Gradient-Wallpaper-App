import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, Modal, TextInput, Dimensions, FlatList, Animated, StatusBar, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSubscription } from '../context/SubscriptionContext';

const { width, height } = Dimensions.get('window');

const defaultPalettes = [
  {
    group: 'Retro',
    data: [
      ['#FF5F6D', '#FFC371'],
      ['#43C6AC', '#191654'],
      ['#F7971E', '#FFD200'],
    ],
    isPremium: true,
  },
  {
    group: 'Minimalist',
    data: [
      ['#23242a', '#FFD600'],
      ['#ECE9E6', '#FFFFFF'],
      ['#B6CEE8', '#F578DC'],
    ],
    isPremium: true,
  },
  {
    group: 'Summer',
    data: [
      ['#FCE38A', '#F38181'],
      ['#A1FFCE', '#FAFFD1'],
      ['#FAD961', '#F76B1C'],
    ],
    isPremium: true,
  },
  {
    group: 'Autumn',
    data: [
      ['#FFB347', '#FFCC33'],
      ['#D38312', '#A83279'],
      ['#F2994A', '#F2C94C'],
    ],
    isPremium: true,
  },
  {
    group: 'Winter',
    data: [
      ['#83A4D4', '#B6FBFF'],
      ['#C9D6FF', '#E2E2E2'],
      ['#4B79A1', '#283E51'],
    ],
    isPremium: true,
  },
  {
    group: 'Spring',
    data: [
      ['#F7971E', '#FFD200'],
      ['#43E97B', '#38F9D7'],
      ['#FCE38A', '#F38181'],
    ],
    isPremium: true,
  },
  {
    group: 'Ocean',
    data: [
      ['#667eea', '#764ba2'],
      ['#4facfe', '#00f2fe'],
      ['#43e97b', '#38f9d7'],
    ],
    isPremium: true,
  },
  {
    group: 'Sunset',
    data: [
      ['#fa709a', '#fee140'],
      ['#ff9a9e', '#fecfef'],
      ['#ffecd2', '#fcb69f'],
    ],
    isPremium: true,
  },
  {
    group: 'Neon',
    data: [
      ['#ff006e', '#8338ec'],
      ['#06ffa5', '#00d4ff'],
      ['#ffbe0b', '#fb5607'],
    ],
    isPremium: true,
  },
  {
    group: 'Forest',
    data: [
      ['#134e5e', '#71b280'],
      ['#2d5016', '#8fbc8f'],
      ['#228b22', '#32cd32'],
    ],
    isPremium: true,
  },
  {
    group: 'Desert',
    data: [
      ['#f093fb', '#f5576c'],
      ['#ffecd2', '#fcb69f'],
      ['#ff9a9e', '#fecfef'],
    ],
    isPremium: true,
  },
  {
    group: 'Aurora',
    data: [
      ['#667eea', '#764ba2'],
      ['#f093fb', '#f5576c'],
      ['#4facfe', '#00f2fe'],
    ],
    isPremium: true,
  },
  {
    group: 'Midnight',
    data: [
      ['#0c0c0c', '#667eea'],
      ['#1a1a2e', '#16213e'],
      ['#23242a', '#4b79a1'],
    ],
    isPremium: true,
  },
  {
    group: 'Candy',
    data: [
      ['#ff9a9e', '#fecfef'],
      ['#a8edea', '#fed6e3'],
      ['#ffecd2', '#fcb69f'],
    ],
    isPremium: true,
  },
  {
    group: 'Tech',
    data: [
      ['#667eea', '#764ba2'],
      ['#4facfe', '#00f2fe'],
      ['#43e97b', '#38f9d7'],
    ],
    isPremium: true,
  },
  {
    group: 'Vintage',
    data: [
      ['#ffecd2', '#fcb69f'],
      ['#a8edea', '#fed6e3'],
      ['#ff9a9e', '#fecfef'],
    ],
    isPremium: true,
  },
  {
    group: 'Cyberpunk',
    data: [
      ['#ff006e', '#8338ec'],
      ['#06ffa5', '#00d4ff'],
      ['#ffbe0b', '#fb5607'],
    ],
    isPremium: true,
  },
  {
    group: 'Pastel Dreams',
    data: [
      ['#ff9a9e', '#fecfef'],
      ['#a8edea', '#fed6e3'],
      ['#ffecd2', '#fcb69f'],
    ],
    isPremium: true,
  },
  {
    group: 'Fire & Ice',
    data: [
      ['#ff6b6b', '#feca57'],
      ['#ff9ff3', '#feca57'],
      ['#48cae4', '#90e0ef'],
    ],
    isPremium: true,
  },
  {
    group: 'Golden Hour',
    data: [
      ['#ffd89b', '#19547b'],
      ['#ffecd2', '#fcb69f'],
      ['#ff9a9e', '#fecfef'],
    ],
    isPremium: true,
  },
  {
    group: 'Electric Blue',
    data: [
      ['#4facfe', '#00f2fe'],
      ['#43e97b', '#38f9d7'],
      ['#667eea', '#764ba2'],
    ],
    isPremium: true,
  },
  {
    group: 'Purple Haze',
    data: [
      ['#667eea', '#764ba2'],
      ['#f093fb', '#f5576c'],
      ['#4facfe', '#00f2fe'],
    ],
    isPremium: true,
  },
  {
    group: 'Tropical Paradise',
    data: [
      ['#43e97b', '#38f9d7'],
      ['#fa709a', '#fee140'],
      ['#ff9a9e', '#fecfef'],
    ],
    isPremium: true,
  },
  {
    group: 'Midnight Storm',
    data: [
      ['#0c0c0c', '#667eea'],
      ['#1a1a2e', '#16213e'],
      ['#23242a', '#4b79a1'],
    ],
    isPremium: true,
  },
  {
    group: 'Rose Gold',
    data: [
      ['#ff9a9e', '#fecfef'],
      ['#ffecd2', '#fcb69f'],
      ['#a8edea', '#fed6e3'],
    ],
    isPremium: true,
  },
  {
    group: 'Emerald City',
    data: [
      ['#134e5e', '#71b280'],
      ['#2d5016', '#8fbc8f'],
      ['#228b22', '#32cd32'],
    ],
    isPremium: true,
  },
  {
    group: 'Cosmic Dust',
    data: [
      ['#8a2be2', '#9370db'],
      ['#da70d6', '#dda0dd'],
      ['#b0c4de', '#87ceeb'],
    ],
    isPremium: true,
  },
  {
    group: 'Sunset Boulevard',
    data: [
      ['#fa709a', '#fee140'],
      ['#ff9a9e', '#fecfef'],
      ['#ffecd2', '#fcb69f'],
    ],
    isPremium: true,
  },
  {
    group: 'Ocean Depths',
    data: [
      ['#00ff88', '#00ccff'],
      ['#ff0088', '#ff6600'],
      ['#8800ff', '#00ffff'],
    ],
    isPremium: true,
  },
  {
    group: 'Neon Nights',
    data: [
      ['#00ffff', '#00bfff'],
      ['#ff00ff', '#ff1493'],
      ['#ffff00', '#ffd700'],
    ],
    isPremium: true,
  },
  {
    group: 'Desert Mirage',
    data: [
      ['#f4a460', '#d2b48c'],
      ['#deb887', '#f5deb3'],
      ['#daa520', '#bdb76b'],
    ],
    isPremium: true,
  },
  {
    group: 'Aurora Borealis',
    data: [
      ['#ff6b35', '#f7931e'],
      ['#ffd23f', '#f7931e'],
      ['#06ffa5', '#00d4ff'],
    ],
    isPremium: true,
  },
  {
    group: 'Candy Land',
    data: [
      ['#ff69b4', '#ff1493'],
      ['#ffb6c1', '#ff69b4'],
      ['#ffc0cb', '#ffb6c1'],
    ],
    isPremium: true,
  },
  {
    group: 'Tech Matrix',
    data: [
      ['#00ff00', '#00cc00'],
      ['#00ffff', '#00bfff'],
      ['#ff00ff', '#ff1493'],
    ],
    isPremium: true,
  },
  {
    group: 'Vintage Film',
    data: [
      ['#8b4513', '#a0522d'],
      ['#cd853f', '#deb887'],
      ['#f4a460', '#d2b48c'],
    ],
    isPremium: true,
  },
  {
    group: 'Mystic Forest',
    data: [
      ['#228b22', '#32cd32'],
      ['#006400', '#228b22'],
      ['#556b2f', '#6b8e23'],
    ],
    isPremium: true,
  },
  {
    group: 'Electric Storm',
    data: [
      ['#4169e1', '#1e90ff'],
      ['#00bfff', '#87ceeb'],
      ['#4682b4', '#5f9ea0'],
    ],
    isPremium: true,
  },
  {
    group: 'Arctic Frost',
    data: [
      ['#e3f2fd', '#bbdefb'],
      ['#f3e5f5', '#e1bee7'],
      ['#e8f5e8', '#c8e6c9'],
    ],
    isPremium: true,
  },
  {
    group: 'Neon Galaxy',
    data: [
      ['#ff006e', '#8338ec'],
      ['#06ffa5', '#00d4ff'],
      ['#ffbe0b', '#fb5607'],
    ],
    isPremium: true,
  },
  {
    group: 'Digital Dreams',
    data: [
      ['#00ff88', '#00ccff'],
      ['#ff0088', '#ff6600'],
      ['#8800ff', '#00ffff'],
    ],
    isPremium: true,
  },
  {
    group: 'Cosmic Storm',
    data: [
      ['#9932cc', '#8a2be2'],
      ['#9370db', '#ba55d3'],
      ['#da70d6', '#dda0dd'],
    ],
    isPremium: true,
  },
  {
    group: 'Amber Glow',
    data: [
      ['#ff8f00', '#ffa000'],
      ['#f57c00', '#ff8f00'],
      ['#ef6c00', '#f57c00'],
    ],
    isPremium: true,
  },
  {
    group: 'Violet Dreams',
    data: [
      ['#7b1fa2', '#8e24aa'],
      ['#6a1b9a', '#7b1fa2'],
      ['#4a148c', '#6a1b9a'],
    ],
    isPremium: true,
  },
  {
    group: 'Copper Sunset',
    data: [
      ['#d84315', '#e64a19'],
      ['#bf360c', '#d84315'],
      ['#a23721', '#bf360c'],
    ],
    isPremium: true,
  },
  {
    group: 'Teal Ocean',
    data: [
      ['#00695c', '#00796b'],
      ['#004d40', '#00695c'],
      ['#00251a', '#004d40'],
    ],
    isPremium: true,
  },
  {
    group: 'Rose Petals',
    data: [
      ['#c2185b', '#d81b60'],
      ['#ad1457', '#c2185b'],
      ['#880e4f', '#ad1457'],
    ],
    isPremium: true,
  },
  {
    group: 'Lime Zest',
    data: [
      ['#827717', '#9fa527'],
      ['#6d4c41', '#827717'],
      ['#4e342e', '#6d4c41'],
    ],
    isPremium: true,
  },
  {
    group: 'Indigo Twilight',
    data: [
      ['#283593', '#303f9f'],
      ['#1a237e', '#283593'],
      ['#0d47a1', '#1a237e'],
    ],
    isPremium: true,
  },
  {
    group: 'Coral Reef',
    data: [
      ['#ff5722', '#f4511e'],
      ['#e64a19', '#ff5722'],
      ['#d84315', '#e64a19'],
    ],
    isPremium: true,
  },
  {
    group: 'Jade Garden',
    data: [
      ['#2e7d32', '#388e3c'],
      ['#1b5e20', '#2e7d32'],
      ['#0d4f14', '#1b5e20'],
    ],
    isPremium: true,
  },
  {
    group: 'Ruby Fire',
    data: [
      ['#c62828', '#d32f2f'],
      ['#b71c1c', '#c62828'],
      ['#a23721', '#b71c1c'],
    ],
    isPremium: true,
  },
  {
    group: 'Azure Sky',
    data: [
      ['#1976d2', '#1e88e5'],
      ['#1565c0', '#1976d2'],
      ['#0d47a1', '#1565c0'],
    ],
    isPremium: true,
  },
  {
    group: 'Golden Sands',
    data: [
      ['#f57f17', '#ff8f00'],
      ['#ef6c00', '#f57f17'],
      ['#e65100', '#ef6c00'],
    ],
    isPremium: true,
  },
  {
    group: 'Purple Rain',
    data: [
      ['#6a1b9a', '#7b1fa2'],
      ['#4a148c', '#6a1b9a'],
      ['#311b92', '#4a148c'],
    ],
    isPremium: true,
  },
  {
    group: 'Bronze Age',
    data: [
      ['#8d6e63', '#a1887f'],
      ['#6d4c41', '#8d6e63'],
      ['#4e342e', '#6d4c41'],
    ],
    isPremium: true,
  },
  {
    group: 'Turquoise Lagoon',
    data: [
      ['#00695c', '#00838f'],
      ['#004d40', '#00695c'],
      ['#00251a', '#004d40'],
    ],
    isPremium: true,
  },
  {
    group: 'Cherry Blossom',
    data: [
      ['#e91e63', '#f06292'],
      ['#c2185b', '#e91e63'],
      ['#ad1457', '#c2185b'],
    ],
    isPremium: true,
  },
  {
    group: 'Steel Blue',
    data: [
      ['#455a64', '#546e7a'],
      ['#37474f', '#455a64'],
      ['#263238', '#37474f'],
    ],
    isPremium: true,
  },
  {
    group: 'Orange Crush',
    data: [
      ['#ff9800', '#ffa726'],
      ['#f57c00', '#ff9800'],
      ['#ef6c00', '#f57c00'],
    ],
    isPremium: true,
  },
  {
    group: 'Deep Purple',
    data: [
      ['#512da8', '#673ab7'],
      ['#4527a0', '#512da8'],
      ['#311b92', '#4527a0'],
    ],
    isPremium: true,
  },
  {
    group: 'Mint Fresh',
    data: [
      ['#4caf50', '#66bb6a'],
      ['#388e3c', '#4caf50'],
      ['#2e7d32', '#388e3c'],
    ],
    isPremium: true,
  },
  {
    group: 'Blood Red',
    data: [
      ['#d32f2f', '#f44336'],
      ['#c62828', '#d32f2f'],
      ['#b71c1c', '#c62828'],
    ],
    isPremium: true,
  },
  {
    group: 'Navy Blue',
    data: [
      ['#0d47a1', '#1565c0'],
      ['#002171', '#0d47a1'],
      ['#000051', '#002171'],
    ],
    isPremium: true,
  },
  {
    group: 'Honey Gold',
    data: [
      ['#ffa000', '#ffb300'],
      ['#ff8f00', '#ffa000'],
      ['#f57c00', '#ff8f00'],
    ],
    isPremium: true,
  },
  {
    group: 'Lavender Mist',
    data: [
      ['#9575cd', '#b39ddb'],
      ['#7e57c2', '#9575cd'],
      ['#673ab7', '#7e57c2'],
    ],
    isPremium: true,
  },
  {
    group: 'Copper Penny',
    data: [
      ['#d84315', '#e64a19'],
      ['#bf360c', '#d84315'],
      ['#a23721', '#bf360c'],
    ],
    isPremium: true,
  },
  {
    group: 'Sea Green',
    data: [
      ['#00695c', '#00796b'],
      ['#004d40', '#00695c'],
      ['#00251a', '#004d40'],
    ],
    isPremium: true,
  },
  {
    group: 'Hot Pink',
    data: [
      ['#e91e63', '#f06292'],
      ['#c2185b', '#e91e63'],
      ['#ad1457', '#c2185b'],
    ],
    isPremium: true,
  },
  {
    group: 'Olive Drab',
    data: [
      ['#827717', '#9fa527'],
      ['#6d4c41', '#827717'],
      ['#4e342e', '#6d4c41'],
    ],
    isPremium: true,
  },
  {
    group: 'Royal Blue',
    data: [
      ['#283593', '#303f9f'],
      ['#1a237e', '#283593'],
      ['#0d47a1', '#1a237e'],
    ],
    isPremium: true,
  },
  {
    group: 'Tangerine',
    data: [
      ['#ff5722', '#f4511e'],
      ['#e64a19', '#ff5722'],
      ['#d84315', '#e64a19'],
    ],
    isPremium: true,
  },
  {
    group: 'Forest Green',
    data: [
      ['#2e7d32', '#388e3c'],
      ['#1b5e20', '#2e7d32'],
      ['#0d4f14', '#1b5e20'],
    ],
    isPremium: true,
  },
  {
    group: 'Crimson Red',
    data: [
      ['#c62828', '#d32f2f'],
      ['#b71c1c', '#c62828'],
      ['#a23721', '#b71c1c'],
    ],
    isPremium: true,
  },
  {
    group: 'Sky Blue',
    data: [
      ['#1976d2', '#1e88e5'],
      ['#1565c0', '#1976d2'],
      ['#0d47a1', '#1565c0'],
    ],
    isPremium: true,
  },
  {
    group: 'Amber Light',
    data: [
      ['#f57f17', '#ff8f00'],
      ['#ef6c00', '#f57f17'],
      ['#e65100', '#ef6c00'],
    ],
    isPremium: true,
  },
  {
    group: 'Violet Storm',
    data: [
      ['#6a1b9a', '#7b1fa2'],
      ['#4a148c', '#6a1b9a'],
      ['#311b92', '#4a148c'],
    ],
    isPremium: true,
  },
  {
    group: 'Brown Earth',
    data: [
      ['#8d6e63', '#a1887f'],
      ['#6d4c41', '#8d6e63'],
      ['#4e342e', '#6d4c41'],
    ],
    isPremium: true,
  },
  {
    group: 'Aqua Marine',
    data: [
      ['#00695c', '#00838f'],
      ['#004d40', '#00695c'],
      ['#00251a', '#004d40'],
    ],
    isPremium: true,
  },
  {
    group: 'Magenta Pulse',
    data: [
      ['#e91e63', '#f06292'],
      ['#c2185b', '#e91e63'],
      ['#ad1457', '#c2185b'],
    ],
    isPremium: true,
  },
  {
    group: 'Slate Gray',
    data: [
      ['#455a64', '#546e7a'],
      ['#37474f', '#455a64'],
      ['#263238', '#37474f'],
    ],
    isPremium: true,
  },
  {
    group: 'Sunset Orange',
    data: [
      ['#ff9800', '#ffa726'],
      ['#f57c00', '#ff9800'],
      ['#ef6c00', '#f57c00'],
    ],
    isPremium: true,
  },
  {
    group: 'Electric Purple',
    data: [
      ['#512da8', '#673ab7'],
      ['#4527a0', '#512da8'],
      ['#311b92', '#4527a0'],
    ],
    isPremium: true,
  },
  {
    group: 'Fire Engine Red',
    data: [
      ['#d32f2f', '#f44336'],
      ['#c62828', '#d32f2f'],
      ['#b71c1c', '#c62828'],
    ],
    isPremium: true,
  },
  {
    group: 'Deep Ocean',
    data: [
      ['#0d47a1', '#1565c0'],
      ['#002171', '#0d47a1'],
      ['#000051', '#002171'],
    ],
    isPremium: true,
  },
  {
    group: 'Golden Honey',
    data: [
      ['#ffa000', '#ffb300'],
      ['#ff8f00', '#ffa000'],
      ['#f57c00', '#ff8f00'],
    ],
    isPremium: true,
  },
  {
    group: 'Lavender Fields',
    data: [
      ['#9575cd', '#b39ddb'],
      ['#7e57c2', '#9575cd'],
      ['#673ab7', '#7e57c2'],
    ],
    isPremium: true,
  },
  {
    group: 'Copper Wire',
    data: [
      ['#d84315', '#e64a19'],
      ['#bf360c', '#d84315'],
      ['#a23721', '#bf360c'],
    ],
    isPremium: true,
  },
  {
    group: 'Neon Pink',
    data: [
      ['#ff1493', '#ff69b4'],
      ['#ff00ff', '#ff1493'],
      ['#ff0080', '#ff1493'],
    ],
    isPremium: true,
  },
  {
    group: 'Army Green',
    data: [
      ['#827717', '#9fa527'],
      ['#6d4c41', '#827717'],
      ['#4e342e', '#6d4c41'],
    ],
    isPremium: true,
  },
  {
    group: 'Royal Navy',
    data: [
      ['#283593', '#303f9f'],
      ['#1a237e', '#283593'],
      ['#0d47a1', '#1a237e'],
    ],
    isPremium: true,
  },
  {
    group: 'Burning Orange',
    data: [
      ['#ff5722', '#f4511e'],
      ['#e64a19', '#ff5722'],
      ['#d84315', '#e64a19'],
    ],
    isPremium: true,
  },
  {
    group: 'Pine Forest',
    data: [
      ['#2e7d32', '#388e3c'],
      ['#1b5e20', '#2e7d32'],
      ['#0d4f14', '#1b5e20'],
    ],
    isPremium: true,
  },
  {
    group: 'Scarlet Red',
    data: [
      ['#c62828', '#d32f2f'],
      ['#b71c1c', '#c62828'],
      ['#a23721', '#b71c1c'],
    ],
    isPremium: true,
  },
  {
    group: 'Amber Fire',
    data: [
      ['#f57f17', '#ff8f00'],
      ['#ef6c00', '#f57f17'],
      ['#e65100', '#ef6c00'],
    ],
    isPremium: true,
  },
  {
    group: 'Terra Cotta',
    data: [
      ['#8d6e63', '#a1887f'],
      ['#6d4c41', '#8d6e63'],
      ['#4e342e', '#6d4c41'],
    ],
    isPremium: true,
  },
  {
    group: 'Turquoise Sea',
    data: [
      ['#00695c', '#00838f'],
      ['#004d40', '#00695c'],
      ['#00251a', '#004d40'],
    ],
    isPremium: true,
  },
  {
    group: 'Electric Dreams',
    data: [
      ['#00ff88', '#00ccff'],
      ['#ff0088', '#ff6600'],
      ['#8800ff', '#00ffff'],
    ],
    isPremium: true,
  },
  {
    group: 'Cyberpunk City',
    data: [
      ['#ff6b35', '#f7931e'],
      ['#ffd23f', '#f7931e'],
      ['#06ffa5', '#00d4ff'],
    ],
    isPremium: true,
  },
  {
    group: 'Quantum Flux',
    data: [
      ['#ff00ff', '#00ffff'],
      ['#ffff00', '#ff0080'],
      ['#00ff00', '#8000ff'],
    ],
    isPremium: true,
  },
  {
    group: 'Crystal Prism',
    data: [
      ['#e6e6fa', '#d8bfd8'],
      ['#f0f8ff', '#e0ffff'],
      ['#fff0f5', '#ffe4e1'],
    ],
    isPremium: true,
  }
];

function PaletteCard({ palette, onPress, onRemove, groupName, index, isPremium = false }) {
  const [scaleAnim] = useState(new Animated.Value(1));
  const [fadeAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleRemove = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onRemove();
    });
  };



  return (
    <Animated.View style={[styles.paletteContainer, { opacity: fadeAnim }]}>
      <Animated.View style={[styles.paletteCard, { transform: [{ scale: scaleAnim }] }]}>
        <TouchableOpacity
          style={styles.paletteTouchable}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          {/* Gradient Preview */}
          <View style={styles.gradientContainer}>
            {/* Remove Button (sağ üst) */}
            <TouchableOpacity
              style={styles.removeButtonTopRight}
              onPress={handleRemove}
              activeOpacity={0.7}
            >
              <Ionicons name="close-circle" size={24} color="#ff4757" />
            </TouchableOpacity>
            <LinearGradient
              colors={palette}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientPreview}
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.3)']}
              style={styles.gradientOverlay}
            />
          </View>

          {/* Card Content */}
          <View style={styles.cardContent}>
            {/* Color Palette */}
            <View style={styles.colorPalette}>
              {palette.map((color, i) => (
                <View key={i} style={[styles.colorSwatch, { backgroundColor: color }]} />
              ))}
            </View>

            {/* Group Name */}
            <Text style={styles.groupName} numberOfLines={1} ellipsizeMode="tail">{groupName}</Text>
            
            {/* Premium Badge */}
            {isPremium && (
              <View style={styles.premiumBadge}>
                <Ionicons name="star" size={12} color="#FFD600" />
                <Text style={styles.premiumBadgeText}>PREMIUM</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

function UserPaletteCard({ palette, onPress, onRemove, onNameChange, index }) {
  const [scaleAnim] = useState(new Animated.Value(1));
  const [fadeAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleRemove = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onRemove();
    });
  };

  return (
    <Animated.View style={[styles.paletteContainer, { opacity: fadeAnim }]}>
      <Animated.View style={[styles.paletteCard, { transform: [{ scale: scaleAnim }] }]}>
        <TouchableOpacity
          style={styles.paletteTouchable}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          {/* Gradient Preview */}
          <View style={styles.gradientContainer}>
            <LinearGradient
              colors={palette.colors || []}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientPreview}
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.3)']}
              style={styles.gradientOverlay}
            />
          </View>

          {/* Card Content */}
          <View style={styles.cardContent}>
            {/* Name Input */}
            <TextInput
              style={styles.nameInput}
              placeholder="Palette Name"
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={palette.name}
              onChangeText={onNameChange}
              maxLength={32}
              keyboardAppearance="dark"
            />

            {/* Color Palette */}
            <View style={styles.colorPalette}>
              {(palette.colors || []).map((color, i) => (
                <View key={i} style={[styles.colorSwatch, { backgroundColor: color }]} />
              ))}
            </View>
          </View>

          {/* Remove Button */}
          <TouchableOpacity
            style={styles.removeButton}
            onPress={handleRemove}
            activeOpacity={0.7}
          >
            <Ionicons name="close-circle" size={24} color="#ff4757" />
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

export default function PalettesScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { isPremium } = useSubscription();
  const [palettes, setPalettes] = useState(defaultPalettes);
  const [userPalettes, setUserPalettes] = useState([]);
  const [userPaletteGroups, setUserPaletteGroups] = useState([]);
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedTab, setSelectedTab] = useState(route.params?.selectedTab || 'default'); // 'default' or 'user'
  const [nameModal, setNameModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [modalType, setModalType] = useState('palette'); // 'palette' or 'group'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Kategoriler
  const categories = [
    { id: 'all', name: 'All', icon: 'grid' },
    { id: 'neon', name: 'Neon', icon: 'flash' },
    { id: 'nature', name: 'Nature', icon: 'leaf' },
    { id: 'sunset', name: 'Sunset', icon: 'sunny' },
    { id: 'ocean', name: 'Ocean', icon: 'water' },
    { id: 'vintage', name: 'Vintage', icon: 'time' },
    { id: 'tech', name: 'Tech', icon: 'hardware-chip' },
    { id: 'warm', name: 'Warm', icon: 'flame' },
    { id: 'cool', name: 'Cool', icon: 'snow' },
    { id: 'pastel', name: 'Pastel', icon: 'color-palette' },
  ];

  // Load user palettes from storage
  useEffect(() => {
    loadUserPalettes();
  }, []);

  const loadUserPalettes = async () => {
    try {
      const data = await AsyncStorage.getItem('userPalettes');
      const groupsData = await AsyncStorage.getItem('userPaletteGroups');
      if (data) {
        setUserPalettes(JSON.parse(data));
      }
      if (groupsData) {
        setUserPaletteGroups(JSON.parse(groupsData));
      }
    } catch (error) {
      console.error('Error loading user palettes:', error);
    }
  };

  const saveUserPalettes = async (newPalettes) => {
    try {
      await AsyncStorage.setItem('userPalettes', JSON.stringify(newPalettes));
    } catch (error) {
      console.error('Error saving user palettes:', error);
    }
  };

  const saveUserPaletteGroups = async (newGroups) => {
    try {
      await AsyncStorage.setItem('userPaletteGroups', JSON.stringify(newGroups));
    } catch (error) {
      console.error('Error saving user palette groups:', error);
    }
  };

  // Palette kategorilerini belirle
  const getPaletteCategory = (groupName) => {
    const name = groupName.toLowerCase();
    if (name.includes('neon') || name.includes('cyberpunk') || name.includes('electric') || name.includes('quantum')) return 'neon';
    if (name.includes('forest') || name.includes('nature') || name.includes('emerald') || name.includes('jade') || name.includes('mystic')) return 'nature';
    if (name.includes('sunset') || name.includes('golden') || name.includes('amber') || name.includes('orange')) return 'sunset';
    if (name.includes('ocean') || name.includes('sea') || name.includes('aqua') || name.includes('turquoise') || name.includes('azure')) return 'ocean';
    if (name.includes('vintage') || name.includes('retro') || name.includes('bronze') || name.includes('copper')) return 'vintage';
    if (name.includes('tech') || name.includes('digital') || name.includes('matrix') || name.includes('quantum')) return 'tech';
    if (name.includes('fire') || name.includes('red') || name.includes('crimson') || name.includes('ruby') || name.includes('scarlet')) return 'warm';
    if (name.includes('arctic') || name.includes('frost') || name.includes('ice') || name.includes('crystal') || name.includes('snow')) return 'cool';
    if (name.includes('pastel') || name.includes('candy') || name.includes('rose') || name.includes('lavender') || name.includes('mint')) return 'pastel';
    return 'all';
  };

  // Filtrelenmiş palette'leri al
  const getFilteredPalettes = () => {
    let filtered = palettes;
    
    // Kategori filtresi
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(palette => getPaletteCategory(palette.group) === selectedCategory);
    }
    
    // Arama filtresi
    if (search.trim()) {
      filtered = filtered.filter(palette => 
        palette.group.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return filtered;
  };

  // Toplam gradient sayısını hesapla
  const getTotalGradientCount = (palettes) => {
    return palettes.reduce((total, palette) => {
      return total + palette.data.length;
    }, 0);
  };

  const handlePalettePress = (palette, groupName) => {
    
    // Premium kontrolü - hem default palettes hem de user palette groups için
    let isPremiumGroup = false;
    
    // Default palettes'te ara
    const defaultPalette = palettes.find(p => p.group === groupName);
    if (defaultPalette?.isPremium) {
      isPremiumGroup = true;
    }
    
    // User palette groups'ta ara
    const userPaletteGroup = userPaletteGroups.find(p => p.group === groupName);
    if (userPaletteGroup?.isPremium) {
      isPremiumGroup = true;
    }
    
    if (isPremiumGroup && !isPremium) {
      Alert.alert(
        'Premium Palettes',
        'This is a premium palette. Upgrade to Premium for unlimited access to all premium palettes.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Upgrade ($3.00)',
            onPress: () => {
              // Premium ödeme ekranına git
              navigation.navigate('Payment');
            }
          }
        ]
      );
      return;
    }

    if (route.params?.newPalette) {
      // Add new gradient as a separate palette to the group
      if (groupName === 'Your Palettes') {
        // Add to user palettes
        const newUserPalette = { name: 'New Palette', colors: route.params.newPalette };
        const updatedUserPalettes = [...userPalettes, newUserPalette];
        setUserPalettes(updatedUserPalettes);
        saveUserPalettes(updatedUserPalettes);
      } else if (userPaletteGroups.find(g => g.group === groupName)) {
        // Add to user palette group - add as new palette, don't replace existing
        const updatedUserPaletteGroups = userPaletteGroups.map(g =>
          g.group === groupName
            ? { ...g, data: [...g.data, route.params.newPalette] }
            : g
        );
        setUserPaletteGroups(updatedUserPaletteGroups);
        saveUserPaletteGroups(updatedUserPaletteGroups);
      } else {
        // Add to default palette group
        setPalettes(prev => prev.map(g =>
          g.group === groupName
            ? { ...g, data: [...g.data, route.params.newPalette] }
            : g
        ));
      }
      navigation.setParams({ newPalette: undefined });
    } else {
      // Navigate to Home with this palette
      navigation.navigate('Home', { palette, paletteName: groupName });
    }
  };

  const handleEmptyGroupPress = (groupName) => {
    if (route.params?.newPalette) {
      // Add new gradient to the group (append to existing data)
      const updatedUserPaletteGroups = userPaletteGroups.map(g =>
        g.group === groupName
          ? { ...g, data: [...g.data, route.params.newPalette] }
          : g
      );
      setUserPaletteGroups(updatedUserPaletteGroups);
      saveUserPaletteGroups(updatedUserPaletteGroups);
      navigation.setParams({ newPalette: undefined });
    } else {
      // Navigate to Home to create new gradient
      navigation.navigate('Home', { paletteAddMode: true, groupName: groupName });
    }
  };

  const handleDeleteGroup = (groupName) => {
    const updatedUserPaletteGroups = userPaletteGroups.filter(g => g.group !== groupName);
    setUserPaletteGroups(updatedUserPaletteGroups);
    saveUserPaletteGroups(updatedUserPaletteGroups);
  };

  const handleUserPalettePress = (palette, index) => {
    if (route.params?.newPalette) {
      // Add new gradient to user palette
      const updatedPalette = { ...palette, colors: [...(palette.colors || []), ...route.params.newPalette] };
      const updatedUserPalettes = userPalettes.map((p, i) => i === index ? updatedPalette : p);
      setUserPalettes(updatedUserPalettes);
      saveUserPalettes(updatedUserPalettes);
      navigation.setParams({ newPalette: undefined });
    } else if (palette.colors && palette.colors.length > 0) {
      // Navigate to Home with this palette
      navigation.navigate('Home', { palette: palette.colors, paletteName: palette.name || 'Custom Palette' });
    } else {
      // Empty palette - go to edit mode
      navigation.navigate('Home', { paletteAddMode: true, paletteId: index });
    }
  };

  const handleRemovePalette = (groupName, index) => {
    if (groupName === 'Your Palettes') {
      const updatedUserPalettes = userPalettes.filter((_, i) => i !== index);
      setUserPalettes(updatedUserPalettes);
      saveUserPalettes(updatedUserPalettes);
    } else if (userPaletteGroups.find(g => g.group === groupName)) {
      // It's a user palette group
      const updatedUserPaletteGroups = userPaletteGroups.map(g =>
        g.group === groupName
          ? { ...g, data: g.data.filter((_, i) => i !== index) }
          : g
      );
      setUserPaletteGroups(updatedUserPaletteGroups);
      saveUserPaletteGroups(updatedUserPaletteGroups);
    } else {
      // It's a default palette
      setPalettes(prev => prev.map(g =>
        g.group === groupName
          ? { ...g, data: g.data.filter((_, i) => i !== index) }
          : g
      ));
    }
  };

  const handleUserPaletteNameChange = (index, newName) => {
    const updatedUserPalettes = userPalettes.map((p, i) =>
      i === index ? { ...p, name: newName } : p
    );
    setUserPalettes(updatedUserPalettes);
    saveUserPalettes(updatedUserPalettes);
  };



  const handleSaveTitle = () => {
    if (newTitle.trim()) {
      const newGroup = { group: newTitle.trim(), data: [] };
      const updatedUserPaletteGroups = [...userPaletteGroups, newGroup];
      setUserPaletteGroups(updatedUserPaletteGroups);
      saveUserPaletteGroups(updatedUserPaletteGroups);
      setNameModal(false);
      setNewTitle('');
    }
  };

  const filteredDefaultPalettes = getFilteredPalettes();

  const filteredUserPaletteGroups = userPaletteGroups.map(group => ({
    ...group,
    data: group.data.filter(palette =>
      !search.trim() ||
      group.group.toLowerCase().includes(search.trim().toLowerCase())
    )
  })).filter(group =>
    !search.trim() ||
    group.group.toLowerCase().includes(search.trim().toLowerCase())
  );

  const filteredUserPalettes = userPalettes.filter(palette =>
    !search.trim() ||
    (palette.name || '').toLowerCase().includes(search.trim().toLowerCase())
  );

  const CategorySelector = () => (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      style={styles.categoryContainer}
      contentContainerStyle={styles.categoryContent}
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryButton,
            selectedCategory === category.id && styles.categoryButtonActive
          ]}
          onPress={() => setSelectedCategory(category.id)}
          activeOpacity={0.7}
        >
          <Ionicons 
            name={category.icon} 
            size={13} 
            color={selectedCategory === category.id ? '#fff' : 'rgba(255,255,255,0.8)'} 
          />
          <Text style={[
            styles.categoryText,
            selectedCategory === category.id && styles.categoryTextActive
          ]}>
            {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIcon}>
        <Ionicons name="color-palette-outline" size={64} color="rgba(255,255,255,0.3)" />
      </View>
      <Text style={styles.emptyTitle}>
        {selectedTab === 'default' ? 'No Palettes Found' : 'No Custom Palettes'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {selectedTab === 'default'
          ? 'Try adjusting your search or browse all palettes'
          : 'Create your first custom palette'
        }
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#18181c" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Palettes</Text>
                 <Text style={styles.headerSubtitle}>
           {selectedTab === 'default'
             ? `${filteredDefaultPalettes.length} premium palettes • ${getTotalGradientCount(filteredDefaultPalettes)} gradients`
             : `${filteredUserPaletteGroups.length} custom palettes and ${filteredUserPalettes.length} custom gradients`
           }
         </Text>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, searchFocused && styles.searchContainerFocused]}>
        <Ionicons
          name="search"
          size={20}
          color={searchFocused ? "#667eea" : "rgba(255,255,255,0.6)"}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search palettes..."
          placeholderTextColor="rgba(255,255,255,0.5)"
          value={search}
          onChangeText={setSearch}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          keyboardAppearance="dark"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color="rgba(255,255,255,0.6)" />
          </TouchableOpacity>
        )}
      </View>

      {/* Tab Buttons */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'default' && styles.tabButtonActive]}
          onPress={() => setSelectedTab('default')}
        >
          <Text style={[styles.tabText, selectedTab === 'default' && styles.tabTextActive]}>
            Premium Palettes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'user' && styles.tabButtonActive]}
          onPress={() => setSelectedTab('user')}
        >
          <Text style={[styles.tabText, selectedTab === 'user' && styles.tabTextActive]}>
            Your Palettes
          </Text>
        </TouchableOpacity>
      </View>

      {/* Category Selector - Sadece Premium Palettes sekmesinde göster */}
      {selectedTab === 'default' && <CategorySelector />}

             {/* Add Button for User Palettes */}
       {selectedTab === 'user' && (
         <TouchableOpacity style={styles.addButton} onPress={() => {
           setNewTitle('');
           setNameModal(true);
         }}>
           <LinearGradient
             colors={['#667eea', '#764ba2']}
             style={styles.addButtonGradient}
           >
             <Ionicons name="add" size={24} color="#fff" />
             <Text style={styles.addButtonText}>Add New Palette</Text>
           </LinearGradient>
         </TouchableOpacity>
       )}

             {/* Palettes List */}
       <FlatList
         data={selectedTab === 'default' ? filteredDefaultPalettes : [...filteredUserPaletteGroups, ...filteredUserPalettes]}
         keyExtractor={(item, index) => `${selectedTab}-${index}`}
         renderItem={({ item, index }) => {
           if (selectedTab === 'default') {
             return (
               <View key={item.group}>
                 <View style={styles.groupHeader}>
                   <Text style={styles.groupTitle}>{item.group}</Text>
                 </View>
                 <View style={styles.groupContainer}>
                   {item.data.map((palette, paletteIndex) => (
                     <PaletteCard
                       key={paletteIndex}
                       palette={palette}
                       groupName={item.group}
                       index={paletteIndex}
                       isPremium={item.isPremium}
                       onPress={() => handlePalettePress(palette, item.group)}
                       onRemove={() => handleRemovePalette(item.group, paletteIndex)}
                     />
                   ))}
                 </View>
               </View>
             );
           } else {
             // Check if item is a group or individual palette
             if (item.group) {
               // It's a group
               return (
                 <View key={item.group}>
                   <View style={styles.groupHeader}>
                     <Text style={styles.groupTitle}>{item.group}</Text>
                     <TouchableOpacity
                       style={styles.deleteGroupButton}
                       onPress={() => handleDeleteGroup(item.group)}
                       activeOpacity={0.7}
                     >
                       <Ionicons name="trash-outline" size={20} color="#ff4757" />
                     </TouchableOpacity>
                   </View>
                   <View style={styles.groupContainer}>
                     {item.data.map((palette, paletteIndex) => (
                       <PaletteCard
                         key={paletteIndex}
                         palette={palette}
                         groupName={item.group}
                         index={paletteIndex}
                         isPremium={item.isPremium}
                         onPress={() => handlePalettePress(palette, item.group)}
                         onRemove={() => handleRemovePalette(item.group, paletteIndex)}
                       />
                     ))}
                     <TouchableOpacity
                       style={styles.addNextToPaletteButton}
                       onPress={() => handleEmptyGroupPress(item.group)}
                       activeOpacity={0.7}
                     >
                       <Ionicons name="add-circle-outline" size={48} color="rgba(255,255,255,0.3)" />
                       <Text style={styles.emptyGroupSubtext}>Add gradients from main screen</Text>
                     </TouchableOpacity>
                   </View>
                 </View>
               );
             } else {
               // It's an individual palette
               return (
                 <UserPaletteCard
                   key={index}
                   palette={item}
                   index={index}
                   onPress={() => handleUserPalettePress(item, index)}
                   onRemove={() => handleRemovePalette('Your Palettes', index)}
                   onNameChange={(name) => handleUserPaletteNameChange(index, name)}
                 />
               );
             }
           }
         }}
        ListEmptyComponent={EmptyState}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Add Palette Modal */}
      <Modal
        visible={nameModal}
        animationType="fade"
        transparent
        onRequestClose={() => setNameModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Palette</Text>
              <TouchableOpacity onPress={() => setNameModal(false)} style={styles.modalCloseButton}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Palette Name (e.g. Retro)"
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={newTitle}
              onChangeText={setNewTitle}
              maxLength={32}
              keyboardAppearance="dark"
            />
            <TouchableOpacity style={styles.modalActionButton} onPress={handleSaveTitle}>
              <Text style={styles.modalActionText}>
                Create Palette
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18181c',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23242a',
    borderRadius: 16,
    marginHorizontal: 24,
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  searchContainerFocused: {
    borderColor: '#667eea',
    backgroundColor: '#2a2b32',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  clearButton: {
    marginLeft: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: '#23242a',
    borderRadius: 12,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#667eea',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.6)',
  },
  tabTextActive: {
    color: '#fff',
  },
  categoryContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
    paddingBottom: 4,
  },
  categoryContent: {
    paddingHorizontal: 12,
    paddingBottom: 25,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 6,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    minWidth: 90,
    minHeight: 40,
    justifyContent: 'center',
  },
  categoryButtonActive: {
    backgroundColor: '#667eea',
    borderColor: '#667eea',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 5,
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: '700',
  },

   addButton: {
     marginHorizontal: 24,
     marginBottom: 20,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 4 },
     shadowOpacity: 0.2,
     shadowRadius: 8,
     elevation: 6,
   },

  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    gap: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  separator: {
    height: 16,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  groupTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  deleteGroupButton: {
    backgroundColor: 'rgba(255,71,87,0.1)',
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,71,87,0.3)',
  },
  groupContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  addNextToPaletteButton: {
    backgroundColor: '#23242a',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dashed',
    height: 210,
    width: 110,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  paletteContainer: {
    marginBottom: 16,
  },
  paletteCard: {
    backgroundColor: '#23242a',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    width: 110, // Sabit genişlik
  },
  paletteTouchable: {
    position: 'relative',
  },
  gradientContainer: {
    position: 'relative',
    height: 120,
  },
  gradientPreview: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  cardContent: {
    padding: 20,
  },
  nameInput: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  colorPalette: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  colorSwatch: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  groupName: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
    numberOfLines: 1,
    ellipsizeMode: 'tail',
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
    padding: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyIcon: {
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    lineHeight: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#23242a',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    maxWidth: 400,
    width: width - 48,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  modalCloseButton: {
    padding: 4,
  },
  modalInput: {
    width: '100%',
    fontSize: 16,
    color: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 20,
  },
  modalActionButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 16,
  },
  modalActionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyGroupCard: {
    backgroundColor: '#23242a',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dashed',
    minHeight: 160,
    width: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyGroupText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.7)',
    marginTop: 12,
    marginBottom: 4,
  },
  emptyGroupSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
  },

  removeButtonTopRight: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
    backgroundColor: 'rgba(255,71,87,0.10)',
    borderRadius: 16,
    padding: 4,
  },
  premiumBadge: {
    position: 'absolute',
    top: '-60%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -8 }],
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    zIndex: 2,
  },
  premiumBadgeText: {
    color: '#FFD600',
    fontSize: 10,
    fontWeight: 'bold',
  },
}); 