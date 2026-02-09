import AsyncStorage from '@react-native-async-storage/async-storage';

class AdService {
  constructor() {
    this.isInitialized = false;
    this.adMobInitialized = false;
    this.rewardedAd = null;
    this.interstitialAd = null;
  }

  async initialize() {
    try {
      // AdMob'u initialize et
      // await AdMob.initialize({
      //   requestAgent: 'GradientWallpaperApp',
      // });
      
      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize AdService:', error);
    }
  }

  async showRewardedAd() {
    try {
      // Test modunda reklam simülasyonu
      
      // Simulate ad loading delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate ad completion
      await this.giveReward();
      
      return true;
    } catch (error) {
      console.error('Failed to show rewarded ad:', error);
      return false;
    }
  }

  async showInterstitialAd() {
    try {
      // Interstitial reklam göster
      
      // Simulate ad completion
      return true;
    } catch (error) {
      console.error('Failed to show interstitial ad:', error);
      return false;
    }
  }

  async giveReward() {
    try {
      // Kullanıcıya ödül ver (örn: 1 wallpaper download)
      const currentDownloads = await this.getDownloadCount();
      await AsyncStorage.setItem('downloadCount', (currentDownloads + 1).toString());
      
      return true;
    } catch (error) {
      console.error('Failed to give reward:', error);
      return false;
    }
  }

  async getDownloadCount() {
    try {
      const count = await AsyncStorage.getItem('downloadCount');
      const lastResetDate = await AsyncStorage.getItem('lastResetDate');
      
      // Günlük reset kontrolü
      const today = new Date().toDateString();
      if (lastResetDate !== today) {
        // Yeni gün, sayıyı sıfırla
        await AsyncStorage.setItem('downloadCount', '0');
        await AsyncStorage.setItem('lastResetDate', today);
        return 0;
      }
      
      return count ? parseInt(count) : 0;
    } catch (error) {
      console.error('Failed to get download count:', error);
      return 0;
    }
  }

  async canDownload() {
    try {
      const downloadCount = await this.getDownloadCount();
      const maxFreeDownloads = 5; // Günlük ücretsiz indirme limiti
      
      return downloadCount < maxFreeDownloads;
    } catch (error) {
      console.error('Failed to check download availability:', error);
      return false;
    }
  }

  async resetDailyDownloads() {
    try {
      await AsyncStorage.removeItem('downloadCount');
      await AsyncStorage.removeItem('lastResetDate');
    } catch (error) {
      console.error('Failed to reset daily downloads:', error);
    }
  }

  async getAdStatus() {
    try {
      const downloadCount = await this.getDownloadCount();
      const maxFreeDownloads = 5;
      const remainingDownloads = Math.max(0, maxFreeDownloads - downloadCount);
      const lastResetDate = await AsyncStorage.getItem('lastResetDate');
      const today = new Date().toDateString();
      
      return {
        downloadCount,
        maxFreeDownloads,
        remainingDownloads,
        needsAd: downloadCount >= maxFreeDownloads,
        lastResetDate,
        isNewDay: lastResetDate !== today
      };
    } catch (error) {
      console.error('Failed to get ad status:', error);
      return {
        downloadCount: 0,
        maxFreeDownloads: 5,
        remainingDownloads: 5,
        needsAd: false,
        lastResetDate: null,
        isNewDay: true
      };
    }
  }
}

export default new AdService(); 