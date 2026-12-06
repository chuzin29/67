# App Android de Precálculo 67

La app es la misma página dentro de un envoltorio Capacitor, así que funciona sin internet.

## Obtener el APK (sin instalar nada)
1. En GitHub: pestaña **Actions → Compilar APK (Android) → Run workflow**.
2. Cuando termine (~5 min), abre la ejecución y descarga **precalculo67-apk** (contiene `app-debug.apk`).
3. Pasa el APK al celular y ábrelo (permite «instalar apps de origen desconocido»).
Si creas una etiqueta `vX.Y.Z`, el APK se adjunta solo al release.

## Compilar en tu computadora
Requiere Node 20, Java 17 y Android Studio/SDK:
```
cd app && ./build-www.sh && npm install && npx cap add android && npx cap sync android
npx cap open android      # compila y firma desde Android Studio
```
## iPhone
Se instala desde Safari (Compartir → «Añadir a pantalla de inicio»). Un .ipa requiere Mac con Xcode y cuenta Apple Developer: `npm i @capacitor/ios && npx cap add ios && npx cap open ios`.

El APK de depuración sirve para uso propio. Para Google Play hay que firmar un APK/AAB de lanzamiento.
