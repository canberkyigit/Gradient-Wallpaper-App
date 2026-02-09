import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Modal, TouchableOpacity, Dimensions, TextInput, Animated, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GradientPreview from '../components/GradientPreview';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

// Renk analizi fonksiyonları (HomeScreen'den kopyalandı)
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function getColorName(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 'Unknown';
  
  const { r, g, b } = rgb;
  
  // Renk analizi
  if (r > 200 && g > 200 && b > 200) return 'White';
  if (r < 50 && g < 50 && b < 50) return 'Black';
  if (r > 200 && g < 100 && b < 100) return 'Red';
  if (r < 100 && g > 200 && b < 100) return 'Green';
  if (r < 100 && g < 100 && b > 200) return 'Blue';
  if (r > 200 && g > 200 && b < 100) return 'Yellow';
  if (r > 200 && g < 100 && b > 200) return 'Magenta';
  if (r < 100 && g > 200 && b > 200) return 'Cyan';
  if (r > 200 && g > 100 && g < 150 && b < 100) return 'Orange';
  if (r > 150 && g < 100 && b > 150) return 'Purple';
  if (r > 150 && g > 150 && b < 100) return 'Lime';
  if (r < 100 && g > 150 && b > 150) return 'Teal';
  if (r > 150 && g < 150 && b < 100) return 'Pink';
  if (r > 100 && r < 200 && g > 100 && g < 200 && b > 100 && b < 200) return 'Gray';
  
  return 'Custom';
}

function generateGradientName(gradient) {
  const colors = gradient.colors;
  const colorNames = colors.map(color => {
    const hex = typeof color === 'string' ? color : color.hex;
    return getColorName(hex);
  });
  
  // Renk kombinasyonuna göre özel isimler
  if (colorNames.length === 2) {
    const [color1, color2] = colorNames;
    
    // Özel kombinasyonlar
    if (color1 === 'Red' && color2 === 'Blue') return 'Sunset';
    if (color1 === 'Blue' && color2 === 'Purple') return 'Ocean';
    if (color1 === 'Orange' && color2 === 'Pink') return 'Sunrise';
    if (color1 === 'Green' && color2 === 'Blue') return 'Forest';
    if (color1 === 'Purple' && color2 === 'Pink') return 'Neon';
    if (color1 === 'Yellow' && color2 === 'Orange') return 'Fire';
    if (color1 === 'Blue' && color2 === 'Cyan') return 'Sky';
    if (color1 === 'Red' && color2 === 'Orange') return 'Flame';
    if (color1 === 'Purple' && color2 === 'Blue') return 'Galaxy';
    if (color1 === 'Green' && color2 === 'Yellow') return 'Nature';
    
    // Genel kombinasyon
    return `${color1} ${color2}`;
  }
  
  return colorNames.join(' ');
}

const { width, height } = Dimensions.get('window');

function IPhoneMockup({ gradient }) {
  const hours = Math.floor(Math.random() * 12) + 1;
  const minutes = (Math.floor(Math.random() * 60)).toString().padStart(2, '0');
  const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
  const day = Math.floor(Math.random() * 28) + 1;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[Math.floor(Math.random() * 12)];
  const dateStr = `${month} ${day}`;
  const timeStr = `${hours}:${minutes} ${ampm}`;
  
  return (
    <View style={styles.mockupContainer}>
      <View style={styles.mockupPhone}>
        <GradientPreview gradient={gradient} small style={styles.mockupGradient} />
        {/* Saat ve tarih */}
        <View style={styles.mockupTimeContainer}>
          <Text style={styles.mockupTime}>{timeStr}</Text>
          <Text style={styles.mockupDate}>{dateStr}</Text>
        </View>
        {/* Çentik */}
        <View style={styles.mockupNotch} />
      </View>
    </View>
  );
}

function GradientCard({ item, onPress, onRemove, onNameChange, index }) {
  const { gradient, name } = item;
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
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      // Animasyon tamamlandıktan sonra silme işlemini gerçekleştir
      setTimeout(() => {
        onRemove();
      }, 50);
    });
  };

  return (
    <Animated.View style={[styles.cardContainer, { opacity: fadeAnim }]}>
      <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
        <TouchableOpacity 
          style={styles.cardTouchable} 
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          {/* Gradient Preview */}
          <View style={styles.gradientContainer}>
            <GradientPreview gradient={gradient} small style={styles.gradientPreview} />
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
              placeholder="Gradient Name"
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={name}
              onChangeText={onNameChange}
              maxLength={32}
              keyboardAppearance="dark"
            />

            {/* Color Palette */}
            <View style={styles.colorPalette}>
              {gradient.colors.map((color, i) => (
                <View key={i} style={[styles.colorSwatch, { backgroundColor: typeof color === 'string' ? color : color.hex }]} />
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

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      const fetchFavorites = async () => {
        const data = await AsyncStorage.getItem('favorites');
        let favs = data ? JSON.parse(data) : [];
        favs = favs.map(f => {
          if (f.gradient) {
            // Yeni format: { gradient: {...}, name: "..." }
            return f;
          } else {
            // Eski format: sadece gradient objesi
            const gradientName = generateGradientName(f);
            return { gradient: f, name: gradientName };
          }
        });
        setFavorites(favs);
      };
      fetchFavorites();
    }, [])
  );

  const openModal = (item) => {
    // HomeScreen'e gradient ile git
    navigation.navigate('Home', { gradient: item.gradient, paletteName: item.name || 'Favorite Gradient' });
  };



  const removeFavorite = async (item) => {
    // Önce state'i güncelle, sonra AsyncStorage'ı güncelle
    setFavorites(prevFavorites => {
      const newFavorites = prevFavorites.filter(f => JSON.stringify(f.gradient) !== JSON.stringify(item.gradient));
      // AsyncStorage'ı async olarak güncelle
      AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const handleNameChange = async (idx, newName) => {
    setFavorites(prevFavorites => {
      const newFavorites = [...prevFavorites];
      newFavorites[idx] = { ...newFavorites[idx], name: newName };
      // AsyncStorage'ı async olarak güncelle
      AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const filteredFavorites = favorites.filter(f =>
    !search.trim() || (f.name || '').toLowerCase().includes(search.trim().toLowerCase())
  );

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIcon}>
        <Ionicons name="heart-outline" size={64} color="rgba(255,255,255,0.3)" />
      </View>
      <Text style={styles.emptyTitle}>No Favorites Yet</Text>
      <Text style={styles.emptySubtitle}>
        Your favorite gradients will appear here
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#18181c" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <Text style={styles.headerSubtitle}>
          {favorites.length} gradient{favorites.length !== 1 ? 's' : ''}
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
          placeholder="Search favorites..."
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

      {/* Favorites List */}
      <FlatList
        data={filteredFavorites}
        keyExtractor={(item, index) => `favorite-${JSON.stringify(item.gradient)}-${index}`}
        renderItem={({ item, index }) => (
          <GradientCard
            item={item}
            index={index}
            onPress={() => openModal(item)}
            onRemove={() => removeFavorite(item)}
            onNameChange={name => handleNameChange(index, name)}
          />
        )}
        ListEmptyComponent={EmptyState}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        removeClippedSubviews={false}
      />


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
    marginBottom: 24,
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
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  separator: {
    height: 16,
  },
  cardContainer: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#23242a',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  cardTouchable: {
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
    marginBottom: 12,
  },
  colorSwatch: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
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
  modalActionButton: {
    marginTop: 24,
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
  mockupContainer: {
    alignItems: 'center',
  },
  mockupPhone: {
    width: 220,
    height: 440,
    borderRadius: 36,
    overflow: 'hidden',
    backgroundColor: '#000',
    borderWidth: 4,
    borderColor: '#333',
    position: 'relative',
  },
  mockupGradient: {
    width: '100%',
    height: '100%',
  },
  mockupTimeContainer: {
    position: 'absolute',
    top: 28,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 20,
  },
  mockupTime: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '600',
    letterSpacing: 1,
    textShadowColor: '#0008',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  mockupDate: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '400',
    marginTop: 2,
    textShadowColor: '#0008',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  mockupNotch: {
    position: 'absolute',
    top: 0,
    left: 60,
    width: 100,
    height: 16,
    backgroundColor: '#333',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    zIndex: 10,
  },
}); 