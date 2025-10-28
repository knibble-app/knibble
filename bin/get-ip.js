#!/usr/bin/env node

const os = require('os');

function getLocalIpAddress() {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return '127.0.0.1';
}

const ip = getLocalIpAddress();
console.log('\n🌐 Your local IP address is:', ip);
console.log('\n📱 To test on a physical device:');
console.log('   1. Make sure your phone and computer are on the same network');
console.log('   2. Set the API URL in one of these ways:');
console.log(`      a) Run: EXPO_PUBLIC_API_URL="${ip}" pnpm start`);
console.log(`      b) Update apps/mobile/services/api.ts line 24 with: '${ip}'`);
console.log('   3. Start the server: cd apps/server && pnpm dev');
console.log('   4. Start the mobile app: cd apps/mobile && pnpm start');
console.log('   5. Scan the QR code with Expo Go app on your phone\n');