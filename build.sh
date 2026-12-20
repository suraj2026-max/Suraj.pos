#!/bin/bash
# Local build (needs Node 18+, Java 17, Android SDK). Or just use GitHub Actions instead.
set -e
npm install
node prep.js
[ -d android ] || npx cap add android
node patch-android.js
npx capacitor-assets generate --android
npx cap sync android
cd android && chmod +x gradlew && ./gradlew assembleDebug
echo "APK: android/app/build/outputs/apk/debug/app-debug.apk"
