import React, { useEffect } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withRepeat, 
  withTiming,
  interpolate,
  Easing
} from 'react-native-reanimated';

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
}

export default function RandomGradientButton({ setGradient, isOpacityMode = false }) {
  const glowAnim = useSharedValue(0);
  const scaleAnim = useSharedValue(1);
  const rotationAnim = useSharedValue(0);

  // Sürekli parlayan efekt ve döndürme
  useEffect(() => {
    glowAnim.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    
    rotationAnim.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.linear }),
      -1
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scaleAnim.value },
        { 
          rotate: `${interpolate(rotationAnim.value, [0, 1], [0, 360])}deg` 
        }
      ],
      shadowOpacity: interpolate(glowAnim.value, [0, 1], [0.18, 0.4]),
      shadowRadius: interpolate(glowAnim.value, [0, 1], [12, 20]),
    };
  });

  const handlePress = () => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Butona basıldığında spring animasyonu
    scaleAnim.value = withSpring(0.8, { damping: 8, stiffness: 100 }, () => {
      scaleAnim.value = withSpring(1, { damping: 12, stiffness: 150 });
    });

    const color1 = getRandomColor();
    let color2 = getRandomColor();
    // Aynı renk olmasın diye
    while (color2 === color1) color2 = getRandomColor();
    const angle = Math.floor(Math.random() * 360);
    const types = ['linear', 'radial', 'conic', 'angular'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    // Opacity mode aktifse, rastgele bir rengin opacity'sini 0 yap
    if (isOpacityMode) {
      const randomIndex = Math.floor(Math.random() * 2); // 0 veya 1
      const colors = [
        { hex: color1, opacity: randomIndex === 0 ? 0 : 1 },
        { hex: color2, opacity: randomIndex === 1 ? 0 : 1 }
      ];
      setGradient({ type, colors, angle });
    } else {
      setGradient({ type, colors: [color1, color2], angle });
    }
  };

  return (
    <Animated.View style={[styles.fab, animatedStyle]}>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.85} style={styles.buttonContent}>
        <Ionicons name="dice" size={36} color="#23242a" />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 12,
    borderWidth: 4,
    borderColor: '#18181c',
  },
  buttonContent: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
}); 