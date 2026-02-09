import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions, ScrollView, Alert, Modal, PanResponder, Share, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import GradientPreview from '../components/GradientPreview';
import GradientTypeSelector from '../components/GradientTypeSelector';
import FavoriteButton from '../components/FavoriteButton';
import RandomGradientButton from '../components/RandomGradientButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Path } from 'react-native-svg';
import ColorSliders from '../components/ColorSliders';
import ColorPositionControl from '../components/ColorPositionControl';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { captureRef } from 'react-native-view-shot';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFastPreview } from '../context/FastPreviewContext';
import { useShare } from '../context/ShareContext';
import AdService from '../services/AdService';

const { width, height } = Dimensions.get('window');

function normalizeColors(colors) {
  return colors.map(c =>
    typeof c === 'string'
      ? { hex: c, opacity: 1 }
      : { hex: c.hex, opacity: c.opacity ?? 1 }
  );
}

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
}

// Renk analizi fonksiyonları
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
    // Eğer color bir obje ise (hex ve opacity içeriyorsa)
    if (typeof color === 'object' && color !== null) {
      const hex = color.hex || '#000000';
      return getColorName(hex);
    }
    
    // Eğer color bir string ise
    if (typeof color === 'string') {
      return getColorName(color);
    }
    
    // Geçersiz renk durumunda
    console.warn('Invalid color format in generateGradientName:', color);
    return 'Unknown';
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

function getRandomGradient(opacityMode = false) {
  const color1 = getRandomColor();
  let color2 = getRandomColor();
  // Aynı renk olmasın diye
  while (color2 === color1) color2 = getRandomColor();
  const angle = Math.floor(Math.random() * 360);
  const types = ['linear', 'radial', 'conic', 'angular'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  // Opacity mode aktifse, rastgele bir rengin opacity'sini 0 yap
  if (opacityMode) {
    const randomIndex = Math.floor(Math.random() * 2); // 0 veya 1
    const colors = [
      { hex: color1, opacity: randomIndex === 0 ? 0 : 1 },
      { hex: color2, opacity: randomIndex === 1 ? 0 : 1 }
    ];
    return { type, colors, angle };
  }
  
  return { type, colors: [color1, color2], angle };
}

const defaultGradient = {
  type: 'linear',
  colors: ['#FFD600', '#23242a'],
  angle: 45
};

const defaultPositions = {
  color1: { x: 0.2, y: 0.3 },
  color2: { x: 0.8, y: 0.7 }
};

function IPhoneMockup({ gradient, positions }) {
  return (
    <View style={{ alignItems: 'center', marginTop: 8, marginBottom: 8 }}>
      {/* iPhone 15 Pro mockup */}
      <View style={{ 
        width: 240, 
        height: 480, 
        borderRadius: 40, 
        overflow: 'hidden', 
        backgroundColor: '#1a1a1a', 
        borderWidth: 6, 
        borderColor: '#2a2a2a',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.3,
        shadowRadius: 30,
        elevation: 20,
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        {/* Gradient background */}
        <GradientPreview gradient={gradient} positions={positions} small style={{ width: 240, height: 480, borderRadius: 40 }} />
        
        {/* Dynamic Island */}
        <View style={{ 
          position: 'absolute', 
          top: 12, 
          left: '50%', 
          transform: [{ translateX: -40 }],
          width: 80, 
          height: 24, 
          backgroundColor: '#000', 
          borderRadius: 12, 
          zIndex: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4
        }} />
        
        {/* Status bar */}
        <View style={{ 
          position: 'absolute', 
          top: 48, 
          left: 0, 
          right: 0, 
          flexDirection: 'row', 
          justifyContent: 'space-between', 
          paddingHorizontal: 24, 
          zIndex: 20 
        }}>
          <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>9:41</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <View style={{ width: 16, height: 8, borderRadius: 4, backgroundColor: '#fff' }} />
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff' }} />
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff' }} />
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff' }} />
          </View>
        </View>
        
        {/* Lock screen time */}
        <View style={{ 
          position: 'absolute', 
          top: 120, 
          left: 0, 
          right: 0, 
          alignItems: 'center', 
          zIndex: 20 
        }}>
          <Text style={{ 
            color: '#fff', 
            fontSize: 48, 
            fontWeight: '300', 
            letterSpacing: 2, 
            textShadowColor: 'rgba(0,0,0,0.5)', 
            textShadowOffset: { width: 0, height: 1 }, 
            textShadowRadius: 8 
          }}>
            {new Date().toLocaleTimeString('en-US', { 
              hour: 'numeric', 
              minute: '2-digit',
              hour12: true 
            })}
          </Text>
          <Text style={{ 
            color: '#fff', 
            fontSize: 20, 
            fontWeight: '400', 
            marginTop: 8, 
            textShadowColor: 'rgba(0,0,0,0.5)', 
            textShadowOffset: { width: 0, height: 1 }, 
            textShadowRadius: 4 
          }}>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric' 
            })}
          </Text>
        </View>
        
        {/* Home indicator */}
        <View style={{ 
          position: 'absolute', 
          bottom: 12, 
          left: '50%', 
          transform: [{ translateX: -30 }],
          width: 60, 
          height: 4, 
          backgroundColor: '#fff', 
          borderRadius: 2, 
          zIndex: 10,
          opacity: 0.8
        }} />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [gradient, setGradient] = useState(defaultGradient);
  const [isFavorite, setIsFavorite] = useState(false);
  const [positions, setPositions] = useState(defaultPositions);
  const [editPoint, setEditPoint] = useState(false);
  const [hidePoints, setHidePoints] = useState(false);
  const [showPositionControl, setShowPositionControl] = useState(false); // Default kapalı
  const [isColorPanelCollapsed, setIsColorPanelCollapsed] = useState(true); // Color panel durumu - default kapalı
  const [showColorPanel, setShowColorPanel] = useState(false); // Color panel'i tamamen göster/gizle - default kapalı
  const [isOpacityMode, setIsOpacityMode] = useState(true); // Opacity mode aktif/pasif (default gece modu)
  const [adStatus, setAdStatus] = useState({
    downloadCount: 0,
    maxFreeDownloads: 5,
    remainingDownloads: 5,
    needsAd: false,
    lastResetDate: null,
    isNewDay: false
  });
  const [selectedPaletteName, setSelectedPaletteName] = useState('');

  // Favori butonu animasyonları
  const [heartScaleAnim] = useState(new Animated.Value(1));
  const [heartRotationAnim] = useState(new Animated.Value(0));
  const [heartGlowAnim] = useState(new Animated.Value(0));

  // Download butonu animasyonları
  const [downloadScaleAnim] = useState(new Animated.Value(1));
  const [downloadBounceAnim] = useState(new Animated.Value(0));
  const [downloadGlowAnim] = useState(new Animated.Value(0));
  const [downloadProgressAnim] = useState(new Animated.Value(0));

  const gradientRef = useRef();
  const [mockupVisible, setMockupVisible] = useState(false);
  const isPaletteAddMode = !!route.params?.paletteAddMode;
  const { isFastPreviewMode, setIsFastPreviewMode } = useFastPreview();
  const { setShareFunction } = useShare();

  // Fast Preview Mode için PanResponder
  const fastPreviewPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => false,
    onPanResponderGrant: () => {
      setIsFastPreviewMode(true);
    },
    onPanResponderRelease: () => {
      setIsFastPreviewMode(false);
    },
    onPanResponderTerminate: () => {
      setIsFastPreviewMode(false);
    },
  });

  // Gradient geçmişine ekle




  // Sonraki gradiente git
  const goToNextGradient = () => {
    if (historyIndex < gradientHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setIsFromHistory(true); // Geçmişten geldiğini belirt
      setGradient(gradientHistory[newIndex]);
    }
  };

  // Gradient geçmişini yönet
  const [isFromHistory, setIsFromHistory] = useState(false);
  
  // İlk açıldığında random gradient oluştur
  React.useEffect(() => {
    if (!route.params?.palette) {
      const initialGradient = getRandomGradient(isOpacityMode);
      setGradient(initialGradient);
      setSelectedPaletteName(''); // Random gradient için palette ismi yok
    }
  }, [isOpacityMode]);

  // Palette'den gelen gradient'i ayarla
  React.useEffect(() => {
    if (route.params?.gradient) {
      setGradient(route.params.gradient);
      setSelectedPaletteName(route.params.paletteName || '');
    }
  }, [route.params?.gradient, route.params?.paletteName]);

  // AdService'i initialize et ve ad durumunu güncelle
  React.useEffect(() => {
    const initializeAds = async () => {
      await AdService.initialize();
      const status = await AdService.getAdStatus();
      setAdStatus(status);
    };
    initializeAds();
  }, []);

  // HomeScreen focus olduğunda adStatus'u güncelle (Settings'ten dönüş için)
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const status = await AdService.getAdStatus();
      setAdStatus(status);
    });

    return unsubscribe;
  }, [navigation]);





  React.useEffect(() => {
    const checkFavorite = async () => {
      const data = await AsyncStorage.getItem('favorites');
      const favs = data ? JSON.parse(data) : [];
      setIsFavorite(favs.some(g => JSON.stringify(g) === JSON.stringify(gradient)));
    };
    checkFavorite();
  }, [gradient]);

  React.useEffect(() => {
    if (route.params?.palette) {
      setGradient(g => ({ ...g, colors: route.params.palette }));
      setSelectedPaletteName(route.params.paletteName || ''); // Palette ismini ayarla
    }
  }, [route.params?.palette, route.params?.paletteName]);

  const animateHeartPress = () => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Scale animasyonu
    Animated.sequence([
      Animated.timing(heartScaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(heartScaleAnim, {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(heartScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Rotation animasyonu
    Animated.timing(heartRotationAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      heartRotationAnim.setValue(0);
    });
    
    // Glow animasyonu (favori eklenirken)
    if (!isFavorite) {
      Animated.sequence([
        Animated.timing(heartGlowAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(heartGlowAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const toggleFavorite = async () => {
    // Animasyonu başlat
    animateHeartPress();
    
    const data = await AsyncStorage.getItem('favorites');
    let favs = data ? JSON.parse(data) : [];
    if (isFavorite) {
      favs = favs.filter(g => JSON.stringify(g) !== JSON.stringify(gradient));
    } else {
      // Otomatik isim oluştur
      const gradientName = generateGradientName(gradient);
      const gradientWithName = { ...gradient, name: gradientName };
      favs.push(gradientWithName);
    }
    await AsyncStorage.setItem('favorites', JSON.stringify(favs));
    setIsFavorite(!isFavorite);
  };

  // Renk sliderlarını güncelle
  const handleColorChange = (index, newColor) => {
    // Güvenli değer kontrolü
    if (typeof index !== 'number' || index < 0 || !gradient.colors || !Array.isArray(gradient.colors)) {
      console.warn('Invalid color change parameters:', { index, newColor, colors: gradient.colors });
      return;
    }
    
    const newColors = [...gradient.colors];
    
    // newColor'un geçerli bir obje olduğundan emin ol
    if (newColor && typeof newColor === 'object' && newColor.hex) {
      newColors[index] = newColor;
    } else {
      console.warn('Invalid newColor format:', newColor);
      return;
    }
    
    const newGradient = { ...gradient, colors: newColors };
    setGradient(newGradient);
    setSelectedPaletteName(''); // Gradient değiştiğinde palette ismini temizle
  };

  const animateDownloadPress = () => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Scale animasyonu - küçülüp büyüme
    Animated.sequence([
      Animated.timing(downloadScaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(downloadScaleAnim, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(downloadScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Bounce animasyonu - yukarı aşağı zıplama
    Animated.sequence([
      Animated.timing(downloadBounceAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(downloadBounceAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Glow animasyonu - yeşil glow efekti
    Animated.sequence([
      Animated.timing(downloadGlowAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(downloadGlowAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Progress animasyonu - indirme simülasyonu
    Animated.timing(downloadProgressAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      downloadProgressAnim.setValue(0);
    });
  };

  // Gradienti JPG olarak indir
  const handleDownload = async () => {
    // Animasyonu başlat
    animateDownloadPress();
    
    try {
      // Reklam durumunu kontrol et
      const canDownload = await AdService.canDownload();
      const currentCount = await AdService.getDownloadCount();
      
      if (!canDownload) {
        // Reklam göster (Test modu)
        Alert.alert(
          'Watch Ad to Download (TEST MODE)',
          'You\'ve reached your daily download limit. Watch a short ad to download this wallpaper.\n\n⚠️ TEST MODE: Ad will simulate for 2 seconds',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Watch Ad (Test)',
              onPress: async () => {
                // Loading göster
                Alert.alert('Loading Ad...', 'Please wait while the ad loads...');
                
                const adWatched = await AdService.showRewardedAd();
                if (adWatched) {
                  // Reklam izlendiyse indirme işlemini yap
                  await performDownload();
                  Alert.alert('Ad Completed!', 'Thank you for watching the ad. Your wallpaper has been downloaded.');
                } else {
                  Alert.alert('Ad Failed', 'Please try again later.');
                }
              }
            }
          ]
        );
        return;
      }
      
      // Ücretsiz indirme
      await performDownload();
      
    } catch (e) {
      setHidePoints(false);
      Alert.alert('Error', 'Could not save image.');
    }
  };

  // Gerçek indirme işlemi
  const performDownload = async () => {
    try {
      // Pan noktalarını ve panelleri geçici olarak gizle
      const wasColorPanelOpen = showColorPanel;
      const wasPositionControlOpen = showPositionControl;
      const wasHidePoints = hidePoints;
      
      setHidePoints(true);
      setShowColorPanel(false);
      setShowPositionControl(false);
      
      // Panellerin kapanması için kısa bir bekleme
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        setHidePoints(wasHidePoints);
        setShowColorPanel(wasColorPanelOpen);
        setShowPositionControl(wasPositionControlOpen);
        Alert.alert('Permission required', 'Gallery access is needed to save the image.');
        return;
      }
      
      const uri = await captureRef(gradientRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });
      const asset = await MediaLibrary.createAssetAsync(uri);
      await MediaLibrary.createAlbumAsync('Gradient Wallpapers', asset, false);
      
      // Pan noktalarını ve panelleri eski durumuna geri getir
      setHidePoints(wasHidePoints);
      setShowColorPanel(wasColorPanelOpen);
      setShowPositionControl(wasPositionControlOpen);
      
      // İndirme sayısını artır ve ad durumunu güncelle
      const currentCount = await AdService.getDownloadCount();
      await AsyncStorage.setItem('downloadCount', (currentCount + 1).toString());
      
      // Ad durumunu güncelle
      const newStatus = await AdService.getAdStatus();
      setAdStatus(newStatus);
      
      // Başarılı indirme için haptic feedback
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      Alert.alert('Saved!', 'Gradient saved to your gallery.');
    } catch (e) {
      // Hata durumunda da pan noktalarını ve panelleri eski durumuna geri getir
      setHidePoints(wasHidePoints);
      setShowColorPanel(wasColorPanelOpen);
      setShowPositionControl(wasPositionControlOpen);
      Alert.alert('Error', 'Could not save image.');
    }
  };

  // Gradienti paylaş
  const handleShare = async () => {
    // Panellerin mevcut durumunu kaydet
    const wasColorPanelOpen = showColorPanel;
    const wasPositionControlOpen = showPositionControl;
    const wasHidePoints = hidePoints;
    
    try {
      // Pan noktalarını ve panelleri geçici olarak gizle
      setHidePoints(true);
      setShowColorPanel(false);
      setShowPositionControl(false);
      
      // Panellerin kapanması için kısa bir bekleme
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const uri = await captureRef(gradientRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });
      
      // Pan noktalarını ve panelleri eski durumuna geri getir
      setHidePoints(wasHidePoints);
      setShowColorPanel(wasColorPanelOpen);
      setShowPositionControl(wasPositionControlOpen);
      
      // Share işlemini gerçekleştir
      await Share.share({
        url: uri,
        title: 'Gradient Wallpaper',
        message: 'Check out this amazing gradient wallpaper I created!',
      });
      
    } catch (e) {
      // Hata durumunda da pan noktalarını ve panelleri eski durumuna geri getir
      setHidePoints(wasHidePoints);
      setShowColorPanel(wasColorPanelOpen);
      setShowPositionControl(wasPositionControlOpen);
      Alert.alert('Error', 'Could not share image.');
    }
  };



  // Share fonksiyonunu context'e kaydet
  React.useEffect(() => {
    setShareFunction(() => handleShare);
  }, [gradient, positions]);

  return (
    <View style={{ flex: 1, backgroundColor: '#18181c' }}>
            {/* Sol üst köşe indirme butonu */}
      {!isFastPreviewMode && (
        <View style={styles.downloadContainer}>
          <TouchableOpacity style={styles.downloadButton} onPress={handleDownload} activeOpacity={0.8}>
            <Animated.View
              style={{
                transform: [
                  { scale: downloadScaleAnim },
                  {
                    translateY: downloadBounceAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -8],
                    }),
                  },
                ],
                shadowColor: '#4CAF50',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: downloadGlowAnim,
                shadowRadius: 15,
                elevation: downloadGlowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 12],
                }),
              }}
            >
              <Svg width={32} height={32} viewBox="0 0 32 32" fill="none">
                <Path d="M16 5v16" stroke="#fff" strokeWidth={2.2} strokeLinecap="round"/>
                <Path d="M10 17l6 6 6-6" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M6 27h20" stroke="#fff" strokeWidth={2.2} strokeLinecap="round"/>
              </Svg>
              <View style={styles.downloadBadge}>
                <Text style={styles.downloadBadgeText}>{adStatus.remainingDownloads}</Text>
              </View>
            </Animated.View>
          </TouchableOpacity>
        </View>
      )}
      {/* Sağ üst köşe kalp butonu */}
      {!isFastPreviewMode && (
        <View style={styles.heartContainer}>
          <TouchableOpacity style={styles.heartButton} onPress={toggleFavorite} activeOpacity={0.8}>
            <Animated.View
              style={{
                transform: [
                  { scale: heartScaleAnim },
                  {
                    rotate: heartRotationAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg'],
                    }),
                  },
                ],
                shadowColor: isFavorite ? '#ff4757' : 'transparent',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: heartGlowAnim,
                shadowRadius: 12,
                elevation: heartGlowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 10],
                }),
              }}
            >
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={32} 
                color={isFavorite ? "#ff4757" : "#fff"} 
              />
            </Animated.View>
          </TouchableOpacity>
        </View>
      )}
              <View 
          ref={gradientRef} 
          collapsable={false} 
          style={{ flex: 1, backgroundColor: '#23242a' }}
          {...fastPreviewPanResponder.panHandlers}
        >
          <GradientPreview gradient={gradient} setGradient={setGradient} positions={positions} />
          {!hidePoints && showPositionControl && !isFastPreviewMode && (
            <ColorPositionControl
              colors={gradient.colors}
              positions={positions}
              setPositions={setPositions}
              isCollapsed={isColorPanelCollapsed}
              isHidden={!showColorPanel}
            />
          )}
        </View>
      {/* Overlay alt kontroller */}
      {showColorPanel && !isFastPreviewMode && (
        <View style={[
          styles.overlayBottom, 
          isColorPanelCollapsed && styles.overlayBottomCollapsed
        ]} pointerEvents="box-none">
        <TouchableOpacity 
          style={styles.colorPanelToggle}
          onPress={() => setIsColorPanelCollapsed(!isColorPanelCollapsed)}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={isColorPanelCollapsed ? "chevron-up" : "chevron-down"} 
            size={24} 
            color="#fff" 
          />
        </TouchableOpacity>
        <View style={[
          styles.colorSlidersRow,
          isColorPanelCollapsed && styles.colorSlidersRowCollapsed
        ]}>
          {gradient.colors.map((color, i) => (
            <ColorSliders
              key={i}
              color={color}
              label={`Color ${i + 1}`}
              onChange={newColor => handleColorChange(i, newColor)}
              isCollapsed={isColorPanelCollapsed}
            />
          ))}
        </View>
      </View>
      )}
      {/* Random butonunu tab bar'ın üstüne ortalanmış ve yukarı taşmış şekilde göster */}
      {!isFastPreviewMode && (
        <View style={styles.fabContainer} pointerEvents="box-none">
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <TouchableOpacity
            style={styles.addToPalettesButton}
            onPress={() => {
              const colors = gradient.colors.map(c => (typeof c === 'string' ? c : c.hex));
              navigation.navigate('Palettes', { newPalette: colors, selectedTab: 'user' });
            }}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.addToPalettesGradient}
            >
              <Ionicons name="add-circle" size={32} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
          {/* Position Control Toggle Button */}
          <TouchableOpacity
            style={styles.positionToggleButton}
            onPress={() => setShowPositionControl(!showPositionControl)}
            activeOpacity={0.85}
          >
            {showPositionControl ? (
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.positionToggleGradient}
              >
                <Ionicons name="location" size={28} color="#fff" />
              </LinearGradient>
            ) : (
              <View style={styles.positionToggleInactive}>
                <Ionicons name="location-outline" size={28} color="#fff" />
              </View>
            )}
          </TouchableOpacity>
          <View style={styles.fabWrapper}>
            <RandomGradientButton 
              setGradient={(newGradient) => {
                setGradient(newGradient);
                setSelectedPaletteName(''); // Random gradient için palette ismini temizle
              }} 
              isOpacityMode={isOpacityMode} 
            />
          </View>
          {/* Color Controls Toggle Button */}
          <TouchableOpacity
            style={styles.colorToggleButton}
            onPress={() => setShowColorPanel(!showColorPanel)}
            activeOpacity={0.85}
          >
            {showColorPanel ? (
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.colorToggleGradient}
              >
                <Ionicons name="color-palette" size={28} color="#fff" />
              </LinearGradient>
            ) : (
              <View style={styles.colorToggleInactive}>
                <Ionicons name="color-palette-outline" size={28} color="#fff" />
              </View>
            )}
          </TouchableOpacity>
          {/* Opacity Mode Toggle Button */}
          <TouchableOpacity
            style={styles.opacityToggleButton}
            onPress={() => {
              setIsOpacityMode(!isOpacityMode);
              const newGradient = getRandomGradient(!isOpacityMode);
              setGradient(newGradient);
              setSelectedPaletteName(''); // Opacity mode değiştiğinde palette ismini temizle
            }}
            activeOpacity={0.85}
          >
            {isOpacityMode ? (
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.opacityToggleGradient}
              >
                <Ionicons name="moon" size={28} color="#fff" />
              </LinearGradient>
            ) : (
              <View style={styles.opacityToggleInactive}>
                <Ionicons name="sunny" size={28} color="#fff" />
              </View>
            )}
          </TouchableOpacity>

        </View>
      </View>
      )}
      {!isFastPreviewMode && (
        <View style={{ position: 'absolute', top: 60, left: 0, right: 0, alignItems: 'center', zIndex: 50 }}>
          <TouchableOpacity onPress={() => setMockupVisible(true)} style={{ backgroundColor: 'rgba(35,36,42,0.7)', borderRadius: 16, paddingVertical: 12, paddingHorizontal: 24 }}>
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Preview</Text>
          </TouchableOpacity>
          {selectedPaletteName && (
            <View style={{ marginTop: 8, backgroundColor: 'rgba(35,36,42,0.8)', borderRadius: 12, paddingVertical: 8, paddingHorizontal: 16 }}>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14, textAlign: 'center' }}>
                {selectedPaletteName}
              </Text>
            </View>
          )}
        </View>
      )}
      <Modal
        visible={mockupVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setMockupVisible(false)}
      >
        <View style={{ 
          flex: 1, 
          backgroundColor: 'rgba(0,0,0,0.8)', 
          justifyContent: 'center', 
          alignItems: 'center',
          paddingHorizontal: 20
        }}>
          <View style={{ 
            backgroundColor: '#23242a', 
            borderRadius: 28, 
            padding: 32, 
            alignItems: 'center', 
            maxWidth: 400, 
            width: '100%',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 20 },
            shadowOpacity: 0.4,
            shadowRadius: 30,
            elevation: 20
          }}>
            <Text style={{ 
              color: '#fff', 
              fontSize: 24, 
              fontWeight: '700', 
              marginBottom: 24,
              textAlign: 'center'
            }}>
              iPhone Preview
            </Text>
            <IPhoneMockup gradient={gradient} positions={positions} />
            <TouchableOpacity 
              style={{ 
                marginTop: 32, 
                paddingVertical: 12, 
                paddingHorizontal: 40, 
                backgroundColor: '#18181c', 
                borderRadius: 20,
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.1)'
              }} 
              onPress={() => setMockupVisible(false)}
              activeOpacity={0.8}
            >
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  heartContainer: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 99,
  },
  heartButton: {
    backgroundColor: 'rgba(35,36,42,0.7)',
    borderRadius: 25,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
  },
  overlayBottom: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    width: width,
    zIndex: 10,
    paddingBottom: 120,
    paddingHorizontal: 0,
    alignItems: 'center',
  },
  overlayBottomCollapsed: {
    bottom: 80, // Collapsed state - daha aşağı
  },
  colorPanelToggle: {
    position: 'absolute',
    top: -30,
    left: '50%',
    transform: [{ translateX: -20 }],
    backgroundColor: 'transparent',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  colorSlidersRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    flexWrap: 'nowrap',
    gap: 8,
    maxWidth: '88%',
    alignSelf: 'center',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  colorSlidersRowCollapsed: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '90%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  fabContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 120,
    alignItems: 'center',
    zIndex: 20,
    pointerEvents: 'box-none',
  },
  fabWrapper: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 8,
  },
  downloadContainer: {
    position: 'absolute',
    top: 60,
    left: 24,
    zIndex: 99,
  },
  downloadButton: {
    backgroundColor: 'rgba(35,36,42,0.7)',
    borderRadius: 25,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
    position: 'relative',
  },
  downloadBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ff4757',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    minWidth: 20,
    minHeight: 20,
  },
  downloadBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  positionToggleButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 8,
  },
  positionToggleGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  positionToggleInactive: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#23242a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  colorToggleButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 8,
  },
  colorToggleGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  colorToggleInactive: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#23242a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  opacityToggleButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 8,
  },
  opacityToggleGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  opacityToggleInactive: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#23242a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },

  addToPalettesButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  addToPalettesGradient: {
    flex: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  addToPalettesText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 2,
  },
}); 