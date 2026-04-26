# Firebase Phone OTP (Vite + React)

## Setup

1. Create a Firebase project and enable **Authentication → Sign-in method → Phone**.
2. Add a **Web App** in Firebase and copy its config values into a new file named `.env` (see `.env.example`).
3. In Firebase Authentication, add your domain to **Authorized domains** (for local dev, `localhost` is usually already present).

## Run

```bash
npm install
npm run dev
```

## What this app does

- Sends OTP using Firebase Phone Auth + reCAPTCHA.
- Verifies OTP and signs the user in.
- Stores the user **Firebase ID token** in `localStorage` under the key `firebaseIdToken`.

