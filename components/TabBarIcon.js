import React from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming,
  interpolate,
  Easing
} from 'react-native-reanimated';

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

export default function TabBarIcon({ name, color, focused }) {
  // Animasyon değerleri
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(1);

  // Focus durumuna göre animasyon
  React.useEffect(() => {
    if (focused) {
      scale.value = withSpring(1.2, { damping: 8, stiffness: 100 });
      rotation.value = withSpring(360, { damping: 8, stiffness: 100 });
      opacity.value = withTiming(1, { duration: 200 });
    } else {
      scale.value = withSpring(1, { damping: 8, stiffness: 100 });
      rotation.value = withSpring(0, { damping: 8, stiffness: 100 });
      opacity.value = withTiming(0.7, { duration: 200 });
    }
  }, [focused]);

  // Animasyon stilleri
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` }
      ],
      opacity: opacity.value,
    };
  });

  if (name === 'Home') {
    return (
      <AnimatedSvg 
        width={28} 
        height={28} 
        viewBox="0 0 28 28" 
        fill="none"
        style={animatedStyle}
      >
        <Path d="M4 12L14 4L24 12" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"/>
        <Rect x={7} y={12} width={14} height={10} rx={3} stroke={color} strokeWidth={2.2} fill="none"/>
      </AnimatedSvg>
    );
  }
  if (name === 'Favorites') {
    return (
      <AnimatedSvg 
        width={28} 
        height={28} 
        viewBox="0 0 28 28" 
        fill="none"
        style={animatedStyle}
      >
        <Path d="M14 22L7.5 25.5L9 17.5L3 12.5L11 11.5L14 4L17 11.5L25 12.5L19 17.5L20.5 25.5L14 22Z" stroke={color} strokeWidth={2.2} strokeLinejoin="round" fill="none"/>
      </AnimatedSvg>
    );
  }
  if (name === 'Palettes') {
    return (
      <AnimatedSvg 
        width={28} 
        height={28} 
        viewBox="0 0 28 28" 
        fill="none"
        style={animatedStyle}
      >
        <Circle cx={14} cy={14} r={10} stroke={color} strokeWidth={2.2} fill="none"/>
        <Circle cx={10} cy={14} r={2} fill={color} />
        <Circle cx={18} cy={14} r={2} fill={color} />
        <Circle cx={14} cy={18} r={2} fill={color} />
      </AnimatedSvg>
    );
  }
  if (name === 'Share') {
    return (
      <AnimatedSvg 
        width={28} 
        height={28} 
        viewBox="0 0 28 28" 
        fill="none"
        style={animatedStyle}
      >
        <Path d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 5.12548 15.0077 5.24917 15.0227 5.37061L8.08273 9.3853C7.54303 8.50454 6.5627 8 5.5 8C3.567 8 2 9.567 2 11.5C2 13.433 3.567 15 5.5 15C6.5627 15 7.54303 14.4955 8.08273 13.6147L15.0227 17.6294C15.0077 17.7508 15 17.8745 15 18C15 19.6569 16.3431 21 18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 18.1255 15.0077 18.2492 15.0227 18.3706L8.08273 14.3559C7.54303 15.2367 6.5627 15.7412 5.5 15.7412C3.567 15.7412 2 14.1742 2 12.2412C2 10.3082 3.567 8.74121 5.5 8.74121C6.5627 8.74121 7.54303 9.24571 8.08273 10.1265L15.0227 6.11176C15.0077 5.99032 15 5.86663 15 5.74121C15 4.08436 16.3431 2.74121 18 2.74121C19.6569 2.74121 21 4.08436 21 5.74121C21 7.39806 19.6569 8.74121 18 8.74121" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"/>
      </AnimatedSvg>
    );
  }
  if (name === 'Settings') {
    return (
      <AnimatedSvg 
        width={28} 
        height={28} 
        viewBox="0 0 28 28" 
        fill="none"
        style={animatedStyle}
      >
        <Circle cx={14} cy={14} r={10} stroke={color} strokeWidth={2.2} fill="none"/>
        <Path d="M10 14L14 10L18 14L14 18L10 14Z" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"/>
        <Circle cx={14} cy={14} r={3} stroke={color} strokeWidth={2.2} fill="none"/>
      </AnimatedSvg>
    );
  }
  return null;
} 