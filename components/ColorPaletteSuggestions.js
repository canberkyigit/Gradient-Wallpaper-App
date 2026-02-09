import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path, Circle } from 'react-native-svg';

const palettes = [
  {
    group: 'Retro',
    data: [
      ['#FF5F6D', '#FFC371'],
      ['#43C6AC', '#191654'],
      ['#F7971E', '#FFD200'],
    ],
  },
  {
    group: 'Minimalist',
    data: [
      ['#23242a', '#FFD600'],
      ['#ECE9E6', '#FFFFFF'],
      ['#B6CEE8', '#F578DC'],
    ],
  },
  {
    group: 'Summer',
    data: [
      ['#FCE38A', '#F38181'],
      ['#A1FFCE', '#FAFFD1'],
      ['#FAD961', '#F76B1C'],
    ],
  },
  {
    group: 'Autumn',
    data: [
      ['#FFB347', '#FFCC33'],
      ['#D38312', '#A83279'],
      ['#F2994A', '#F2C94C'],
    ],
  },
  {
    group: 'Winter',
    data: [
      ['#83A4D4', '#B6FBFF'],
      ['#C9D6FF', '#E2E2E2'],
      ['#4B79A1', '#283E51'],
    ],
  },
  {
    group: 'Spring',
    data: [
      ['#F7971E', '#FFD200'],
      ['#43E97B', '#38F9D7'],
      ['#FCE38A', '#F38181'],
    ],
  },
];

function PaletteBox({ colors, name, isEmpty, onPress, onRemove, paletteId, editMode, isLast }) {
  const navigation = useNavigation();
  const handlePress = () => {
    if (onPress) onPress();
    else if (editMode) {
      navigation.navigate('Home', {
        paletteAddMode: true,
        paletteId,
        palette: colors
      });
    } else {
      navigation.navigate('Home', { palette: colors });
    }
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', position: 'relative' }}>
      <TouchableOpacity
        style={[styles.paletteBoxOuter, { marginRight: isLast ? 0 : 20 }]}
        activeOpacity={0.85}
        onPress={handlePress}
      >
        <View style={styles.paletteBox}>
          {colors.map((color, i) => (
            <View
              key={i}
              style={[
                styles.color,
                { backgroundColor: color, marginRight: i === colors.length - 1 ? 0 : 6 }
              ]}
            />
          ))}
          {onRemove && (
            <TouchableOpacity
              onPress={onRemove}
              style={{
                position: 'absolute',
                top: -10,
                right: -10,
                backgroundColor: 'rgba(35,36,42,0.92)',
                borderRadius: 10,
                padding: 2,
                zIndex: 10,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.12,
                shadowRadius: 2,
                elevation: 2,
              }}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Svg width={16} height={16} viewBox="0 0 22 22" fill="none">
                <Circle cx={11} cy={11} r={10} stroke="#fff" strokeWidth={2} fill="#23242a" />
                <Path d="M7 7l8 8M15 7l-8 8" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
              </Svg>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.paletteCodesRow}>
          {name && <Text style={[styles.paletteCode, { color: '#fff', fontSize: 13, backgroundColor: 'transparent', marginRight: 8 }]}>{name}</Text>}
          {colors.map((color, i) => (
            <Text key={i} style={[styles.paletteCode, { color }]}>{color.toUpperCase()}</Text>
          ))}
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default function ColorPaletteSuggestions({ palettes: palettesProp, userPalettes = [], userPalettesTitle = 'Your Palettes', onPalettePress, onRemovePalette, onRemoveAllPalettes, onRemoveStaticPalette, onReorder, onDragStart, onDragEnd }) {
  const navigation = useNavigation();
  const palettesToShow = palettesProp && palettesProp.length > 0 ? palettesProp : palettes;
  return (
    <View>
      {palettesToShow.map((group, idx) => (
        <View key={group.group} style={styles.group}>
          <TouchableOpacity activeOpacity={0.7} onPress={onPalettePress ? () => onPalettePress({ group: group.group, index: 0 }) : undefined}>
            <Text style={[styles.groupTitle, idx === 0 && { marginTop: 24 }]}>{group.group}</Text>
          </TouchableOpacity>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 8, marginTop: 12 }}>
            {group.data.map((item, index) => (
              <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  style={[
                    styles.paletteBoxOuter,
                    {
                      marginRight: index === group.data.length - 1 ? 0 : 20,
                    }
                  ]}
                  activeOpacity={0.85}
                  onPress={onPalettePress ? () => onPalettePress({ group: group.group, index }) : undefined}
                >
                  <View style={styles.paletteBox}>
                    {item.map((color, i) => (
                      <View
                        key={i}
                        style={[
                          styles.color,
                          { backgroundColor: color, marginRight: i === item.length - 1 ? 0 : 6 }
                        ]}
                      />
                    ))}
                  </View>
                  <View style={styles.paletteCodesRow}>
                    {item.map((color, i) => (
                      <Text key={i} style={[styles.paletteCode, { color }]}>{color.toUpperCase()}</Text>
                    ))}
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      ))}
      {userPalettes.length > 0 && (
        <View style={styles.group}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <TouchableOpacity activeOpacity={0.7} onPress={onPalettePress ? () => onPalettePress(0) : undefined}>
              <Text style={styles.groupTitle}>{userPalettesTitle}</Text>
            </TouchableOpacity>
            {onRemoveAllPalettes && (
              <TouchableOpacity onPress={onRemoveAllPalettes} style={{ marginLeft: 8, padding: 2 }}>
                <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                  <Circle cx={11} cy={11} r={10} stroke="#fff" strokeWidth={2} fill="#23242a" />
                  <Path d="M7 7l8 8M15 7l-8 8" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
                </Svg>
              </TouchableOpacity>
            )}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 8 }}>
            {userPalettes.map((item, index) => (
              <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  style={[
                    styles.paletteBoxOuter,
                    {
                      marginRight: index === userPalettes.length - 1 ? 0 : 20,
                    }
                  ]}
                  activeOpacity={0.85}
                  onPress={onPalettePress ? () => onPalettePress(index) : undefined}
                >
                  <View style={styles.paletteBox}>
                    {item.colors.map((color, i) => (
                      <View
                        key={i}
                        style={[
                          styles.color,
                          { backgroundColor: color, marginRight: i === item.colors.length - 1 ? 0 : 6 }
                        ]}
                      />
                    ))}
                  </View>
                  <View style={styles.paletteCodesRow}>
                    {item.colors.map((color, i) => (
                      <Text key={i} style={[styles.paletteCode, { color }]}>{color.toUpperCase()}</Text>
                    ))}
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    marginBottom: 24,
    alignItems: 'center',
  },
  groupTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 10,
    letterSpacing: 1,
  },
  paletteBoxOuter: {
    marginRight: 20,
    alignItems: 'center',
  },
  paletteBox: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#23242a',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  color: {
    width: 36,
    height: 36,
  },
  paletteCodesRow: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 8,
  },
  paletteCode: {
    fontSize: 12,
    fontWeight: 'bold',
    backgroundColor: '#23242a',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 6,
    letterSpacing: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 2,
  },
}); 