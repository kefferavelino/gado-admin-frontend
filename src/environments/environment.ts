// This file can be replaced during build by using the `fileReplacements` array.
// `ng build ---prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,

  firebase: {
    apiKey: "AIzaSyCbELF1s0Y_QyAltlqOmwfxf0qlHRX3de0",
    authDomain: "gado-admin.firebaseapp.com",
    databaseURL: "https://gado-admin.firebaseio.com",
    projectId: "gado-admin",
    storageBucket: "gado-admin.appspot.com",
    messagingSenderId: "933087507244"
  },
}

export const API_URI = 'http://localhost:3003/api/'



 export const VAPID_PUBLIC_KEY = "BPisaQOQBo1mu8AdCYhJLrtsh6qG7_kXiS37KCMrce8zMxirRIcNfcbNAnVS-RtkwZMhtafdGxFWCgGOgfosdcw"
 export const VAPID_PRIVATE_KEY = "rbF-GqbP3rhpfUf6iqtkFXfku0YZbtUUCHkpHs_cPrM" 


/*
 * In development mode, to ignore zone related error stack frames such as
 * `zone.run`, `zoneDelegate.invokeTask` for easier debugging, you can
 * import the following file, but please comment it out in production mode
 * because it will have performance impact when throw error
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
