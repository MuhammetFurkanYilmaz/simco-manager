---
title: "Sim Companies Eklentisi: Kâr Hesaplama ve Piyasa Araçları"
description: >-
  Sim Companies için ücretsiz tarayıcı eklentisi SimCo Manager: üretim ve perakende kâr hesaplama,
  borsa fiyat grafikleri, kontrat, yönetici ve finans araçları. Chrome, Firefox ve telefon.
permalink: /sim-companies-eklentisi/
lang: tr
locale: tr_TR
image: /assets/overview.png
---

# Sim Companies Eklentisi: SimCo Manager

<!-- badges -->

<!-- /badges -->

**SimCo Manager; Chrome, Edge, Brave, Opera, Vivaldi ve Firefox için bir Sim Companies eklentisidir. Kâr hesaplarını, fiyat grafiklerini, kontrat araçlarını ve uyarıları oyunun hemen yanına getirir.**

Kendi şirketinin sayılarını okur, hesabı yapar ve sonucu bulunduğun sayfanın yanında gösterir. 20'den fazla araç, 12 dil; temel araçlar ücretsiz. Oyunun Türkçeyse paneller de Türkçe açılır (buradaki görseller İngilizce oyundan). Telefonda **[SimCo Manager Web](https://api.simcomanager.dpdns.org/web/)** kullanılır.

<!-- lang -->

[🇬🇧 English]({{ '/' | relative_url }}) · 🇹🇷 Türkçe

<!-- /lang -->

<p align="center">
  <img src="{{ '/assets/overview.webp' | relative_url }}" alt="Sim Companies'te SimCo Manager: haritanın yanında açık Mağaza Planlayıcısı ve sağdaki ikon şeridi" width="860" height="538">
</p>

## ⚡ Hangi soruyu yanıtlar?

| Soru | Araç |
|---|---|
| Mağazalarımda ne satayım, en çok kaça alabilirim? | [Mağaza Planlayıcısı](#magaza-planlayicisi) |
| Bu üretim değer mi, bir sonraki seviye kendini öder mi? | [Üretim Yardımcısı](#uretim-yardimcisi) |
| Girdileri üretmek mi ucuz, almak mı? | [Üretim Zinciri](#uretim-zinciri) |
| Bu ilan ucuz mu, fiyat nereye gidiyor? | [Ucuz / Masraflı rozetleri ve grafikler](#borsa-fiyatlari) |
| Bu kontratı kabul etmeye değer mi? | [Gelen kontratlar](#kontratlar) |
| Yöneticilerim maaşını çıkarıyor mu, şimdi kim eğitilsin? | [Yönetici Yardımcısı](#yonetici-yardimcisi) |
| Param nereye gidiyor? | [Finansal Yardımcı](#finansal-yardimci) |

---

<a id="ozellikler"></a>

## 🧩 Özellikler

**Ücretsiz**, **Plus** ve **Pro**, aracın hangi planı istediğini gösterir. Plus ve Pro [ücretsiz de kazanılabilir](#planlar).

### 📋 İkon şeridi
Oyunun sağında ince bir şerit durur. Her ikon oyunun yanında tek bir panel açar. Bulunduğun sayfaya uyan yardımcı işaretlenir, geniş pencerede kendiliğinden açılır. **Alt+H** şeridi gizler ve gösterir; panellerdeki **?** kısa kullanım adımlarını anlatır.

<a id="uretim-yardimcisi"></a>

### 🏭 Üretim Yardımcısı · Plus
Üretim sayfasında miktarı yaz, sonucu başlatmadan gör.

- ✅ Kârlı mı, saatlik kâr ne, **borsa mı kontrat mı** daha çok kazandırır
- ✅ Birim maliyet, marj ve ikisi için **başabaş fiyatı** (borsa: tam nakliye ve %4 komisyon; kontrat: yarım nakliye, komisyonsuz)
- ✅ **Bir sonraki seviye kendini öder mi?** Yeni seviyenin getirdiği ek yönetim gideri de hesaba katılır
- ✅ **Fidanlık:** her kalitede maliyet, kâr ve büyüme süresi, planlayıcıda alışveriş listesi

<p align="center">
  <img src="{{ '/assets/production-helper-summary.webp' | relative_url }}" alt="Üretim Yardımcısı özeti: kârlı üretim, saatlik kâr ve yükseltmenin kendini ödemediği notu" width="320" height="564" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/production-helper-details.webp' | relative_url }}" alt="Üretim Yardımcısı ayrıntıları: maliyet, borsa ve kontrat kârı, başabaş fiyatları, yükseltme hesabı" width="320" height="603" loading="lazy">
</p>

<a id="uretim-zinciri"></a>

### 🔗 Üretim Zinciri · Pro
Bir ürün seç, hangi girdiyi üretmenin almaktan ucuz olduğunu gör.

- ✅ Ürünün ve bütün zincirin bina seviyesi başına günlük kârı
- ✅ Her girdi için **üret ya da al**, birim başına farkıyla; dokununca değişir
- ✅ **Optimum seviye:** ek yönetim gideri kazancı yemeden kaç seviye eklenebilir; öneri dünkü borsa hacminin %20'siyle sınırlı
- ✅ Kendi madenlerinin verimi, yönetim giderin ve üretim bonusun kullanılır

<p align="center">
  <img src="{{ '/assets/production-chain.webp' | relative_url }}" alt="Üretim Zinciri: tablet için her girdide üret ya da satın al" width="320" height="641" loading="lazy">
</p>

### 🏆 En İyi Ürünler · Pro
Bir üretim binasının yapabildiği bütün ürünleri seviye başına saatlik borsa kârına göre sıralar, kontrat kârını yanında gösterir.

<p align="center">
  <img src="{{ '/assets/top-products.webp' | relative_url }}" alt="En İyi Ürünler: moda fabrikasının ürünleri, seviye başına saatlik borsa ve kontrat kârıyla" width="440" height="534" loading="lazy">
</p>

<a id="magaza-planlayicisi"></a>

### 🛠️ Mağaza Planlayıcısı · Pro
Mağazalarını kendisi okur, bir şey yazman gerekmez.

- ✅ Sahip olduğun her mağaza türü için seviye başına saatlik kârıyla **en iyi 5 ürün**
- ✅ **En çok:** zarar etmeden bir ürüne verebileceğin en yüksek fiyat
- ✅ Seçtiğin gün sayısı için, stoğun düşülmüş **alışveriş listesi** ve hazır alım mesajı
- ✅ Gelen kontratlarda, borsa ilanlarında ve sohbette **En iyi / Kârlı / Zarar** işaretleri
- ✅ **Ne olur simülatörü:** 10 mağaza türünün hepsinde kendi maliyet, fiyat ve indiriminle deneme

<p align="center">
  <img src="{{ '/assets/store-planner.webp' | relative_url }}" alt="Mağaza Planlayıcısı: satılacak en iyi ürünler, en yüksek alış fiyatı ve alışveriş listesi" width="340" height="966" loading="lazy">
</p>

### 🛒 Perakende Yardımcısı · Ücretsiz
Mağaza sayfasında fiyatı ve miktarı yaz, satışın kazandırıp kazandırmadığını gör.

- ✅ Toplam, dakikalık ve saatlik kâr, satışın ne kadar süreceği
- ✅ **Mağaza mı borsa mı?** Hangisi ne kadar daha çok kazandırır
- ✅ **Günlük Arz Hesaplayıcı:** aynı türdeki bütün mağazaların günde kaç adet satar
- ✅ **Pazar Nabzı** (Plus): doygunluk ve ortalama perakende fiyatının eğilimi
- ✅ Eğitimdeki yöneticiler marjını düşürüyorsa not

<p align="center">
  <img src="{{ '/assets/retail-helper.webp' | relative_url }}" alt="Perakende Yardımcısı: kârlı satış, dakikalık ve saatlik kâr, günlük arz, Pazar Nabzı ve borsa karşılaştırması" width="320" height="750" loading="lazy">
</p>

<a id="borsa-fiyatlari"></a>

### 📈 Ucuz ve Masraflı rozetleri · Ücretsiz
Borsa ilanlarını aynı kalitenin hacim ağırlıklı ortalama fiyatıyla (VWAP) karşılaştırır. Yeşil rozet ortalamadan ucuz, kırmızı pahalı demektir.

<p align="center">
  <img src="{{ '/assets/vwap-market-analysis.webp' | relative_url }}" alt="Borsa ilanlarında Ucuz ve Masraflı rozetleri ve VWAP karşılaştırması" width="640" height="471" loading="lazy">
</p>

### 📉 Borsa grafikleri · Ücretsiz
Emir defterinin yanındaki grafik düğmesi büyük bir fiyat grafiği açar: 5 dakikadan 1 aya kadar mum ya da çizgi, Q0–Q12 bütün kaliteler, hacim, ortalamalar, arka planda ekonomi dönemleri ve CSV indirme.

<p align="center">
  <img src="{{ '/assets/exchange-chart.webp' | relative_url }}" alt="Fiyat grafiği: mumlar, hacim, ekonomi dönemleri ve her kalitenin son işlemi" width="720" height="451" loading="lazy">
</p>

<a id="kontratlar"></a>

### 🤝 Kontratlar
#### Gelen kontratlar

Teklifin ortalamadan ya da en düşük borsa fiyatından ne kadar ucuz ya da pahalı olduğu ücretsiz görünür. Plus ile mağazanda birim, toplam ve saatlik kazancı çıkar; en iyisi **En iyi**, diğerleri **#2**, **#3** diye işaretlenir.

<p align="center">
  <img src="{{ '/assets/incoming-contracts.webp' | relative_url }}" alt="Gelen kontrat: piyasa farkı, mağaza kârı ve Mağaza Planlayıcısının En iyi işareti (Pro)" width="760" height="244" loading="lazy">
</p>

#### Giden kontratlar · Ücretsiz

Oyunun kontrat formu açıkken piyasa fiyatını %0–5 indirimle ya da o kalitedeki son kontrat fiyatını doldurur; gelir, maliyet, kâr ve marjı gösterir.

<p align="center">
  <img src="{{ '/assets/outgoing-contracts.webp' | relative_url }}" alt="Giden kontrat: gelir, maliyet, nakliye, kâr ve marj" width="360" height="318" loading="lazy">
</p>

#### Sözleşme Müşterileri ve Tedarikçiler · Ücretsiz

Düzenli alıcıların ve satıcıların tek listede. `4x250` gibi parçalı gönderimlerde kaç parçanın gittiğini gösterir, stok yetmeyince miktar kızarır. **Kontrat** düğmesi oyunun formunu doldurur, gönderen sensin. Tedarikçiler sekmesi kimin ne getirdiğini, bugün ne geldiğini ve kimin geciktiğini gösterir.

<p align="center">
  <img src="{{ '/assets/contract-customers.webp' | relative_url }}" alt="Sözleşme Müşterileri listesi" width="720" height="439" loading="lazy">
</p>

<p align="center">
  <img src="{{ '/assets/contract-suppliers.webp' | relative_url }}" alt="Tedarikçiler sekmesi: olağan teslimat, bugün gelen ve bekleyen teklifler" width="492" height="418" loading="lazy">
</p>

#### Satış Ofisi Planlayıcı · Ücretsiz

Açık siparişlerinin ne istediğini, her kalitede birim başına en çok kaç para verebileceğini ve hazır alım mesajını gösterir.

### 🏛️ Devlet Siparişleri · Plus
Teklif toplayan ve teslimi süren bütün siparişler: istenen mallar, kalan süre, borsadaki değeri ve şimdiye kadar verilen en düşük, ortanca ve en yüksek çarpan.

<p align="center">
  <img src="{{ '/assets/government-orders.webp' | relative_url }}" alt="Devlet Siparişleri: istenen mallar, borsa değeri ve verilen çarpanlar" width="320" height="553" loading="lazy">
</p>

### 🔨 Açık Artırma Değerleyici · Pro
Listede her binayı kendin kurmanın maliyeti ve kazandığın süre görünür. Açık artırma sayfasında teklifin hurda değeri ve kurma maliyetiyle karşılaştırılır; mağazalarda kaç günde geri döneceği de hesaplanır.

<p align="center">
  <img src="{{ '/assets/auction-list.webp' | relative_url }}" alt="Açık artırma listesi: her binada kurma maliyeti ve kazanılan süre" width="540" height="407" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/auction-valuator.webp' | relative_url }}" alt="Açık Artırma Değerleyici: teklifin değerlendirmesi ve geri dönüş süresi" width="300" height="423" loading="lazy">
</p>

<a id="finansal-yardimci"></a>

### 💰 Finansal Yardımcı · Ücretsiz
Önce tek satır: kârda mısın, önceki döneme göre ne değişti.

- ✅ **Güncel** muhasebe günü, son **gün** ya da son **hafta**
- ✅ Gelir, brüt, faaliyet ve net kâr, nakit, alacak ve stok
- ✅ Geniş görünümde gelir tablosu, nakit hareketi, bilanço, oranlar ve işlemler
- ✅ Zarar, eriyen nakit, yüksek stok ve yüksek ücret uyarıları
- ✅ Daha uzun geçmiş için oyunun CSV dosyalarını içe aktarma

<p align="center">
  <img src="{{ '/assets/financials-helper.webp' | relative_url }}" alt="Finansal Yardımcı: net kâr, gelir, nakit değişimi ve sekiz temel sayı" width="320" height="733" loading="lazy">
</p>

<a id="yonetici-yardimcisi"></a>

### 👔 Yönetici Yardımcısı · Ücretsiz
- ✅ **Sıradaki adım:** en çok üç öneri; kim hangi beceride eğitilsin, kim yer değiştirsin, ne zaman aday aransın
- ✅ **Maaşını çıkarıyor mu?** Ekibin yönetim giderinden günde ne kadar tasarruf ettirdiği ve her yöneticiden maaşı düşülünce kalan
- ✅ **Eğit mi, çıkar mı?** Yedekler için, eğitimlerin gerçekten kattığına bakan öneri
- ✅ Organik gelişim sayacı ve sırada kimlerin olduğu
- ✅ İK yorumunun beceri değerine çevrilmesi ve rakip teklifleri için karar yardımı

<p align="center">
  <img src="{{ '/assets/executive-helper.webp' | relative_url }}" alt="Yönetici Yardımcısı: sıradaki adımlar ve her yöneticinin net katkısı" width="320" height="501" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/executive-helper-growth.webp' | relative_url }}" alt="Gelişim sekmesi: yedekler için öneriler ve organik gelişim sayacı" width="320" height="596" loading="lazy">
</p>

### 🔍 Küresel Yönetici Arama · Ücretsiz
Yöneticiler sayfasındaki düğme bütün realm'de isme ve göreve göre arar, çalıştığı şirketi gösterir.

<p align="center">
  <img src="{{ '/assets/global-executive-search.webp' | relative_url }}" alt="Küresel Yönetici Arama: isim, yaş, görev ve şirket" width="640" height="305" loading="lazy">
</p>

### 🔔 Uyarılar · Ücretsiz
**Pazar uyarıları:** Ürünün fiyatı hedefine düşünce oyunda ses ve bildirim çıkar (en çok 2 uyarı, oyun açıkken 2 dakikada bir bakılır). **Bina alarmları:** Haritada sürenin yanındaki zile bas, bina bitince tarayıcı bildirimi gelsin.

<p align="center">
  <img src="{{ '/assets/market-alerts.webp' | relative_url }}" alt="Pazar uyarısı: hedef ve güncel fiyat" width="300" height="462" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/building-alarms-map.webp' | relative_url }}" alt="Haritada binanın süresinin yanındaki zil" width="240" height="174" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/building-alarms.webp' | relative_url }}" alt="Bina alarmları listesi" width="300" height="165" loading="lazy">
</p>

### 💬 Sohbet Filtresi · Ücretsiz
Bir ürün için alım ya da satım mesajlarını 8 saate kadar geriye arar. Anahtar kelime uyarıları (en çok 2) oyun açıkken eşleşen mesajı bildirir.

<p align="center">
  <img src="{{ '/assets/chat-filter-search.webp' | relative_url }}" alt="Sohbet araması: inşaat birimi satış mesajları" width="320" height="694" loading="lazy">
</p>

### 📦 Mesaj oluşturucular · Ücretsiz
Depodan satış mesajı, üretim sayfasından alım mesajı, yükseltme penceresinden eksik malzeme mesajı: hepsi kopyalanmaya hazır. Plus ile 20 seviyeye kadar yükseltme planlanır.

<p align="center">
  <img src="{{ '/assets/sales-message-builder.webp' | relative_url }}" alt="Satış Mesajı Oluşturucu" width="460" height="384" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/building-upgrade.webp' | relative_url }}" alt="Yükseltme penceresi: hedef seviye, malzeme maliyeti ve alım mesajı" width="320" height="486" loading="lazy">
</p>

### ⏱️ XP Tahmini ve Bölge İstatistikleri · Ücretsiz
Üst çubukta saatlik XP ve seviye atlamaya kalan süre. Harita sayfasında realm'deki bina sayıları, ekonomi dönemi ve olası sonraki değişim.

<p align="center">
  <img src="{{ '/assets/time-to-level-up.webp' | relative_url }}" alt="Seviye atlama süresi ve saatlik XP" width="260" height="214" loading="lazy">
  &nbsp;&nbsp;
  <img src="{{ '/assets/realm-stats.webp' | relative_url }}" alt="Bölge İstatistikleri: bina sayıları ve ekonomi dönemi" width="320" height="592" loading="lazy">
</p>

---

## 📱 Telefonda: SimCo Manager Web

Eklenti bilgisayar için, oyunun Play Store uygulamasında çalışmaz; araçların çoğu bu yüzden web'de de var: **[api.simcomanager.dpdns.org/web](https://api.simcomanager.dpdns.org/web/)**. Kurulum yok. Şirket değerlerini bir kez yaz ya da eklentiyi bağla: **Bana Geri Bildirim Gönder → Ayarlar → Telefonumu bağla**, sonra kodu telefona gir. Uyarılar, bina alarmları ve sohbet araması yalnız eklentide.

<p align="center">
  <img src="{{ '/assets/web-phone.webp' | relative_url }}" alt="Telefonda SimCo Manager Web: borsa fiyatları, ürün grafiği ve realm istatistikleri" width="780" height="503" loading="lazy">
</p>

---

<a id="planlar"></a>

## 🎁 Planlar ve ücretsiz Pro

| Plan | Açtıkları |
|---|---|
| **Ücretsiz** | Perakende Yardımcısı, fiyat rozetleri ve grafikler, müşteriler ve tedarikçiler, Satış Ofisi Planlayıcı, finans, yöneticiler, uyarılar, sohbet araması, mesaj oluşturucular, istatistikler |
| **Plus** | Üretim Yardımcısı, fidanlık planlayıcısı, Pazar Nabzı, gelen kontratlarda mağaza kârı, Devlet Siparişleri, yükseltme planı |
| **Pro** | Plus'taki her şey ve Mağaza Planlayıcısı, Üretim Zinciri, En İyi Ürünler, Açık Artırma Değerleyici |

Para ödemeden Pro (şeritteki **Ücretsiz Pro** düğmesi):

* **Deneme:** Eklentiyi ilk kurduğunda şirketine bir kez 3 gün, arkadaş davetiyle geldiysen 7 gün.
* **Destek satırı:** Şirket açıklamana kısa bir satır ekle. İlk seferde hemen bir Pro günü, sonra satır durdukça 4 günde bir gün, ayda en çok 7 gün. **Destekçi Teması** da açılır. Günleri saymak için sunucu şirketinin herkese açık profilini günde yaklaşık bir kez okur.
* **Davet:** Satırındaki bağlantı sana özeldir. Onunla kurup oynamaya devam eden her oyuncu sana **3 Pro günü** kazandırır, sınır yok.

Plus ve Pro [Patreon](https://patreon.com/Furkan1)'da da var.

---

## 📥 Sim Companies Eklentisini Kur

| Tarayıcı | Kurulum |
| :--- | :--- |
| Chrome, Edge, Brave, Opera, Vivaldi | **[Chrome Web Mağazası](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn)** |
| Firefox (bilgisayar) | **[Firefox Eklentileri](https://addons.mozilla.org/en-US/firefox/addon/simco-manager/)** |
| Telefon | **[SimCo Manager Web](https://api.simcomanager.dpdns.org/web/)** |

Paylaşmak için tek bağlantı: **[api.simcomanager.dpdns.org/get](https://api.simcomanager.dpdns.org/get)**. Kurduktan sonra [simcompanies.com](https://www.simcompanies.com/)'u aç: ikon şeridi sağda. Güncellemeler mağazadan kendiliğinden gelir.

**Hâlâ eski GitHub sürümünde misin?** Önce onu kaldır (`chrome://extensions` → SimCo Manager → **Kaldır**), sonra mağazadan kur. Ayarlar, uyarılar ve alarmlar taşınmaz. Patreon destekçileri **Patreon'umu bağla** düğmesine yeniden basar; destek satırının yenisi **Ücretsiz Pro** penceresinden kopyalanır.

---

## 🔒 İzinler ve gizlilik

- **Eklenti okur, sen oynarsın.** Açtığın oyun sayfalarını ve oyunun kendi verisini mevcut oturumunla okur. Düğmesine bastığında bir formu açıp doldurabilir; hiçbir şeyi göndermez, almaz, satmaz, kabul etmez.
- **Siteler:** Yalnız `simcompanies.com`'da çalışır. Kendi sunucusuyla (`api.simcomanager.dpdns.org`) ve piyasa fiyatları, bölge istatistikleri, ekonomi dönemleri ve yönetici araması için `api.simcotools.com` ile konuşur.
- **`storage`** ayarlarını, uyarılarını ve önbellekleri tarayıcında tutar. **`alarms`** ve **`notifications`** bina alarmları ve başarısız olan istekleri yeniden denemek içindir.
- **Hesaplar:** Bazı paneller sunucuda hesaplanır. Sunucu gereken oyun sayılarını anonim bir kurulum kimliğiyle alır ve saklamaz. Telefonunu bağlarsan şirket değerlerin sitede görünsün diye sunucuda saklanır; silebilirsin.
- **Pro denemesi** şirketinin kimliğini ve adını gönderir, çünkü her şirkete bir kez verilir.
- **Hata raporları ve kullanım istatistiği** sen açana kadar kapalıdır. İstatistikler; satış, kontrat ve restoran gibi oyun verilerini de taşır; şirket, bina ya da oyuncu kimliği içermez.
- Oyun çerezlerin ve şifrelerin hiçbir yere gönderilmez. Ayrıntılar: **[gizlilik politikası](https://api.simcomanager.dpdns.org/privacy)**.

---

<a id="sss"></a>

## ❓ Sık Sorulan Sorular

<details>
<summary><strong>SimCo Manager ücretsiz mi?</strong></summary>
<br>
Kurmak ve temel araçlar ücretsiz. Bazı hesaplar Plus ya da Pro ister; <a href="https://patreon.com/Furkan1">Patreon</a>'dan alınabilir ya da denemeyle, destek satırıyla ve arkadaş davetiyle ücretsiz kazanılabilir.
</details>

<details>
<summary><strong>Sim Companies için en iyi eklenti hangisi?</strong></summary>
<br>
SimCo Manager; üretim, perakende, finans, piyasa fiyatları, kontratlar, sohbet, yöneticiler ve binalar için 20'den fazla aracı tek eklentide toplar. <a href="https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn">Chrome Web Mağazası</a> ya da <a href="https://addons.mozilla.org/en-US/firefox/addon/simco-manager/">Firefox Eklentileri</a>'nden kurulur.
</details>

<details>
<summary><strong>Sim Companies için kâr hesaplayıcı var mı?</strong></summary>
<br>
Evet. Perakende Yardımcısı (ücretsiz) bir satışın dakikalık ve saatlik kârını gösterir, borsayla karşılaştırır. Üretim Yardımcısı (Plus) birim maliyeti, borsa ve kontrat kârını, başabaş fiyatını ve yükseltmenin geri dönüşünü hesaplar. Mağaza Planlayıcısı (Pro) mağazalarında ne satman gerektiğini sıralar.
</details>

<details>
<summary><strong>Sim Companies piyasa fiyatlarını nasıl takip ederim?</strong></summary>
<br>
Borsadaki rozetler ilanın ortalamadan ucuz mu pahalı mı olduğunu gösterir, grafik düğmesi fiyat geçmişini açar. Pazar uyarısı, oyun açıkken ürünün fiyatı hedefine düşünce ses çalar.
</details>

<details>
<summary><strong>Sim Companies kurallarına aykırı mı?</strong></summary>
<br>
SimCo Manager okur ve hesaplar, oynamaz. Hiçbir kontratı göndermez, hiçbir şey almaz, satmaz ya da kabul etmez. Düğmesine bastığında bir oyun formunu doldurabilir; oyunun kendi düğmesine sen basarsın.
</details>

<details>
<summary><strong>Hangi realm'lerde çalışır?</strong></summary>
<br>
Magnates ve Entrepreneurs'te bütün araçlarla. Challenge realm'inde daha az araç var: kontrat araçları, yöneticiler, devlet siparişleri, açık artırmalar, Üretim Zinciri, En İyi Ürünler, fiyat grafikleri ve bölge istatistikleri yok.
</details>

<details>
<summary><strong>Hata bildirimi ya da özellik isteği nasıl gönderilir?</strong></summary>
<br>
Eklentideki <strong>Bana Geri Bildirim Gönder</strong> panelinden; yanıt panelin <strong>Gelenler</strong> sekmesine düşer.
</details>

---

## © Telif Hakkı ve Lisans

**Furkan** tarafından geliştirilmiştir, tüm hakları saklıdır. **Kapalı kaynak** bir projedir; değiştirilmesi, yeniden dağıtılması ve ticari kullanımı yasaktır. Ayrıntılar: [LICENSE](https://github.com/MuhammetFurkanYilmaz/simco-manager/blob/main/LICENSE).
