import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming,
  interpolate,
  Easing
} from 'react-native-reanimated';

export default function AnimatedTabButton({ children, onPress, style, label }) {
  const scaleAnim = useSharedValue(1);
  const opacityAnim = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleAnim.value }],
      opacity: opacityAnim.value,
    };
  });
  
  const handlePressIn = () => {
    scaleAnim.value = withSpring(0.95, { damping: 8, stiffness: 100 });
    opacityAnim.value = withTiming(0.8, { duration: 100 });
  };
  
  const handlePressOut = () => {
    scaleAnim.value = withSpring(1, { damping: 12, stiffness: 150 });
    opacityAnim.value = withTiming(1, { duration: 100 });
  };
  
  const handlePress = () => {
    onPress();
  };
  
  return (
    <Animated.View style={[style, animatedStyle]}>
      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{ 
          flex: 1, 
          alignItems: 'center', 
          justifyContent: 'center',
          paddingTop: 28,
          paddingBottom: 0,
        }}
        activeOpacity={1}
      >
        {children}
        {label && (
          <Text style={{
            fontWeight: '600',
            fontSize: 13,
            textAlign: 'center',
            alignSelf: 'center',
            marginTop: 15,
            marginBottom: -8,
            color: '#fff'
          }}>
            {label}
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
} 