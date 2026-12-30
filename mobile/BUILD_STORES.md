# របៀប Build សំឡេង AI ចូល Google Play Store & Apple App Store

## 1. ដំឡើងភ្លាមៗជា PWA (ឥតគិតថ្លៃ 100%)
- **Android (Chrome)**: បើក Link Render របស់អ្នក → ចុចប៊ូតុង **📲 ដំឡើង App** (ឬ Menu ⋮ → Install App)។
- **iPhone (Safari)**: បើក Link Render របស់អ្នក → ចុចប៊ូតុង **Share** (ប្រអប់មានព្រួញឡើងលើ) → **Add to Home Screen**។

---

## 2. Build ជា App Android (.aab / .apk) សម្រាប់ Google Play Store
**ត្រូវការ**: [Android Studio](https://developer.android.com/studio) លើ Windows និងគណនី Google Play Developer ($25 បង់ម្តងគត់)។

> ចំណាំ៖ សូមពិនិត្យ `server.url` ក្នុង `mobile/capacitor.config.json` ឱ្យត្រូវនឹង Link Render ពិតប្រាកដរបស់អ្នក (ឧ. `https://samleng-ai-tts.onrender.com`)។

```bash
cd mobile
npm install
npx cap add android
npx cap sync android
npx cap open android
```
ក្នុង Android Studio៖
1. ចុច **Build → Generate Signed Bundle / APK** → រើស **Android App Bundle (.aab)** សម្រាប់ Play Store (ឬ **APK** សម្រាប់ដំឡើងផ្ទាល់លើទូរសព្ទ)។
2. Upload ឯកសារ `.aab` ចូល [Google Play Console](https://play.google.com/console)។

---

## 3. Build ជា App iOS (.ipa) សម្រាប់ Apple App Store
**ត្រូវការ**: ម៉ាស៊ីន Mac + Xcode (ឬ Cloud Mac ដូចជា Codemagic) និងគណនី Apple Developer ($99/ឆ្នាំ)។

```bash
cd mobile
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```
ក្នុង Xcode៖
1. ជ្រើស Signing Team (Apple Developer Account របស់អ្នក)។
2. ចុច **Product → Archive → Distribute App → App Store Connect**។
