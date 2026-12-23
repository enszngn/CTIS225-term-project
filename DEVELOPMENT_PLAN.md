# Student Budget Manager: Development Plan

Bu dosya `PROJECT_GUIDE.md` ile birlikte kullanılır. Tüm tasarım, renk, metin, hesaplama ve kod kuralları için ana kaynak `PROJECT_GUIDE.md` dosyasıdır.

## Ders Kapsamı ve Sınırlar (CTIS 255 Syllabus)

Kodların tamamı CTIS 255 müfredatı içinde kalır; her ekip üyesi her satırı açıklayabilir ve değiştirebilir:
- **HTML:** Semantik etiketler, listeler, tablolar, form elemanları (Hafta 1–2). `<dialog>` kullanılmaz; modallar `<div>` overlay olarak yapılır.
- **CSS:** Kutu modeli, konumlandırma (`position`), Flexbox ve 768px responsive tasarım (Hafta 3–6).
- **JavaScript:** Temel sözdizimi, fonksiyonlar, diziler, `Math`, `String`, `Date`, temel nesne yapısı (Hafta 7–8).
- **DOM & Events:** DOM erişimi/oluşturma, `textContent`, `classList`, öznitelikler, `localStorage`, `setTimeout`, Mouse/Keyboard/Form event'leri ve Event Delegation (Hafta 9–13).
- **Kapsam Dışı (Kullanma):** `async/await`, `Promise`, `fetch`, ES modülleri, `Map`/`Set`, karmaşık RegExp, `History API`, `ResizeObserver`, harici kütüphaneler.
- **İstisna (Proje Zorunluluğu):** JSON Import/Export için yalnızca en yalın `FileReader` + `JSON.parse` ve `Blob` + `JSON.stringify` kullanılır.

## AI Kullanım Şablonu (Her Adımda Kopyala)

> `PROJECT_GUIDE.md` ve `DEVELOPMENT_PLAN.md` dosyalarını oku.
> Sadece **Adım X** kapsamındaki dosyaları ve gereksinimleri uygula.
> Yalnızca **Ders Kapsamı ve Sınırlar (CTIS 255 Syllabus)** bölümündeki HTML, CSS, JS ve DOM API yapılarını kullan; kapsam dışı özellik, kütüphane, ikon veya metin ekleme.
> Kod sade ve okunabilir olsun. Bitirdiğinde hangi dosyada neyi neden yaptığını kısa ve anlaşılır maddelerle açıkla ki sunumda anlatabilelim.

---

## Faz 1: Ortak Temel (Önce Bitirilir — Paralel Çalışmaya Hazırlık)

> Faz 1 bitmeden Faz 2'ye geçilmez. Tamamlanıp repoya atıldıktan sonra 3 kişi paralel çalışabilir.

### Adım 1: HTML İskeleti ve Bölümlendirilmiş Temel CSS
**Dosyalar:** `index.html`, `css/style.css`
- [ ] `index.html`: Panellerin (`Dashboard`, `Transactions`, `Budget`, `Reports`, `Data`, `Team`) statik kabuğunu ve menüyü sırasıyla oluştur.
- [ ] `Team` panelindeki üç ismi (Enes Zengin, Denizalp Sağlık, Ege Karaer) doğrudan HTML içine yaz (ekstra metin/JS yok).
- [ ] Add/Edit işlemi ve Silme/Import onayı için `<div>` tabanlı iki modal overlay ve bildirim (toast) alanı ekle.
- [ ] `<script src>` etiketlerini `<body>` sonuna rehberdeki sırayla ekle (`storage.js` → `calc.js` → `form.js` → `dashboard.js` → `transactions.js` → `budget.js` → `reports.js` → `app.js`).
- [ ] `css/style.css`: `:root` renk değişkenlerini, fontu (`system-ui, sans-serif`, `tabular-nums`), tipografi/boşluk ölçeklerini, kart/buton/input (min 44px), modal overlay (`position: fixed`) ve 768px Flexbox responsive düzenini yaz.
- [ ] **CSS Bölümlendirme Kuralı:** Faz 2'de çakışma olmaması için `css/style.css` sonuna boş yorum bloklarını şimdiden ekle. Her üye kendi CSS'ini yalnızca kendi bloğuna yazar:
  - `/* === BASE & LAYOUT === */`
  - `/* === FORM & TRANSACTIONS === */`
  - `/* === DASHBOARD & BUDGET === */`
  - `/* === REPORTS & DATA === */`
- [ ] **Kontrol:** `index.html` çift tıklanarak açıldığında yatay kaydırma yok; masaüstü (sol menü) ve mobil (alt menü + sabit `+ Expense`) düzeni çalışıyor.

### Adım 2: Veri Katmanı, Hesaplama Motoru ve Uygulama Çekirdeği
**Dosyalar:** `js/storage.js`, `js/calc.js`, `js/app.js`
- [ ] `js/storage.js`: Tek `localStorage` anahtarı altında `{ transactions: [], budgets: {} }` yükleme ve otomatik kaydetme fonksiyonlarını yaz.
- [ ] `js/calc.js`: Tüm hesaplamaları (aylık/yıllık gelir, gider, net bakiye, kategori toplamları ve yüzdeleri, kalan bütçe, işlem olan aylara göre ortalama aylık gider, en yüksek gider ayı) ve formatlama fonksiyonlarını (`₺` için `toLocaleString("tr-TR")`, tarih `12 Dec 2026`, ay `December 2026`) yaz. `NaN` önle.
- [ ] `js/app.js`: Ortak uygulama durumunu (aktif panel, seçili ay, seçili yıl, yüklenen veri), Event Delegation ile menü geçişlerini, modal aç/kapa ve `Escape` tuşu desteğini, `setTimeout` ile kapanan toast bildirimini ve veri değiştiğinde tüm panelleri yenileyen ortak `refreshApp()` fonksiyonunu kur.
- [ ] **Kontrol:** Menüdeki paneller arasında sayfa yenilenmeden geçilebiliyor, konsolda hata yok.

### Adım 3: 2 Yıllık Demo Verisi (`sample.json`)
**Dosya:** `data/sample.json`
- [ ] En az 2 tam yılın (ör. 2025 ve 2026) her ayı için gerçekçi öğrenci gelir/gider kayıtları ve aylık bütçeler oluştur.
- [ ] En az bir ay bütçeyi aşsın (>%100), en az bir ay uyarı aralığında (%80–100) ve bir ay limit belirlenmemiş olsun.
- [ ] Tüm tarihler `YYYY-MM-DD`, kategori isimleri `PROJECT_GUIDE.md` ile birebir aynı olsun.
- [ ] **Amaç:** Faz 2 boyunca 3 üye de kendi panelini boş ekran yerine gerçek veriyle test edebilir.

---

## Faz 2: Özellik Paketleri (3 Kişi Paralel Çalışır)

> Her üye kendi JS dosyalarından ve `css/style.css` içindeki kendi yorum bloğundan sorumludur. Veri değiştiren her işlemde: kaydet + `refreshApp()` çağır.

### Kişi 1 — İşlem Yönetimi (`form.js` + `transactions.js`)

#### Adım 4: Ekleme / Düzenleme Formu ve Doğrulama
**Dosyalar:** `js/form.js`, `css/style.css` (`FORM & TRANSACTIONS` bloğu)
- [ ] Tek modal üzerinden hem ekleme hem düzenleme akışını kur (`+ Expense` / `+ Income` ile açılınca tip hazır gelir, `focus()` ile imleç `Amount` alanında başlar, tarih bugüne ayarlanır).
- [ ] Kategorileri buton olarak üret (Gider 3×3; Gelir 4 seçenek) ve seçim için Event Delegation kullan. Tip değişince kategoriler güncellensin.
- [ ] Doğrulama kurallarını uygula (amount > 0 ve en fazla 2 ondalık, geçerli kategori, gerçek tarih, `trim()` sonrası boş olmayan açıklama). Hatalı alanda `--expense` kenarlık ve altında kısa hata mesajı göster.
- [ ] Form `submit` (Enter dahil) ile kaydet, modalı kapat, toast göster (`Expense added` vb.).

#### Adım 5: İşlem Geçmişi, Filtreleme ve Arama
**Dosyalar:** `js/transactions.js`, `css/style.css` (`FORM & TRANSACTIONS` bloğu)
- [ ] Varsayılan açılış: `All months`, en yeniden eskiye.
- [ ] Masaüstünde tablo, 768px altında kart görünümü; gelir (`+`/`↑`, `--income`) ve gider (`−`/`↓`, `--expense`) görsel olarak ayrışır.
- [ ] Filtreler: tip, kategori, ay, sıralama (tarih/tutar, iki yönlü). Mobilde `Filter` butonu ile açılıp kapanır.
- [ ] Canlı arama (`input` eventi): sadece açıklamada arar, kelime içi eşleşir, büyük/küçük harf ve Türkçe karakter duyarsızdır (`String` metotları ile sade normalizasyon: `IŞIK` = `ışık` = `isik`), aktif filtrelerle birlikte çalışır.
- [ ] Sonuç sayısını (`2 results`) göster; eşleşme yoksa `No transactions found` ve `Clear filters` butonu çıkar.
- [ ] Satır/kart aksiyonlarını (düzenle ve onaylı silme) Event Delegation ile bağla.

---

### Kişi 2 — Özet ve Bütçe (`dashboard.js` + `budget.js`)

#### Adım 6: Dashboard Paneli ve Ortak Kategori Barları
**Dosyalar:** `js/dashboard.js`, `css/style.css` (`DASHBOARD & BUDGET` bloğu)
- [ ] Yeşil bakiye alanında ay seçici (`‹ December 2026 ›`), net bakiye (büyük sayı), gelir/gider satırı, bütçe çubuğu ve `+ Income` / `+ Expense` butonlarını bağla. (Yeşil alan üzerinde tüm metin beyaz; limit aşımında bar tam ve beyaz, uyarı metni beyaz zemin üzerinde `--expense`.)
- [ ] Tekrar kullanılabilir kategori bar bileşenini DOM API ile yaz (en yüksekten düşüğe; isim, tutar, yüzde; bar rengi `--brand`). Gider yoksa boş durum göster.
- [ ] Kategoriye tıklanınca `Transactions` panelini o kategori ve seçili ay ile filtreli aç.
- [ ] `Recent`: seçili ayın son 4 işlemi + `View all` kısayolu. İşleme tıklanınca düzenleme modalı açılsın.

#### Adım 7: Aylık Bütçe Paneli
**Dosyalar:** `js/budget.js`, `css/style.css` (`DASHBOARD & BUDGET` bloğu)
- [ ] Seçili ayı `Dashboard` ile ortak kullan.
- [ ] Seçili ay için harcama limiti belirleme, güncelleme ve kaldırma akışını yap (pozitif sayı doğrulaması ile).
- [ ] Limit, harcanan, kalan ve progress bar durumlarını uygula:
  - %80 altı: yeşil bar, `₺X left`
  - %80–100: amber bar (`--warning`), `Only ₺X left`
  - %100 üstü: tam bar (`--expense`), `Over budget by ₺X`
  - Limit yoksa: bar yok, `Set a budget` butonu

---

### Kişi 3 — Raporlar ve Veri Yönetimi (`reports.js` + `Data`)

#### Adım 8: Yıllık Raporlar Paneli
**Dosyalar:** `js/reports.js`, `css/style.css` (`REPORTS & DATA` bloğu)
- [ ] Yıl seçici (`‹ 2026 ›`), yıllık net bakiye, toplam gelir/gider, ortalama aylık gider (`Avg expenses ₺X`) ve en yüksek gider ayı (`Highest Sep`) özetini render et.
- [ ] Aylık grafik: her ay için yan yana gelir/gider barları (DOM + Flexbox veya tercihen Hafta 14 Canvas API), en yüksek gider ayını işaretle. Mobilde sadece ay baş harflerini göster.
- [ ] Aylık tablo: `Month`, `Income`, `Expenses`, `Net` sütunları ve en altta toplam satırı.
- [ ] Bir aya tıklanınca `Dashboard` panelini o ay seçili şekilde aç.
- [ ] Yıllık kategori dağılımı için Adım 6'daki ortak kategori bar bileşenini kullan.

#### Adım 9: JSON Import / Export
**Dosyalar:** `js/storage.js` (import/export fonksiyonları), `js/app.js` (Data buton bağlantıları), `css/style.css` (`REPORTS & DATA` bloğu)
- [ ] `Export`: Tüm veriyi rehberdeki JSON şemasında dosya olarak indir (`Blob` + `JSON.stringify`).
- [ ] `Import`: Seçilen JSON dosyasını `FileReader` + `JSON.parse` ile okuyup baştan sona doğrula (şema, tipler, tarihler, tutarlar). Geçersizse `Invalid file` göster ve mevcut veriye dokunma. Geçerliyse onay iste (`Replace X transactions with Y?`, bütçeler değişiyorsa bunu da belirt), onaylanırsa veriyi değiştir, kaydet ve `refreshApp()` çağır.

---

## Faz 3: Birleştirme, Test ve Sunum Hazırlığı (Tüm Ekip)

### Adım 10: Final Kontrol ve Kod Okuma Provası
- [ ] `index.html` dosyasını doğrudan çift tıklayarak (`file://`) aç ve `Import` ile `data/sample.json` dosyasını yükle.
- [ ] `PROJECT_GUIDE.md` Bölüm 2 (Required Features) ve Bölüm 13 (Before the Demo) maddelerini masaüstü ve mobil (<768px) genişlikte tek tek test et.
- [ ] Kod temizliği ve kapsam kontrolü: inline style/script yok, `innerHTML` ile kullanıcı verisi yazılmıyor, CTIS 255 müfredatı dışında karmaşık API/kod yok.
- [ ] 3 kişi birbirinin yazdığı dosyaları okuyup canlı demo (15 dk) ve olası küçük kod değişikliği soruları için prova yapar.