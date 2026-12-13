# mobile-taste-of-aloha

Expo + React Native MVP for a DoorDash-style home screen using Tailwind (NativeWind) and Appwrite SDK setup.

## Run locally

```bash
npm install
npm run start
```

## Tailwind (NativeWind)

Tailwind utility classes are enabled via NativeWind. The project includes:
- `tailwind.config.js`
- `metro.config.js`
- `babel.config.js`
- `global.css`

## Appwrite setup

Set these environment variables before using Appwrite features:

- `EXPO_PUBLIC_APPWRITE_ENDPOINT`
- `EXPO_PUBLIC_APPWRITE_PROJECT_ID`
- `EXPO_PUBLIC_APPWRITE_DATABASE_ID`
- `EXPO_PUBLIC_APPWRITE_MENU_COLLECTION_ID`

Appwrite client/config lives in:

- `/home/runner/work/mobile-taste-of-aloha/mobile-taste-of-aloha/src/lib/appwrite.ts`
