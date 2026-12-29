// Vize sitesindeki kartlar ve başlık araması
const sec = s => document.querySelector(s);
const kartlar = [...document.querySelectorAll('.kart')];
const arama = sec('#arama'), okuma = sec('#okuma');
const masallar = analiz.masallar;
arama.oninput = () => {
  const sorgu = arama.value.trim().toLocaleLowerCase('tr');
  let adet = 0;
  kartlar.forEach(kart => {
    kart.hidden = !kart.querySelector('h3').textContent.toLocaleLowerCase('tr').includes(sorgu);
    if (!kart.hidden) adet++;
  });
  sec('#sonuc').textContent = adet ? adet + ' masal gösteriliyor.' : 'Masal bulunamadı. Başka bir başlık dene.';
};

function dugmeler(alan, adlar, islem) {
  alan.replaceChildren();
  adlar.forEach((ad, i) => {
    const d = document.createElement('button');
    d.textContent = ad;
    d.setAttribute('aria-pressed','false');
    d.onclick = () => {
      for (const btn of alan.children) btn.setAttribute('aria-pressed', String(d === btn));
      islem(i);
    };
    alan.append(d);
  });
}

// TDK Güncel Türkçe Sözlük. Her yeni seçim önceki isteği iptal eder.
const sozluk = [
  ['padişah','bülbül'], ['mağara','usta'], ['şehzade','lala'],
  ['ziyafet','tuz'], ['turunç','testi'], ['saray','kaplan'],
  ['dev','kütük'], ['değirmenci','tilki']
];
let istek;
async function anlamBul(kelime) {
  istek?.abort();
  const kontrol = istek = new AbortController();
  const sure = setTimeout(() => kontrol.abort(), 8000);
  const kutu = sec('#anlam');
  kutu.textContent = 'Sözlükte aranıyor…';
  try {
    const yanit = await fetch('https://sozluk.gov.tr/gts?ara=' + encodeURIComponent(kelime), {signal:kontrol.signal});
    if (!yanit.ok) throw Error('Servis yanıt vermedi');
    const veri = await yanit.json();
    const anlam = Array.isArray(veri) && veri[0]?.anlamlarListe?.[0]?.anlam;
    if (istek === kontrol) kutu.textContent = anlam ? kelime + ' — ' + anlam : 'Bu sözcük için anlam bulunamadı.';
  } catch {
    if (istek === kontrol) kutu.textContent = 'Sözlüğe ulaşılamadı. Tekrar dene veya aşağıdaki TDK bağlantısını aç.';
  } finally { clearTimeout(sure); }
}

let onceki = -1, donus;
function oku(i) {
  onceki = i;
  const m = masallar[i];
  sec('#masal-baslik').textContent = m.Masal;
  sec('#bilgi').textContent = m.Uzunluk + ' sözcük · ' + m['Farklı sözcük'] + ' farklı yazım · Kısaltılmış anlatım';
  sec('#masal-metin').innerHTML = kartlar[i].querySelector('.hikaye').innerHTML;
  sec('#anahtar').textContent = m.Anahtarlar.join(' · ');
  istek?.abort();
  istek = null;
  sec('#anlam').textContent = '';
  dugmeler(sec('#kelimeler'), sozluk[i], n => anlamBul(sozluk[i][n]));
  // Aynı masalı dışarıda bırakarak en yüksek kosinüs benzerliğini seç.
  const puanlar = analiz.benzerlik[i].map((p,k) => k === i ? -1 : p);
  const yakin = puanlar.indexOf(Math.max(...puanlar));
  sec('#benzer').textContent = 'Sıradaki masal · ' + masallar[yakin].Masal + ' →';
  sec('#benzer').onclick = () => oku(yakin);
  sec('#eslesme').textContent = 'Sözcükleri bu masala en yakın anlatım. Benzerlik puanı ' + puanlar[yakin].toFixed(3).replace('.',',') + ' / 1.';
  if (!okuma.open) okuma.showModal();
  okuma.scrollTop = 0;
  sec('#masal-baslik').focus({preventScroll:true});
}
kartlar.forEach((kart,i) => {
  const d = kart.querySelector('.oku');
  d.setAttribute('aria-label', masallar[i].Masal + ' masalını oku');
  d.onclick = () => { donus = d; oku(i); };
});
sec('#rastgele').onclick = () => {
  donus = sec('#rastgele');
  const secenekler = kartlar.map((_,i) => i).filter(i => i !== onceki);
  oku(secenekler[Math.floor(Math.random()*secenekler.length)]);
};
sec('#kapat').onclick = () => okuma.close();
okuma.onclose = () => { istek?.abort(); donus?.focus({preventScroll:true}); };
sec('#renk-degistir').onclick = e => {
  const gece = okuma.classList.toggle('gece');
  e.currentTarget.setAttribute('aria-pressed', String(gece));
  e.currentTarget.textContent = gece ? '☀ Gündüz modu' : '☾ Gece modu';
};

// Grafikler Google Colab'da üretildi. Tarayıcı yalnızca seçilen çıktıyı gösterir.
const grafikler = [
  ['Kelime bulutu','bulut','“Genç” 12 kez geçiyor. Bunların altısı Ali Cengiz Oyunu’nda. Buluttaki büyüklük, bir sözcüğün kaç farklı masalda geçtiğini göstermez.'],
  ['Uzunluk','uzunluk','En kısa iki masal 106, en uzun iki masal 116 sözcük. Tuz Kadar Sevgi ile Kırkıncı Oda aynı uzunlukta.'],
  ['Sözcük sıklığı','siklik','Eleme öncesinde “bir” 34 kez geçiyor. Yaygın sözcükleri çıkarınca “genç” (12), “adam” (9) ve “yardım” (7) ilk üç sıraya yerleşiyor.'],
  ['Benzerlik','benzerlik','28 çift içinde en yüksek puan 0,147. Keloğlan ve Altın Bülbül ile Tuz Kadar Sevgi’de “padişah”, “genç” ve “kuş” ortak. Bu düşük puan, olay örgülerinin aynı olduğunu göstermez.']
];
dugmeler(sec('#grafikler'), grafikler.map(g => g[0]), i => {
  const [ad,dosya,yorum] = grafikler[i];
  sec('#grafik').src = sec('#buyut').href = dosya + '.png';
  sec('#grafik').alt = ad + ' grafiğini büyük aç';
  sec('figcaption').textContent = yorum;
});
sec('#grafikler button').click();
