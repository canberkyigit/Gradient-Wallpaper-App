# Gradient-Wallpaper-App

A gradient wallpaper app creator for mobile environments. Build and customize gradient wallpapers, save to your device, and (optional) in-app purchases via Adapty.

## Features

- Create and customize gradient wallpapers
- Save wallpapers to device (media library)
- Optional in-app purchases (Adapty)
- iOS and Android support

## Tech Stack

- **React Native** with **Expo**
- **expo-linear-gradient**, **react-native-svg**
- **expo-media-library** for saving
- **react-native-adapty** for subscriptions (see `ADAPTY_SETUP.md`)
- **EAS Build** for iOS/Android

## Setup

```bash
git clone https://github.com/canberkyigit/Gradient-Wallpaper-App.git
cd Gradient-Wallpaper-App
npm install
npm start
```

- **iOS:** `npm run ios` or use Expo Go
- **Android:** `npm run android` or use Expo Go

For App Store / Play Store builds, see `ADAPTY_SETUP.md` and `APP_STORE_SCREENSHOTS.md`. Use EAS:

```bash
eas build --platform ios --profile production
eas build --platform android --profile production
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm start`       | Start Expo dev server    |
| `npm run ios`     | Run on iOS              |
| `npm run android` | Run on Android          |
| `npm run web`     | Run in web browser      |

## License

Private project.
