# GradiWall - Gradient Duvar Kağıdı Uygulaması

## App Store Yayınlama Adımları

### 1. Expo Hesabı
- https://expo.dev adresinden hesap oluşturun
- Terminal'de `eas login` komutu ile giriş yapın

### 2. Apple Developer Program
- https://developer.apple.com adresinden $99/yıl ödeme ile kayıt olun
- App Store Connect'te uygulama oluşturun

### 3. App Store Connect Bilgileri
- Bundle ID: `com.anonymous.gradiwall`
- App Name: GradiWall
- Category: Utilities

### 4. Gerekli Ekran Görüntüleri
- iPhone 6.7" (1290 x 2796)
- iPhone 6.5" (1242 x 2688)
- iPhone 5.5" (1242 x 2208)
- iPad Pro 12.9" (2048 x 2732)
- iPad Pro 11" (1668 x 2388)

### 5. App Store Metadata
- App Açıklaması
- Anahtar Kelimeler
- Kategori
- Yaş Sınırı
- Fiyatlandırma

### 6. Build ve Submit
```bash
# Production build oluştur
eas build --platform ios --profile production

# App Store'a gönder
eas submit --platform ios --profile production
```

### 7. App Store Review
- Apple'ın inceleme süreci 1-7 gün sürer
- Gerekirse düzeltmeler yapıp tekrar gönderin

## Geliştirme Komutları

```bash
# Geliştirme sunucusunu başlat
npm start

# iOS simülatörde çalıştır
npm run ios

# Android emülatörde çalıştır
npm run android
``` 