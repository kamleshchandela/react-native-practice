# Expo Router Authentication & Biometric Lock (Practice Project)

A React Native & Expo practice project demonstrating file-based routing with **Expo Router**, local session management using **AsyncStorage**, and native device fingerprint authentication using **Expo Local Authentication**.

---

## Features Implemented

- **Route Groups & Navigation (`src/app/`):**
  - Separated public/auth screens (`(auth)`) and main app screens (`(tabs)`).
  - Configured root and group `_layout.tsx` files to handle initial route resolution cleanly.
- **Local Session Persistence (`AsyncStorage`):**
  - **Login & Signup (`login.jsx`, `signup.jsx`):** Saves user `name` and `email` locally.
  - **Protected Home Screen (`(tabs)/index.jsx`):** Checks `AsyncStorage` on mount via `useEffect` and redirects unauthenticated users to `/(auth)/login` using `router.replace`.
- **Fingerprint / Biometric Lock (`(auth)/data.jsx`):**
  - Verifies biometric hardware (`hasHardwareAsync`) and enrolled fingerprints (`isEnrolledAsync`).
  - Prompts native OS fingerprint authentication (`authenticateAsync`) before unlocking sensitive data.

---

## Project Structure

```text
src/
└── app/
    ├── _layout.tsx            # Root stack navigator
    ├── (auth)/
    │   ├── _layout.tsx        # Auth stack layout
    │   ├── login.jsx          # User login screen
    │   ├── signup.jsx         # User registration screen
    │   └── data.jsx           # Fingerprint-protected data screen
    └── (tabs)/
        ├── _layout.tsx        # Bottom tab navigator
        ├── index.jsx          # Protected HomeScreen (auth check)
        └── explore.tsx        # Explore tab