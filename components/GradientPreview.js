import React, { useRef } from 'react';
import { View, StyleSheet, PanResponder, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

function getGradientProps(gradient, positions) {
  if (positions) {
    return {
      start: { x: positions.color1.x, y: positions.color1.y },
      end: { x: positions.color2.x, y: positions.color2.y },
    };
  }
  const angle = (gradient.angle || 0) % 360;
  const rad = (angle * Math.PI) / 180;
  return {
    start: { x: 0.5 - 0.5 * Math.cos(rad), y: 0.5 - 0.5 * Math.sin(rad) },
    end: { x: 0.5 + 0.5 * Math.cos(rad), y: 0.5 + 0.5 * Math.sin(rad) },
  };
}

function hexToRgba(hex, opacity) {
  // Hex değerini temizle ve kontrol et
  if (!hex || typeof hex !== 'string') {
    console.warn('Invalid hex color:', hex);
    return 'rgba(0,0,0,1)';
  }
  
  // # işaretini kaldır ve uzunluğu kontrol et
  const cleanHex = hex.startsWith('#') ? hex.slice(1) : hex;
  
  // 3 karakterli hex'i 6 karakterli yap
  if (cleanHex.length === 3) {
    const r = cleanHex[0] + cleanHex[0];
    const g = cleanHex[1] + cleanHex[1];
    const b = cleanHex[2] + cleanHex[2];
    const fullHex = r + g + b;
    
    const rVal = parseInt(r, 16);
    const gVal = parseInt(g, 16);
    const bVal = parseInt(b, 16);
    const a = typeof opacity === 'number' && !isNaN(opacity) ? opacity : 1;
    
    return `rgba(${rVal},${gVal},${bVal},${a})`;
  }
  
  // 6 karakterli hex
  if (cleanHex.length === 6) {
    const r = parseInt(cleanHex.slice(0, 2), 16);
    const g = parseInt(cleanHex.slice(2, 4), 16);
    const b = parseInt(cleanHex.slice(4, 6), 16);
    const a = typeof opacity === 'number' && !isNaN(opacity) ? opacity : 1;
    
    // NaN kontrolü
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      console.warn('Invalid hex color values:', hex);
      return 'rgba(0,0,0,1)';
    }
    
    return `rgba(${r},${g},${b},${a})`;
  }
  
  console.warn('Invalid hex color format:', hex);
  return 'rgba(0,0,0,1)';
}

export default function GradientPreview({ gradient, setGradient, small, style, positions }) {
  const pan = useRef({ angle: gradient.angle || 0 }).current;

  const panResponder = setGradient
    ? PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (e, gesture) => {
          const centerX = width / 2;
          const centerY = (small ? 120 : height) / 2;
          const x = gesture.moveX - centerX;
          const y = gesture.moveY - centerY;
          let angle = (Math.atan2(y, x) * 180) / Math.PI;
          angle = (angle + 360) % 360;
          
          // Gradient tipine göre açıyı ayarla
          setGradient({ ...gradient, angle });
        },
      })
    : {};

  const gradProps = getGradientProps(gradient, positions);

  const previewStyle = style ? [style] : [small ? styles.small : styles.fullscreen];

  // Renkleri güvenli şekilde rgba stringlerine çevir
  const colors = gradient.colors.map(c => {
    // Eğer c bir obje ise (hex ve opacity içeriyorsa)
    if (typeof c === 'object' && c !== null) {
      const color = c.hex || '#000000';
      const opacity = typeof c.opacity === 'number' ? c.opacity : 1;
      
      // Opacity 0 olan renkler siyah olmalı
      if (opacity === 0) {
        return 'rgba(35,36,42,1)'; // Siyah renk
      }
      
      return hexToRgba(color, opacity);
    }
    
    // Eğer c bir string ise (hex renk)
    if (typeof c === 'string') {
      return hexToRgba(c, 1);
    }
    
    // Geçersiz renk durumunda varsayılan siyah
    console.warn('Invalid color format:', c);
    return 'rgba(35,36,42,1)';
  });

  return (
    <View
      style={previewStyle}
      {...(setGradient ? panResponder.panHandlers : {})}
    >
      <LinearGradient
        colors={colors}
        start={gradProps.start}
        end={gradProps.end}
        style={previewStyle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fullscreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    zIndex: 1,
  },
  small: {
    width: '100%',
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#23242a',
    zIndex: 2,
  },
}); 