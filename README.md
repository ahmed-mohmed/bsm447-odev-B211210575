# BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

## Öğrenci ve Ödev Bilgileri
- **Öğrenci No:** `B211210575`
- **Konu:** `K02 · Menü Planlayıcı` (DummyJSON Recipes)
- **Varyant:** `d · Tüm tarifler 26–50` (`https://dummyjson.com/recipes?limit=25&skip=25`)
- **Ek Kural:** `6 · 10'ar 10'ar gösterme` (İlk 10 kayıt görünür; listenin sonunda `"Daha fazla"` düğmesi ile 10 kayıt daha eklenir)
- **Kalıcı Veri Yöntemi:** `@react-native-async-storage/async-storage` (`AsyncStorage`)

## Uygulama Özellikleri
- **Liste Ekranı:** DummyJSON Recipes API'sinden tarifleri (`skip=25&limit=25`) çalışma zamanında çeker, `FlatList` ile listeler. Büyük/küçük harfe duyarsız arama kutusu bulunur. Her kartta tarif adı, görseli, zorluk derecesi ve toplam süre (`⏱ X dk`) gösterilir. Ek kural gereği ilk 10 kayıt listelenir ve `"Daha fazla"` düğmesi ile 10'arlı artış yapılır.
- **Detay Ekranı:** Stack Navigator üzerinden `route.params` ile açılır. Tarifin mutfağı, zorluğu, porsiyon sayısı, hazırlık/pişirme süreleri, malzemeleri ve hazırlanış adımları gösterilir. Kullanıcı tarifi haftanın bir gününe (`Pzt`–`Paz`) atayarak kaydedebilir, gününü güncelleyebilir veya kaydedilenlerden çıkarabilir.
- **Kaydedilenler Ekranı:** `AsyncStorage` ile kalıcı olarak saklanan tarifleri haftanın günlerine göre gruplayarak (`SectionList`) gösterir. Uygulama kapatılıp açıldığında kayıtlar korunur.

## Kurulum ve Çalıştırma
```bash
npm install
npx expo start
```

## APK Oluşturma
```bash
npx eas build -p android --profile preview
```

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler |
| :---: | :---: | :---: |
| ![Liste](./screenshots/liste.jpg) | ![Detay](./screenshots/detay.jpg) | ![Kaydedilenler](./screenshots/kaydedilenler.jpg) |

## APK ve Ekran Kaydı Bağlantıları
- **APK Bağlantısı (EAS Build):** https://expo.dev/accounts/tyner12/projects/bsm447-odev-b211210575/builds/17db2af8-ef4e-4b79-bdac-27b7a3e060cf
- **Ekran Kaydı (Üç Ekran Demoları):** [Ekran Kaydını İzle / İndir (demo.mp4)](./screenshots/demo.mp4)
