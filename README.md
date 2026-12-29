# Bir varmış, bir yokmuş
Elif Ün · Türk masalları final projesi

Klasörün içindeki index.html dosyasını tarayıcıda açın. Kurulum gerekmez. Masal metinleri ve grafikler çevrimdışı çalışır. Sözlük ve dış kaynaklar için internet gerekir.

## Vizeden finale
Sekiz kısaltılmış anlatım, kaynakları, arama ve gece modu korundu. Yeni kartların her biri masaldaki bir nesneyi veya karakteri simgeliyor. Rastgele seçim, okumaya nereden başlayacağını bilmeyen okurlar için eklendi. Okuma penceresinde metin uzunluğu, farklı sözcük biçimleri ve beş anahtar sözcük görülüyor. Sıradaki masal önerisi, seçili masala sözcük ağırlıkları bakımından en yakın metni açıyor.

## Colab
[Çalıştırılmış defter](Final.ipynb) Google Colab'a yüklenip sırayla çalıştırılabilir. Python kodu GitHub'daki index.html dosyasından article.kart içindeki .hikaye paragraflarını alır ve .kaynak satırlarını dışarıda bırakır. Analiz ve dört grafik Colab'da üretildi. Arayüzde grafiklere tıklayınca büyük sürümleri açılır.

Sekiz masalda 890 sözcük ve 562 farklı yazım var. Eleme sonrası en sık geçen “genç” sözcüğünün 12 kullanımından 6'sı Ali Cengiz Oyunu'na ait. Kök bulma yapılmadığı için ekli biçimler ayrı sayıldı. TF-IDF ağırlıklarından hesaplanan en yüksek kosinüs benzerliği 0,147. Bu düşük değer ortak sözcükleri gösterir ve olay örgülerinin benzerliğini ölçmez.

Metinler değişirse defteri tekrar çalıştırın. ZIP içindeki JSON ve PNG dosyalarını deponun ana dizinine koyun. veri.js içindeki analiz sabitini yeni JSON ile güncelleyin. Bu kopya, site yerel dosya olarak açıldığında da verileri yükler. Kart sırasını, sözlük seçimlerini ve grafik yorumlarını yeni sonuçlara göre kontrol edin.

## Masal sözlüğü
TDK Güncel Türkçe Sözlük, geleneksel anlatımlarda geçen sözcükleri aynı sayfada açıklamak için seçildi. Keloğlan ve Altın Bülbül'ü açıp Masal sözlüğü bölümünde “padişah” düğmesine basın. script.js içindeki anlamBul işlevi seçilen sözcüğü encodeURIComponent ile kodlar. fetch ile https://sozluk.gov.tr/gts?ara=padi%C5%9Fah adresine GET isteği gönderir. JSON yanıtındaki ilk maddenin ilk anlamını anlamlarListe[0].anlam alanından alır ve textContent ile gösterir. İlk anlam her bağlama uymayabilir. İstek 8 saniyeyi geçerse ya da hizmet çalışmazsa okur yeniden deneyebilir veya TDK bağlantısını açabilir.

---

<details>
<summary>Vize ve harici dosyalara geçiş aşamasının arşiv notları</summary>

# Bir Varmış Bir Yokmuş — Türk Masalları Derlemesi

## Öğrenci ve ders bilgileri

- **Hazırlayan:** Elif Ün
- **Öğrenci numarası:** 86230054
- **Ders:** Programlamaya Giriş
- **Öğretim üyesi:** Meral Şentürk
- **Çalışma:** External CSS ve JS ile Projenizi Yapılandırma

## Proje hakkında

Bu çalışma, vize için hazırlanan sekiz masallık web sayfasının harici CSS ve JavaScript dosyalarıyla yapılandırılmış sürümüdür. Lacivert ve altın renklerle gece ve masal atmosferi oluşturulmuştur. Masallar; değer, iyilik, sorumluluk, kıskançlık ve zekâ gibi farklı temaları bir araya getirir. Sayfada kaynaklara dayalı kısaltılmış anlatımlar yer alır; kaynak bağlantıları her masalın altında bulunur.

## Dosya yapısı

| Dosya | Görevi |
| --- | --- |
| `index.html` | Başlıkları, masal kartlarını, masal metinlerini, arama ve okuma alanlarını içerir. |
| `style.css` | Renkleri, yazı tiplerini, kart düzenini ve ekran boyutuna göre değişen görünümü belirler. |
| `script.js` | Masal açma, listeye dönme, arama ve okuma rengini değiştirme işlemlerini yönetir. |
| `README.md` | Projeyi, dosyaların görevlerini ve çalıştırma adımlarını açıklar. |

Projenin kodu üç dosyadan oluşur. README bu üç dosyaya ek açıklama belgesidir.

## Harici dosyalara geçiş

Vize sürümündeki `<style>` etiketinin içeriği `style.css` dosyasına, `<script>` etiketinin içeriği `script.js` dosyasına taşınmıştır. Masal içerikleri ve etkileşimlerin mantığı korunmuştur.

CSS, HTML dosyasının `<head>` bölümünde bağlanır:

```html
<link rel="stylesheet" href="style.css">
```

JavaScript, HTML öğeleri oluşturulduktan sonra çalışması için `</body>` etiketinden hemen önce bağlanır:

```html
<script src="script.js"></script>
```

## Çalıştırma

1. Bu klasörü bütün dosyalarıyla bilgisayarınıza indirin. ZIP olarak indirildiyse önce çıkarın.
2. `index.html`, `style.css` ve `script.js` dosyalarını aynı klasörde tutun.
3. `index.html` dosyasını bir web tarayıcısında açın.

Kurulum, paket yöneticisi veya sunucu gerekmez. Sayfanın görünümü ve etkileşimleri yerel dosyalarla çalışır; internet bağlantısı gerektirmez. Masalların dış kaynak bağlantılarına gitmek için internet gerekir. Yalnızca HTML dosyasını taşımak yeterli değildir; CSS ve JS dosyaları da yanında bulunmalıdır.

## Özellikler

- Sekiz Türk masalının kartlar hâlinde listelenmesi.
- Masal başlığına göre arama ve sonuç sayısının gösterilmesi.
- Seçilen masalın okuma alanında açılması.
- Okuma alanının renklerinin düğmeyle değiştirilmesi.
- Listeye dönüş ve seçilen düğmeye yeniden odaklanma.
- Geniş ekranda üç, daha dar ekranlarda iki veya tek sütunlu kart düzeni.

## Masallar

1. Keloğlan ve Altın Bülbül
2. Ali Cengiz Oyunu
3. Nardaniye Hanım
4. Tuz Kadar Sevgi
5. Üç Turunçlar
6. Kırkıncı Oda
7. Korkak Adam ve Devler
8. Değirmenci ile Tilki

## Kaynaklar ve yapay zekâ kullanımı

Masal kaynaklarının adları ve bağlantıları `index.html` içindeki ilgili masal metinlerinin sonunda yer alır. Kodun hazırlanması, açıklanması ve harici dosyalara ayrılması aşamalarında ChatGPT/Codex desteği kullanılmıştır. Renk paleti, masal atmosferi ve özellik seçimleri proje tercihleri doğrultusunda belirlenmiştir.

## Bağlantılar

- [GitHub deposu](https://github.com/Elifunn/elifunprogramlamayagairis)
- [Vize sunum videosu](https://www.youtube.com/watch?v=Vbze7OP_Z9A)

Video, vize aşamasındaki tek HTML dosyalı sürümün sunumudur. Bu çalışmada aynı proje harici CSS ve JS yapısına ayrılmıştır.

</details>
