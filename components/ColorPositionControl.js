import React from 'react';
import { View, StyleSheet, PanResponder, Dimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

// Color sliders durumuna göre farklı alanlar
const EXPANDED_CONTROL_TOP = 0.15; // Açık durumda %25 (üstteki butonların altına girmemesi için)
const EXPANDED_CONTROL_BOTTOM = 0.48; // Açık durumda %45 (sliderların altına girmemesi için)
const COLLAPSED_CONTROL_TOP = 0.15; // Kapalı durumda %18 (üstteki butonların altına girmemesi için)
const COLLAPSED_CONTROL_BOTTOM = 0.65; // Kapalı durumda %65 (sliderların altına girmemesi için)
const HIDDEN_CONTROL_TOP = 0.15; // Tamamen gizli durumda %18 (üstteki butonların altına girmemesi için)
const HIDDEN_CONTROL_BOTTOM = 0.75; // Tamamen gizli durumda %85 (daha fazla alan)
const SIDE_MARGIN = 0.04; // %4

export default function ColorPositionControl({ colors, positions, setPositions, isCollapsed = false, isHidden = false }) {
  // Renkleri güvenli şekilde string'e çevir
  const safeColors = colors.map(color => {
    if (typeof color === 'string') {
      return color;
    } else if (typeof color === 'object' && color !== null && color.hex) {
      return color.hex;
    } else {
      console.warn('Invalid color format in ColorPositionControl:', color);
      return '#000000';
    }
  });
  
  // Color sliders durumuna göre alan hesaplama
  let controlTop, controlBottom;
  
  if (isHidden) {
    controlTop = HIDDEN_CONTROL_TOP;
    controlBottom = HIDDEN_CONTROL_BOTTOM;
  } else if (isCollapsed) {
    controlTop = COLLAPSED_CONTROL_TOP;
    controlBottom = COLLAPSED_CONTROL_BOTTOM;
  } else {
    controlTop = EXPANDED_CONTROL_TOP;
    controlBottom = EXPANDED_CONTROL_BOTTOM;
  }
  
  const controlAreaHeight = height * (controlBottom - controlTop);
  const controlAreaTop = height * controlTop;
  const panResponder1 = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (e, gesture) => {
      let newX = positions.color1.x + gesture.dx / width;
      let newY = positions.color1.y + gesture.dy / controlAreaHeight;
      newX = Math.max(SIDE_MARGIN, Math.min(1 - SIDE_MARGIN, newX));
      newY = Math.max(0, Math.min(1, newY));
      setPositions({ ...positions, color1: { x: newX, y: newY } });
    },
  });

  const panResponder2 = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (e, gesture) => {
      let newX = positions.color2.x + gesture.dx / width;
      let newY = positions.color2.y + gesture.dy / controlAreaHeight;
      newX = Math.max(SIDE_MARGIN, Math.min(1 - SIDE_MARGIN, newX));
      newY = Math.max(0, Math.min(1, newY));
      setPositions({ ...positions, color2: { x: newX, y: newY } });
    },
  });

  return (
    <View style={[styles.container, { height: controlAreaHeight, top: controlAreaTop }]} pointerEvents="box-none">
      {/* Color 1 noktası */}
      <View
        style={[
          styles.colorPoint,
          {
            left: positions.color1.x * width - 20,
            top: positions.color1.y * controlAreaHeight - 20
          }
        ]}
        {...panResponder1.panHandlers}
      >
        <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
          <Circle cx={20} cy={20} r={18} fill={safeColors[0]} stroke="#fff" strokeWidth={3}/>
          <Circle cx={20} cy={20} r={8} fill="#fff" opacity={0.3}/>
        </Svg>
      </View>

      {/* Color 2 noktası */}
      <View
        style={[
          styles.colorPoint,
          {
            left: positions.color2.x * width - 20,
            top: positions.color2.y * controlAreaHeight - 20
          }
        ]}
        {...panResponder2.panHandlers}
      >
        <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
          <Circle cx={20} cy={20} r={18} fill={safeColors[1]} stroke="#fff" strokeWidth={3}/>
          <Circle cx={20} cy={20} r={8} fill="#fff" opacity={0.3}/>
        </Svg>
      </View>

      {/* Bağlantı çizgisi */}
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Path
          d={`M ${positions.color1.x * width} ${positions.color1.y * controlAreaHeight} L ${positions.color2.x * width} ${positions.color2.y * controlAreaHeight}`}
          stroke="#fff"
          strokeWidth={2}
          strokeDasharray="5,5"
          opacity={0.5}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    zIndex: 5,
  },
  colorPoint: {
    position: 'absolute',
    width: 40,
    height: 40,
    zIndex: 10,
  },
}); 