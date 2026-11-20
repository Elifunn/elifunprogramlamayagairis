// HTML içindeki alanları seçiyoruz.
const kartlar = document.querySelectorAll(".kart");
const arama = document.getElementById("arama");
const sonuc = document.getElementById("sonuc");
const okuma = document.getElementById("okuma");
const baslik = document.getElementById("masal-baslik");
const metin = document.getElementById("masal-metin");
const kapat = document.getElementById("kapat");
let sonDugme;

// Her kartın düğmesine aynı tıklama işlemini bağlıyoruz.
kartlar.forEach(function (kart) {
  const dugme = kart.querySelector(".oku");
  dugme.addEventListener("click", function () {
    sonDugme = dugme;
    baslik.textContent = kart.querySelector("h3").textContent;
    // Yalnızca bu dosyada bulunan hazır masal içeriğini kopyalıyoruz.
    metin.innerHTML = kart.querySelector(".hikaye").innerHTML;
    okuma.hidden = false;
    baslik.focus({ preventScroll: true });
    okuma.scrollIntoView({ block: "start" });
  });
});

// Yazılan kelimeyi masal başlıklarında arıyoruz.
arama.addEventListener("input", function () {
  const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");
  let adet = 0;
  kartlar.forEach(function (kart) {
    const ad = kart.querySelector("h3").textContent.toLocaleLowerCase("tr-TR");
    if (ad.includes(kelime)) {
      kart.hidden = false;
      adet = adet + 1;
    } else {
      kart.hidden = true;
    }
  });
  sonuc.textContent = adet === 0 ? "Bu adla bir masal bulunamadı." : adet + " masal gösteriliyor.";
  okuma.hidden = true;
});

// Okuma alanını kapatıp seçilen düğmeye dönüyoruz.
kapat.addEventListener("click", function () {
  okuma.hidden = true;
  if (sonDugme) { sonDugme.focus(); }
});
// Her tıklamada gece sınıfını ekliyor veya kaldırıyoruz.
const renkDugmesi = document.getElementById("renk-degistir");
renkDugmesi.addEventListener("click", function () {
  const geceAcik = okuma.classList.toggle("gece");
  renkDugmesi.setAttribute("aria-pressed", geceAcik);
});
