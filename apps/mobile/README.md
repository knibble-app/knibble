# Daily Dose Mobile App

## Getting Started

### Prerequisites
- Node.js and pnpm installed
- Expo Go app on your phone (for physical device testing)
- iOS Simulator (Mac only) or Android Emulator

### Installation
```bash
# From the root directory
pnpm install

# Or from this directory
cd apps/mobile
pnpm install
```

### Running the App

#### On Simulator/Emulator
```bash
# Start the development server
pnpm start

# Or directly on specific platform
pnpm ios      # iOS Simulator
pnpm android  # Android Emulator
pnpm web      # Web browser
```

#### On Physical Device

1. **Find your local IP address:**
   ```bash
   pnpm get-ip
   ```

2. **Update the API configuration:**
   - Option A: Set environment variable when starting:
     ```bash
     EXPO_PUBLIC_API_URL="192.168.1.100" pnpm start
     ```
     (Replace `192.168.1.100` with your actual IP)
   
   - Option B: Update `services/api.ts` line 24 with your IP address

3. **Ensure your phone and computer are on the same network**
   - Same WiFi network, or
   - Phone hotspotting for your computer

4. **Start the backend server** (in another terminal):
   ```bash
   cd ../server
   pnpm dev
   ```

5. **Start the mobile app:**
   ```bash
   pnpm start:device
   ```

6. **Scan the QR code** with:
   - iOS: Camera app or Expo Go
   - Android: Expo Go app

## Troubleshooting

### Connection Issues on Physical Device
- Verify both devices are on the same network
- Check firewall settings on your computer
- Ensure the server is running on port 3001
- Try using your computer's IP address instead of localhost
- Check that CORS is properly configured in the server

### API Connection Errors
- The app will log the API URL being used - check the console
- Verify the server is running: `http://[YOUR_IP]:3001/api`
- Check server logs for CORS errors

## Development

### Project Structure
```
apps/mobile/
├── app/              # Expo Router screens
├── components/       # Reusable components
├── services/         # API and external services
├── assets/          # Images, fonts, etc.
└── scripts/         # Utility scripts
```

### API Configuration
The API URL is determined automatically based on the environment:
- Web: `http://localhost:3001`
- iOS Simulator: `http://localhost:3001`
- Android Emulator: `http://10.0.2.2:3001`
- Physical Device: Uses your local IP (must be configured)

### Environment Variables
- `EXPO_PUBLIC_API_URL`: Override the default API URL for physical device testing

## Learn More

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction)
- [React Native](https://reactnative.dev/)