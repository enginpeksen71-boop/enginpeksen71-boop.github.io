# Mera Defteri Ankara: kurulum ve Play Store

Bu klasör eksiksiz bir web uygulamasıdır (PWA). Önce internete koyuyorsun, telefonda hemen uygulama gibi kullanıyorsun, istersen sonra Play Store paketi çıkarıyorsun.

> Önemli: `index.html` dosyasını telefonda doğrudan dosya olarak açarsan konum ve hava verisi çalışmayabilir. Uygulamanın bir `https://` adresinden açılması gerekiyor.

---

## 1. İnternete koy (ücretsiz, yaklaşık 10 dakika)

1. github.com'da hesap aç.
2. **New repository** ile yeni bir depo oluştur. Depo adı tam olarak `KULLANICIADIN.github.io` olsun (örneğin `enginpeksen.github.io`). Görünürlük: **Public**.
3. **Add file → Upload files** ile bu klasördeki **her şeyi** klasör yapısını bozmadan yükle: `index.html`, `gizlilik.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `icons/`, `lib/`.
   - `.nojekyll` dosyası görünmeyebilir. Bilgisayarında gizli dosyaları göster ya da GitHub'da **Add file → Create new file** ile `.nojekyll` adında boş bir dosya oluştur. Bu dosya, Play Store için gereken `.well-known` klasörünün yayınlanmasını sağlıyor.
4. **Settings → Pages → Branch: main / (root) → Save**.
5. Birkaç dakika sonra `https://KULLANICIADIN.github.io/` adresi açılır.
6. Telefonda bu adresi **Chrome** ile aç → sağ üst menü → **Uygulamayı yükle / Ana ekrana ekle**.
   Bundan sonra ana ekranda kendi ikonuyla, tam ekran açılır ve çevrimdışı da çalışır. Play Store olmadan da bu yeterli.

`gizlilik.html` içindeki "e-posta adresini buraya yaz" kısmına kendi e-postanı yaz. Play Store bunu istiyor.

---

## 2. Play Store paketi çıkar (PWABuilder, ücretsiz)

1. **pwabuilder.com** sitesine adresini gir (`https://KULLANICIADIN.github.io/`) → **Start**.
2. **Package for stores → Android → Generate Package**.
   - **Package ID** örneğin `io.github.KULLANICIADIN.meradefteri`. Bu kimlik sonradan değiştirilemez.
   - App name: `Mera Defteri Ankara`, Short name: `Mera Defteri`.
3. İnen zip içinde şunlar var:
   - `.aab` dosyası: Play Console'a yükleyeceğin dosya.
   - `.apk` dosyası: kendi telefonuna kurup denemek için.
   - `assetlinks.json`
   - **İmza anahtarı (`signing.keystore`) ve şifre bilgileri.** Bunları mutlaka güvenli bir yere yedekle. Kaybedersen uygulamayı güncelleyemezsin.
4. GitHub deponda `.well-known` adında bir klasör aç ve `assetlinks.json` dosyasını içine yükle. Adres şu olmalı:
   `https://KULLANICIADIN.github.io/.well-known/assetlinks.json`
   Bu dosya olmazsa uygulama yine çalışır, ama üstte tarayıcı adres çubuğu görünür.
   (Play App Signing açıksa Play Console → Uygulama bütünlüğü sayfasında Google'ın SHA-256 parmak izi de yazar. Onu da `assetlinks.json` dosyasındaki listeye eklemen gerekir.)

---

## 3. Google Play Console

1. **play.google.com/console** → geliştirici hesabı aç (tek seferlik 25 $, kimlik doğrulaması istenir).
2. **Uygulama oluştur**: ad "Mera Defteri Ankara", varsayılan dil Türkçe, Uygulama, Ücretsiz.
3. Doldurulması gerekenler:
   - **Gizlilik politikası URL'si:** `https://KULLANICIADIN.github.io/gizlilik.html`
   - **Veri güvenliği:** Uygulama, mera koordinatlarını ve "Bulunduğum yer" seçiliyse yaklaşık konumu hava tahmini için Open-Meteo'ya gönderiyor. Formda **Konum** kategorisini işaretle: toplanıyor, geçici olarak işleniyor, amaç uygulama işlevi, üçüncü tarafla paylaşılmıyor, kullanıcı silebilir. Reklam ve hesap yok. (Formdaki tanımları kendin de oku; ben hukukçu değilim.)
   - **İçerik derecelendirmesi** anketi, **hedef kitle** (13 yaş ve üstü uygun), **reklam yok** beyanı.
   - **Mağaza girişi:** kısa açıklama, uzun açıklama, ikon (`icons/icon-512.png`), öne çıkan görsel (`magaza/one-cikan-1024x500.png`), en az 2 telefon ekran görüntüsü (kendi telefonundan al).
4. **Kapalı test:** Yeni kişisel geliştirici hesaplarında üretime çıkmadan önce **en az 12 test kullanıcısı 14 gün boyunca kesintisiz** kapalı teste katılmış olmalı. Balıkçı arkadaşlarından 12 Gmail adresi topla, kapalı test listesine ekle, hepsi bağlantıdan katılıp Play'den kursun. 14 gün sonra **Üretime erişim başvurusu** yap.

---

## 4. Lisans ve kullanım notları

- **Open-Meteo** ücretsiz API'si ticari olmayan kullanım içindir. Uygulama ücretsiz ve reklamsız kaldığı sürece sorun yok. Ücretli ya da reklamlı yaparsan Open-Meteo'nun ücretli aboneliği gerekir. Kaynak gösterme (CC BY 4.0) uygulamanın alt kısmında var.
- **Harita karoları** OpenStreetMap'in adil kullanım kuralına tabi. Kullanıcı sayısı binlere çıkarsa ücretli bir harita sağlayıcısına (MapTiler, Stadia gibi) geçmek gerekir. Esri uydu katmanı da benzer koşullara bağlı.
- **Windy:** Windy uygulaması aboneliği API erişimi içermiyor. Uygulamadaki "Windy" düğmeleri o koordinatı Windy'de açar. Telefonda Windy kuruluysa çoğu zaman doğrudan uygulamada açılır.

---

## 5. Merayı değiştirmek

- Uygulama içinden: **Yeni mera ekle**, **Haritada işaretle**, **Buradan mera kaydet**. Haritada işaretçiyi sürükleyerek konumu düzeltebilirsin.
- Herkese gelen hazır mera listesini değiştirmek için `index.html` içinde `const DEF=` satırından sonraki listeyi düzenle.
- "Konum yaklaşık" uyarısı olanlar: Eğrekkaya, Çanıllı Göleti, Köprüköy. Bunları sahada bir kez düzeltmek iyi olur.
