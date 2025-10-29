# Gado Admin — Cattle Management Frontend

Modern Angular application for managing cattle operations: animals, events (calving, weaning, mounts, deaths), market info, transactions, and dashboards. Built with Angular 18, Angular Material, and Firebase (Auth, Firestore, Storage) via AngularFire.

> Project description from package.json: “Cattle management software”.

## Features

- Authentication and user profiles (Firebase Auth + Firestore)
- Cattle management: list/detail, sire/animal info, bulk add
- Event tracking: calving, weaning, mount, and death flows
- Transactions: buyings and sellings
- Dashboards and charts (Chart.js, ng2-charts)
- Web Push notifications (VAPID)
- PWA: Service Worker, offline caching (ngsw)

## Tech stack

- Angular 18, Angular Material, CDK
- AngularFire 18 with Firebase 10 (Auth, Firestore, Storage)
- RxJS 7, Day.js, Chart.js
- Toastr notifications, image cropper, Perfect Scrollbar

## Prerequisites

- Node.js 18 or newer
- Angular CLI 18 (`npm i -g @angular/cli`)
- Firebase CLI (for deploy) (`npm i -g firebase-tools`)

## Getting started

1) Install dependencies

```powershell
npm install
```

2) Configure environments

Edit the Firebase and API settings in:
- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

Required shape (example placeholders):

```ts
export const environment = {
	production: false,
	firebase: {
		apiKey: "<API_KEY>",
		authDomain: "<PROJECT>.firebaseapp.com",
		databaseURL: "https://<PROJECT>.firebaseio.com",
		projectId: "<PROJECT>",
		storageBucket: "<PROJECT>.appspot.com",
		messagingSenderId: "<SENDER_ID>"
	}
};

export const API_URI = 'http://localhost:3003/api/';
export const VAPID_PUBLIC_KEY = '<YOUR_WEB_PUSH_VAPID_PUBLIC_KEY>';
// Note: keep any private VAPID key out of the frontend.
```

3) Run the app

```powershell
npm start
# or
ng serve
```

Open http://localhost:4200/

## Build

```powershell
npm run build
# production
ng build --configuration production
```

Artifacts are emitted to `dist/`.

## Tests

- Unit tests: `npm test` (Karma)
- E2E: `npm run e2e` (Protractor)

Note: Protractor is deprecated upstream, but remains in this project for legacy e2e flows.

## Lint

```powershell
npm run lint
```

## Deploy (Firebase Hosting)

```powershell
firebase login
# Optional: select project/alias first time
firebase use <project_or_alias>
# Build + deploy
npm run deploy
```

`firebase.json` defines hosting configuration. The deploy script runs a production build then `firebase deploy --only hosting`.

## PWA

Service Worker is enabled in production builds (`@angular/service-worker`) via `ServiceWorkerModule.register` and `ngsw-config.json`.

## Project structure (high-level)

```
src/
	app/
		cattle/           # cattle features and details
		events/           # event flows (calving, mount, etc.)
		dashboard/        # charts and metrics
		transactions/     # buyings & sellings
		core/             # auth, guards, interceptors, models, services
		shared/           # shared components, pipes, directives
	assets/             # icons, images, svg
	environments/       # environment.ts / environment.prod.ts
```

## AngularFire setup (important)

This app uses AngularFire v18 modular providers in `AppModule`:

- `provideFirebaseApp(() => initializeApp(environment.firebase))`
- `provideAuth(() => getAuth())`
- `provideFirestore(() => getFirestore())`
- `provideStorage(() => getStorage())`

When injecting Firestore/Auth/Storage in services, import from the matching packages:

```ts
import { Firestore } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Storage } from '@angular/fire/storage';
```

## Troubleshooting

- Error: `NullInjectorError: No provider for Firestore!`
	- Ensure `provideFirebaseApp` and `provideFirestore` are registered in `AppModule`.
	- Make sure services import from `@angular/fire/firestore` (not `.../firestore/lite`). Mixing providers and lite imports can cause DI failures.
- Push notifications
	- Set a valid `VAPID_PUBLIC_KEY` in environments. Keep any private key on the server only.

## Version stamping

`postinstall` runs `node version.js` which updates `src/environments/version.ts` used by the app UI.

## License

ISC — see `package.json`.

## Author

Roberto Keffer Avelino Neto
