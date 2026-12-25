# Timespinner – Türkçe Yama

Timespinner'a yeni bir dil olarak Türkçe ekler. Menüler, envanter, günlük ve konuşmaların tamamı çevrildi, Türkçe harfler oyunda doğru görünür. Oyunda resim olarak duran bölge başlıkları ve seviye atlama yazısı da Türkçe olarak yeniden çizildi. Tek dosya indirilir, tek pencereden kurulur, aynı pencereden kaldırılır.

<p align="center">
  <img src="gorseller/pencere.png" width="620" alt="Timespinner Türkçe Yama penceresi">
</p>

<p align="center">
  <a href="https://github.com/vechiron/TimeSpinner-TR/releases/latest/download/TimespinnerTR-Kurulum.exe"><img src="gorseller/dugme-indir.png" width="210" alt="Yamayı indir"></a>
</p>

<p align="center">
  TimespinnerTR-Kurulum.exe, 35 MB · <a href="https://github.com/vechiron/TimeSpinner-TR/releases">Tüm sürümler</a>
</p>

<p align="center">
  Hazırlayan: <b>Vechiron</b>
</p>

<p align="center">
  <a href="https://kick.com/vechiron"><img src="gorseller/dugme-kick.png" width="104" alt="Kick"></a>
  <a href="https://www.youtube.com/@vechiron"><img src="gorseller/dugme-youtube.png" width="134" alt="YouTube"></a>
  <a href="https://discord.gg/pGhysmFGEE"><img src="gorseller/dugme-discord.png" width="128" alt="Discord"></a>
</p>

## Oyunda nasıl görünüyor?

<p align="center">
  <img src="gorseller/diyalog.png" width="49%" alt="Selen'in sözleri: Pekâlâ, hediyelerin bu kadar. Seni kutlamana bırakayım.">
  <img src="gorseller/durum-menusu.png" width="49%" alt="Durum menüsü: Küreler, Ekipman, Yoldaşlar, Eşyalar, Harita, Kalıntılar, Günlük, Seçenekler, Oyundan Çık">
  <img src="gorseller/konusma.png" width="49%" alt="Selen'in sözleri: Başka seçeneğimiz yok. Onları kurtarmak için onlarla bağımızı feda etmeliyiz.">
  <img src="gorseller/harita.png" width="49%" alt="Harita: Lachiem (Günümüz), İşareti Kaldır, İşaret Rengini Değiştir">
</p>

## Gereksinimler

- Timespinner'ın Steam sürümü, Windows 10 ya da 11 (64 bit). Oyunun 24077286 numaralı Steam yapısında denendi.

Başka bir program kurmanız gerekmez.

## Kurulum

1. Oyunu kapatın.
2. [TimespinnerTR-Kurulum.exe](https://github.com/vechiron/TimeSpinner-TR/releases/latest/download/TimespinnerTR-Kurulum.exe) dosyasını indirip açın. Nereye indirdiğiniz önemli değil.
3. Program oyunun klasörünü Steam'den kendisi bulur; bulamazsa **Göz At** ile gösterin (içinde `Timespinner.exe` olan).
4. **Kur**'a basın. Birkaç saniye sürer.
5. Oyunu açın, dil menüsünden Türk bayrağını seçin.

Eski sürümü (siyah pencereli olanı) kurduysanız kaldırmanız gerekmez: yeni program onu tanır, isterseniz **Kaldır** ile kaldırır.

### Windows neden "güvenli değil" diyor?

Programı ilk açışınızda Windows "Bilgisayarınızı korudu" ya da "Bilinmeyen yayımcı" uyarısı gösterebilir. **Ek bilgi > Yine de çalıştır** deyin.

Bu uyarı programda zararlı bir şey bulunduğu için değil, program dijital olarak imzalı olmadığı için çıkar. İmza sertifikası her yıl yenilenen, ücretli bir belge; ücretsiz dağıtılan bu yama için alınmadı. Programın kaynak kodu bu depoda, indirdiğiniz dosyayı da [Güvenlik](#güvenlik) bölümündeki kodla doğrulayabilirsiniz.

### Pencerede ne yazıyor?

| yazı | ne yapmalı |
|---|---|
| **Türkçe kurulu** | Oyunu açın, dil menüsünden Türk bayrağını seçin. |
| **Türkçe kurulu değil** | **Kur**'a basın. |
| **Türkçe eksik** | Steam bazı dosyaları özgün hâline döndürmüş. **Kur**'a basınca Türkçe tamamlanır. |
| **Oyunun sürümü tanınmadı** | Oyun güncellenmiş ya da dosyaları değiştirilmiş; program hiçbir şeye dokunmaz. Steam'de oyuna sağ tıklayıp **Özellikler > Yüklü Dosyalar**'dan dosyaların bütünlüğünü doğrulayın, pencerede **Yenile**'ye basın. Yazı değişmezse yamanın yeni sürümü gerekir. |

### Kaldırma

Oyunu kapatın, pencerede **Kaldır**'a basın: oyunun özgün dosyaları geri konur.

## Güvenlik

- Programın kodunda internete bağlanan hiçbir şey yoktur; yönetici izni istemez. Alttaki Kick, YouTube ve Discord düğmeleri yalnızca siz tıklarsanız sayfayı tarayıcınızda açar.
- Oyunun hiçbir dosyasını içinde taşımaz: Türkçe dosyaları sizin bilgisayarınızdaki özgün dosyalardan üretir. Özgün dosyalar ya da ürettiği sonuç beklenenle birebir aynı değilse oyuna hiçbir şey yazmaz.
- Oyunun programı (`Timespinner.exe`) dahil altı dosyasını değiştirir, iki dosya ekler. Değiştirdiklerinin yedeğini önce `%LOCALAPPDATA%\TimespinnerTR\yedek` klasörüne alır.
- Oyun açıkken hiçbir şey yazmaz.
- İmzasız olduğu, içinde Node.js taşıdığı ve kurulum sırasında Windows'un kendi derleyicisini (`csc.exe`) çalıştırdığı için bazı antivirüsler uyarı verebilir.

İndirdiğiniz dosyayı PowerShell'de `Get-FileHash .\TimespinnerTR-Kurulum.exe` ile doğrulayabilirsiniz:

| dosya (sürüm 1.1.0) | SHA-256 |
|---|---|
| `TimespinnerTR-Kurulum.exe` | `12c5ff7b5f19262cf6ef03f2a3588d1c49de42e3d5f7d1c85ff27182666eb12b` |
| `Node.js-LICENSE.txt` | `ed34dd8e3f0a78dbaf00d0444ce8e285b015b765379c2e17880455f70370f8e9` |
| `Mono.Cecil-LICENSE.txt` | `13d58ecbed676511c0c4c4009bff107025e50007ff5e7901dc562700ec62509e` |

## Sorun bildirme

Yanlış, tuhaf ya da eksik bir metin görürseniz [Discord sunucumdan](https://discord.gg/pGhysmFGEE), mümkünse ekran görüntüsüyle bildirin. Kurulum sorununda pencerenin günlüğüne sağ tıklayıp **Günlüğü kopyala** deyin ve metni ekleyin; ayrıntılar `%LOCALAPPDATA%\TimespinnerTR\kurulum.log` dosyasındadır. Bu depo yorumlara ve bildirimlere kapalı.

## Destek

Yama ücretsiz olarak herkesin kullanımına açık. Beğenip destek olmak isteyenler [Kick kanalıma](https://kick.com/vechiron) abone olabilir. Yaptığım öteki Türkçe yamalar [GitHub sayfamda](https://github.com/vechiron?tab=repositories).

Çevirinin tamamı yapay zekâ (Claude) ile yapıldı; bir insan çevirmen baştan sona okumadı. Terimler tek bir sözlükte toplandı ve tutarlılık için denetlendi, metnin bir kısmı örnekleme yoluyla okundu.

<details>
<summary><b>Geliştiriciler ve meraklılar için</b></summary>

### Nasıl çalışır?

- Önce oyunun özgün dosyalarının beklenen sürüm olduğunu karmasıyla denetler, sonra Türkçe dosyaları geçici bir klasörde üretir. Ürettiği her dosyayı da beklenen karmayla karşılaştırır; biri tutmazsa durur.
- Oyunun programını yamalayan araç (`tools/tr-yamaci.cs`) Windows'ta hazır gelen C# derleyicisiyle (.NET Framework 4) o an derlenir ve Mono.Cecil kitaplığını kullanır.
- Oyun klasöründe yalnızca şu dosyalara dokunur:

  | dosya | ne yapılır |
  |---|---|
  | `Timespinner.exe` | dil listesine Türkçe eklenir |
  | `Content/Overlays/Menu/LocFlags.xnb` | dil menüsüne Türk bayrağı eklenir |
  | `Content/Overlays/PlayerHUD/LocToastLatin.xnb` | "MAKS CAN+", "MAKS AURA+", "MAKS KUM+" bildirimleri eklenir |
  | `Content/Overlays/PlayerHUD/LevelUp.xnb` | "Seviye Yükseldi" yazısı eklenir |
  | `Content/Overlays/Menu/PauseMenu.xnb` | "LV." simgesinin Türkçesi "SV." eklenir |
  | `Content/TextureDatabase.dat` | yeni resimlerin tanımları eklenir |
  | `Content/Overlays/PlayerHUD/AreaTitles_TR.xnb` | **yeni dosya:** Türkçe bölge başlıkları |
  | `Content/Localization/TR.txt` | **yeni dosya:** Türkçe metinler |

- `TimespinnerTR-Kurulum.exe` küçük bir C# penceresidir. İçinde resmî Node.js v24.22.1, Mono.Cecil 0.11.6, `tools/` ve `ceviri/` sıkıştırılmış olarak durur; bunlar geçici bir klasöre açılır, pencere kapanınca silinir.
- Node.js kuruluysa pencere olmadan da çalışır: `node tools/pencere-kur.mjs durum --oyun "<oyun klasörü>"` (`kur` ve `geri-al` da var). `kur` için Mono.Cecil 0.11.6 paketinin `lib/net40` klasöründeki `Mono.Cecil.dll` ile `Mono.Cecil.Rocks.dll` dosyaları `tools/varlik/` içine konmalıdır.

### Depo düzeni

| yer | ne |
|---|---|
| `uygulama/` | pencerenin kaynağı (C#, WinForms) ve alttaki simgeler |
| `tools/pencere-kur.mjs` | pencerenin çağırdığı giriş: durum, kur, geri al |
| `tools/kurucu-uret.mjs`, `tools/kur-cekirdek.mjs` | Türkçe dosyaları üretme; yedekleme, kopyalama, geri alma |
| `tools/tr-yamaci.cs` | oyunun programına Türkçe dili ekleyen kod |
| `tools/ceviri.mjs`, `tools/terim-denetim.mjs` | `ceviri/` dosyalarından oyunun `TR.txt`ini üretme ve denetleme |
| `tools/` öteki dosyalar | oyunun resim dosyalarını okuma ve yazma: bayrak, bildirimler, bölge başlıkları, seviye yazısı |
| `tools/varlik/` | Türkçe çizilmiş resimler ve beklenen karmalar (`manifest.json`) |
| `ceviri/` | Türkçe metinler: her satır `anahtar = Türkçe metin` |

Pencerenin kapak resmi ve logosu oyundan geldiği için bu depoda yoktur, yalnızca indirilen programın içindedir.

</details>

## İletişim

**Ahmet Gürkan** (Vechiron) · [vechiron@gmail.com](mailto:vechiron@gmail.com)

Oyunun yapımcıları ya da hak sahipleri bu yamayla ilgili her türlü isteği, kaldırılması dahil, bu adrese yazabilir.

*To the developers and rights holders: this is a free, non-commercial fan translation. If you would like anything changed or removed, please write to the address above.*

## Lisans

- Kod (`tools/`, `uygulama/`): MIT, bkz. `LICENSE`.
- Bölge başlıklarının resmi Alegreya Italic, "Seviye Yükseldi" resmi Fondamento Italic yazı tipiyle çizildi (ikisi de SIL Open Font License 1.1).
- Programın içindeki Node.js'in ve Mono.Cecil'in lisansları sürüm sayfasında: `Node.js-LICENSE.txt`, `Mono.Cecil-LICENSE.txt`.

Timespinner'ın adı, görselleri ve özgün metinleri üzerindeki bütün haklar sahiplerine aittir. Bu yama resmî değildir ve oyunun geliştiricileriyle bir bağı yoktur.
