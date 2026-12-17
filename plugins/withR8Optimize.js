// Google Play ürün şartı (son tarih 15.02.2027): DEX kodu 10 MB'ı aşan uygulamalarda R8 küçültme, optimizasyon ve
// ad gizleme oranlarının her biri en az %25 olmalı (Android vitals > "R8 optimizasyonu"; r8.json'dan okunur).
// React Native şablonu varsayılan olarak "proguard-android.txt" kullanır; bu dosya -dontoptimize içerir ve Play
// "Optimizasyon etkin değil" der. Bu eklenti varsayılan dosyayı "proguard-android-optimize.txt" yapar.
const { withAppBuildGradle } = require('expo/config-plugins');

module.exports = (config) => withAppBuildGradle(config, (c) => {
  c.modResults.contents = c.modResults.contents.replace(
    /getDefaultProguardFile\((["'])proguard-android\.txt\1\)/g,
    'getDefaultProguardFile("proguard-android-optimize.txt")'
  );
  return c;
});
