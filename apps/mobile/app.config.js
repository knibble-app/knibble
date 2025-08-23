export default {
  expo: {
    name: "Daily Dose of Learning",
    slug: "daily-dose-mobile",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "automatic",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      }
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    extra: {
      // Set your local machine's IP address here when testing on physical device
      // You can also set this via environment variable: EXPO_PUBLIC_API_URL
      apiUrl: process.env.EXPO_PUBLIC_API_URL || null,
      eas: {
        projectId: "your-project-id"
      }
    }
  }
};