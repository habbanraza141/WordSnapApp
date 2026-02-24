# WordSnap - Word of the Day Vocabulary App

A production-ready React Native vocabulary app with swipeable word cards, authentication, and favorites.

## Tech Stack

- React Native CLI (not Expo)
- TypeScript
- Redux Toolkit
- React Navigation v6
- React Native Gesture Handler + Reanimated
- AsyncStorage
- React Native Vector Icons (MaterialIcons)

## Folder Structure

```
src/
├── assets/
│   └── data/
│       └── words.json          # 15 vocabulary words
├── components/
│   ├── PrimaryButton/
│   ├── TextInputField/
│   ├── WordCard/
│   ├── ScreenWrapper/
│   ├── EmptyState/
│   └── index.ts
├── navigation/
│   ├── AuthStack.tsx           # Login, Signup
│   ├── MainTabs.tsx            # Home, Favorites, Profile
│   └── RootNavigator.tsx
├── screens/
│   ├── LoginScreen.tsx
│   ├── SignupScreen.tsx
│   ├── HomeScreen.tsx
│   ├── FavoritesScreen.tsx
│   ├── ProfileScreen.tsx
│   └── index.ts
├── store/
│   ├── authSlice.ts
│   ├── wordsSlice.ts
│   ├── favoritesSlice.ts
│   ├── persistConfig.ts
│   └── index.ts
├── hooks/
│   ├── useAppDispatch.ts
│   ├── useAppSelector.ts
│   ├── useAuth.ts
│   ├── useWords.ts
│   ├── useFavorites.ts
│   └── index.ts
├── theme/
│   ├── colors.ts
│   ├── spacing.ts
│   └── index.ts
├── types/
│   └── index.ts
└── utils/
    ├── validation.ts
    └── index.ts
```

## Installation

```bash
npm install
```

## Debug Run Commands

### Android
```bash
npm run android
```

### iOS
```bash
cd ios && npx pod-install && cd ..
npm run ios
```

## Android Release Configuration

### 1. Generate Keystore

```bash
cd android
keytool -genkeypair -v -storetype PKCS12 -keystore wordsnap-release.keystore -alias wordsnap -keyalg RSA -keysize 2048 -validity 10000
```

You will be prompted for:
- Keystore password
- Key password
- Name, organization, etc.

### 2. Configure keystore.properties

```bash
cd android
cp keystore.properties.example keystore.properties
```

Edit `keystore.properties` with your values:

```
storePassword=YOUR_KEYSTORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=wordsnap
storeFile=wordsnap-release.keystore
```

Ensure `wordsnap-release.keystore` is placed in the `android/` folder.

### 3. Bundle Build Command

```bash
cd android
./gradlew bundleRelease
```

The AAB file will be at:
`android/app/build/outputs/bundle/release/app-release.aab`

## Testing Flow

1. **Signup** - Create account with name, email (valid format), password (min 6 chars)
2. **Login** - Sign in with same credentials (must sign up first for mock auth)
3. **Persist Login** - Close and reopen app; should stay logged in
4. **Swipe Cards** - Swipe left/right on Home to navigate words
5. **Favorite Toggle** - Tap star on word cards to add/remove favorites
6. **Favorites Screen** - View saved words; tap star to remove
7. **Profile** - View name/email; Reset Favorites; Logout

## Scalability

The codebase is structured for future:
- Replacing JSON with API (use `useWords` hook)
- Firebase authentication (swap auth slice logic)
- Push notifications (add service layer)
