import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';

function toHex(val) {
  // Güvenli değer kontrolü
  const safeVal = Math.max(0, Math.min(255, Math.round(val || 0)));
  const hex = safeVal.toString(16).toUpperCase();
  return hex.length === 1 ? '0' + hex : hex;
}

function isValidHex(hex) {
  if (!hex || typeof hex !== 'string') return false;
  return /^#[0-9A-F]{6}$/i.test(hex);
}

export default function ColorSliders({ color, onChange, label, isCollapsed = false }) {
  // color: string veya { hex, opacity }
  const hex = typeof color === 'string' ? color : (color?.hex || '#000000');
  const initialOpacity = typeof color === 'string' ? 1 : (color?.opacity ?? 1);
  const [opacity, setOpacity] = useState(initialOpacity);
  const [hexInput, setHexInput] = useState(hex);
  const [isEditingHex, setIsEditingHex] = useState(false);

  // Hex değiştiğinde RGB değerlerini güvenli şekilde güncelle
  const cleanHex = hex.startsWith('#') ? hex.slice(1) : hex;
  const r = parseInt(cleanHex.slice(0, 2) || '00', 16) || 0;
  const g = parseInt(cleanHex.slice(2, 4) || '00', 16) || 0;
  const b = parseInt(cleanHex.slice(4, 6) || '00', 16) || 0;

  useEffect(() => { 
    const safeOpacity = typeof initialOpacity === 'number' ? initialOpacity : 1;
    const safeHex = hex || '#000000';
    
    setOpacity(safeOpacity); 
    setHexInput(safeHex);
  }, [color, hex, initialOpacity]);

  const handleChange = (newR, newG, newB, newOpacity = opacity) => {
    // Güvenli değerler
    const safeR = Math.max(0, Math.min(255, newR || 0));
    const safeG = Math.max(0, Math.min(255, newG || 0));
    const safeB = Math.max(0, Math.min(255, newB || 0));
    const safeOpacity = Math.max(0, Math.min(1, newOpacity || 1));
    
    const newHex = `#${toHex(safeR)}${toHex(safeG)}${toHex(safeB)}`;
    setHexInput(newHex);
    
    // Güvenli şekilde onChange çağır
    if (onChange) {
      onChange({ hex: newHex, opacity: safeOpacity });
    }
  };

  const handleHexChange = (text) => {
    setHexInput(text);
    // Anlık güncelleme - geçerli hex ise hemen uygula
    if (isValidHex(text) && onChange) {
      onChange({ hex: text.toUpperCase(), opacity });
    }
  };

  const handleHexSubmit = () => {
    if (isValidHex(hexInput) && onChange) {
      onChange({ hex: hexInput.toUpperCase(), opacity });
    } else {
      setHexInput(hex); // Geçersiz hex ise eski değere geri dön
    }
    setIsEditingHex(false);
  };

  const handleHexBlur = () => {
    handleHexSubmit();
  };

  if (isCollapsed) {
    return (
      <View style={styles.containerCollapsed}>
        <View style={styles.labelRowCollapsed}>
          <Text style={styles.labelCollapsed}>{label}</Text>
          <TouchableOpacity onPress={() => setIsEditingHex(true)}>
            <Text style={[styles.hexCollapsed, { color: hex }]}>{hex}</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.colorBoxCollapsed, { backgroundColor: `rgba(${r},${g},${b},${opacity})` }]} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {isEditingHex ? (
          <TextInput
            style={[styles.hexInput, { color: hex }]}
            value={hexInput}
            onChangeText={handleHexChange}
            onSubmitEditing={handleHexSubmit}
            onBlur={handleHexBlur}
            autoFocus={true}
            selectTextOnFocus={true}
            maxLength={7}
            keyboardType="default"
            autoCapitalize="characters"
          />
        ) : (
          <TouchableOpacity onPress={() => setIsEditingHex(true)}>
            <Text style={[styles.hex, { color: hex }]}>{hex}</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.row}><Text style={styles.chan}>R</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={255}
          value={r}
          minimumTrackTintColor={hex}
          maximumTrackTintColor="#444"
          thumbTintColor={hex}
          onValueChange={val => handleChange(Math.round(val), g, b)}
        />
        <Text style={styles.value}>{r}</Text>
      </View>
      <View style={styles.row}><Text style={styles.chan}>G</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={255}
          value={g}
          minimumTrackTintColor={hex}
          maximumTrackTintColor="#444"
          thumbTintColor={hex}
          onValueChange={val => handleChange(r, Math.round(val), b)}
        />
        <Text style={styles.value}>{g}</Text>
      </View>
      <View style={styles.row}><Text style={styles.chan}>B</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={255}
          value={b}
          minimumTrackTintColor={hex}
          maximumTrackTintColor="#444"
          thumbTintColor={hex}
          onValueChange={val => handleChange(r, g, Math.round(val))}
        />
        <Text style={styles.value}>{b}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.chan}>O</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          step={0.01}
          value={opacity}
          minimumTrackTintColor={hex}
          maximumTrackTintColor="#444"
          thumbTintColor={hex}
          onValueChange={val => {
            setOpacity(val);
            if (onChange) {
              handleChange(r, g, b, val);
            }
          }}
        />
        <Text style={styles.value}>{Math.round(opacity * 100)}</Text>
      </View>
      <View style={[styles.colorBox, { backgroundColor: `rgba(${r},${g},${b},${opacity})` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#23242a',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    marginHorizontal: 8,
    minWidth: 180,
    maxWidth: 240,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 2,
  },
  containerCollapsed: {
    backgroundColor: '#23242a',
    borderRadius: 12,
    padding: 8,
    marginBottom: 8,
    marginHorizontal: 8,
    minWidth: 120,
    maxWidth: 160,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 2,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  labelRowCollapsed: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  labelCollapsed: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  hex: {
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 8,
  },
  hexCollapsed: {
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 4,
  },
  hexInput: {
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 60,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  chan: {
    color: '#fff',
    width: 16,
    fontWeight: 'bold',
    fontSize: 13,
  },
  slider: {
    flex: 1,
    marginHorizontal: 8,
  },
  value: {
    color: '#fff',
    width: 28,
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: 12,
  },
  colorBox: {
    width: 32,
    height: 16,
    borderRadius: 4,
    marginTop: 6,
    alignSelf: 'flex-end',
    borderWidth: 1,
    borderColor: '#fff',
  },
  colorBoxCollapsed: {
    width: 30,
    height: 15,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-end',
    borderWidth: 1,
    borderColor: '#fff',
  },
}); 