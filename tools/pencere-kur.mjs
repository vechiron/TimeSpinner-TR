// Pencere ile Timespinner'ın kurulum çekirdeği (kur-cekirdek.mjs, kurucu-uret.mjs) arasındaki bağ. Pencerenin beklediği satırlar:
//   ADIM <günlüğe yazılacak söz> · ILERLEME <şimdi> <hedef> <saniye> · en sonda JSON {…}
//   node tools/pencere-kur.mjs durum|kur|geri-al --oyun <klasör> --json [--ayar-kok <klasör>] [--sahte-oyun-acik <dosya>]
// --ayar-kok yedek ve günlük klasörüdür, yoksa %LOCALAPPDATA%\TimespinnerTR (1.0.0 sürümüyle aynı yer: onun kurduğu da
// buradan kaldırılır). --sahte-oyun-acik yalnızca sınama içindir: dosya varken oyun açık sayılır.
// Oyunun hiçbir dosyası programda yok: yamalı dosyalar oyuncunun kendi oyunundan üretilir, manifest'teki karmayla
// karşılaştırılır, biri tutmazsa hiçbir şey yazılmaz.
// Durumlar: yol · ozgun · kurulu · eksik (bazı dosyalar özgün hâline dönmüş) · taninmadi (bilinmeyen sürüm, dokunulmaz)
// Çıkış: 0 iş oldu · 1 olmadı (nedeni JSON'da "hata").
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Durdu, ozet, kayitOku, kur as cekirdekKur, kaldir as cekirdekKaldir } from './kur-cekirdek.mjs';
import { uret, sha256, UretimSorunu, EXE_REL, GIRDI_DOSYALARI, CIKTI_DOSYALARI, YENI, VARLIK } from './kurucu-uret.mjs';

const BURASI = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const sec = (ad) => { const i = args.indexOf(ad); return i >= 0 ? args[i + 1] : undefined; };
const komut = args[0], oyun = path.resolve(sec('--oyun') || '.');
const VERI = path.resolve(sec('--ayar-kok') ?? path.join(process.env.LOCALAPPDATA || os.homedir(), 'TimespinnerTR'));
const YEDEK = path.join(VERI, 'yedek');
const yaz = (s) => process.stdout.write(s + '\n');
const adim = (s) => yaz('ADIM ' + s), ilerle = (a, b, sn) => yaz(`ILERLEME ${a} ${b} ${sn}`);
const bitir = (o, kod = 0) => { yaz('JSON ' + JSON.stringify(o)); process.exitCode = kod; };
const ayrinti = [`--- ${new Date().toISOString()} ${komut} ---`, `oyun: ${oyun}`];

class Sorun extends Error {} // oyuncuya olduğu gibi gösterilen
const DOGRULA = "Steam'de oyuna sağ tıklayıp Özellikler > Yüklü Dosyalar > \"Oyun dosyalarının bütünlüğünü doğrula\" deyin, sonra bu pencerede Yenile'ye basın.";
const AYRINTI = "Steam'de Özellikler > Yüklü Dosyalar'dan bütünlüğü doğrulayıp Yenile'ye basın. Düzelmezse yamanın yeni sürümü gerekir.";
const ACIKLAMA = {
  yol: "Bu klasörde Timespinner yok. Göz At ile Timespinner.exe'nin bulunduğu klasörü seçin.",
  ozgun: "Oyun hazır. Kur'a basın, dil menüsüne Türkçe eklensin.",
  kurulu: 'Oyunu açın, dil menüsünden Türk bayrağını seçin.',
  eksik: "Türkçenin bazı dosyaları yerinde değil. Yerine koymak için Kur'a basın.",
  taninmadi: 'Oyun güncellenmiş ya da dosyaları değiştirilmiş. Bu yama oyunun bu hâline kurulamaz, hiçbir şeye dokunulmadı.',
};

const varlik = (ad) => fs.readFileSync(ad.startsWith('ceviri/') ? path.join(BURASI, '..', ad)
  : ad === VARLIK.yamaci ? path.join(BURASI, ad) : path.join(BURASI, 'varlik', ad));
const m = JSON.parse(varlik(VARLIK.manifest).toString('utf8'));

const oyunMu = (k) => fs.existsSync(path.join(k, EXE_REL)) && fs.existsSync(path.join(k, 'Content', 'Localization', 'TimespinnerStrings.txt'));
function oyunAcikMi() {
  const sahte = sec('--sahte-oyun-acik');
  if (sahte) return fs.existsSync(sahte);
  try { return /"Timespinner\.exe"/i.test(execFileSync('tasklist', ['/FI', 'IMAGENAME eq Timespinner.exe', '/NH', '/FO', 'CSV'], { encoding: 'latin1', stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true })); }
  catch { return false; } // tasklist koşmadı: oyun dosyayı tutuyorsa kopya zaten hata verir
}

/** Dosyaları manifest'le karşılaştırır: ozgun · kurulu · eksik · taninmadi */
function olc() {
  const s = Object.fromEntries([...new Set([...GIRDI_DOSYALARI, ...CIKTI_DOSYALARI])].map((r) => [r, ozet(path.join(oyun, r))]));
  const ozgun = (r) => s[r] === (m.girdi[r] ?? null), bizim = (r) => CIKTI_DOSYALARI.includes(r) && s[r] === m.cikti[r];
  const bilinmeyen = Object.keys(s).filter((r) => !ozgun(r) && !bizim(r));
  if (bilinmeyen.length) return { durum: 'taninmadi', bilinmeyen };
  if (CIKTI_DOSYALARI.every(ozgun)) return { durum: 'ozgun' };
  return { durum: CIKTI_DOSYALARI.every(bizim) ? 'kurulu' : 'eksik' };
}
const kayit = () => { try { return kayitOku(YEDEK); } catch { return null; } };

function durum() {
  if (!oyunMu(oyun)) return { tamam: true, durum: 'yol', aciklama: ACIKLAMA.yol, oyunAcik: [] };
  const d = olc(), k = kayit();
  if (d.bilinmeyen) adim(`Tanınmayan dosya: ${d.bilinmeyen.join(', ')}`);
  return { tamam: true, durum: d.durum, aciklama: ACIKLAMA[d.durum], oyunAcik: oyunAcikMi() ? [EXE_REL] : [], ...(d.durum === 'taninmadi' ? { ayrinti: AYRINTI } : {}), ...(d.durum === 'kurulu' && k?.tarih ? { tarih: k.tarih } : {}) };
}

/** rel'in özgün hâli: oyundaki dosya özgünse o, değilse yedeği; ikisi de değilse null */
const ozgunYolu = (r) => [path.join(oyun, r), path.join(YEDEK, r)].find((f) => ozet(f) === m.girdi[r]) ?? null;

/** Oyunu özgün hâline getirir. Yedek kaydına değil karmaya bakar: önce hepsinin özgünü bulunur, sonra yazılır. */
function ozguneDondur() {
  const eksik = CIKTI_DOSYALARI.filter((r) => m.girdi[r] && !ozgunYolu(r));
  if (eksik.length) throw new Sorun(`Oyunun özgün dosyalarının yedeği bulunamadı, hiçbir şey değiştirilmedi. ${DOGRULA}`);
  const k = kayit();
  const uyar = k && CIKTI_DOSYALARI.every((r) => k.dosyalar?.[r]?.kurulan === m.cikti[r] && k.dosyalar[r].orijinal === (m.girdi[r] ?? null)) && Object.keys(k.dosyalar).length === CIKTI_DOSYALARI.length;
  yazildi = true;
  if (uyar) cekirdekKaldir({ oyun, yedek: YEDEK, yaz: (s) => ayrinti.push(s) });
  else {
    for (const r of CIKTI_DOSYALARI) {
      const hedef = path.join(oyun, r);
      if (!m.girdi[r]) fs.rmSync(hedef, { force: true });
      else if (ozet(hedef) !== m.girdi[r]) fs.copyFileSync(ozgunYolu(r), hedef);
    }
  }
  if (olc().durum !== 'ozgun') throw new Error('dosyalar özgün hâline dönmedi');
  fs.rmSync(YEDEK, { recursive: true, force: true }); // oyun özgün hâlinde: yedeğe gerek kalmadı
}

let yazildi = false; // oyun klasörüne yazılmaya başlandı: bundan sonraki hata "dosyalar değişmedi" demez
function kur() {
  const d = olc();
  if (d.durum === 'taninmadi') throw new Sorun(`${ACIKLAMA.taninmadi} ${DOGRULA}`);
  if (d.durum === 'kurulu') { ilerle(100, 100, 1); return "Türkçe zaten kurulu, dosyaları yerinde. Oyunun dil menüsünden Türk bayrağını seçin."; }
  const gecici = fs.mkdtempSync(path.join(os.tmpdir(), 'timespinner-tr-'));
  try {
    adim('Türkçe dosyalar oyunun kendi dosyalarından hazırlanıyor …'); ilerle(5, 75, 4);
    const girdiYolu = (r) => { const y = ozgunYolu(r); if (!y) throw new Sorun(`Oyunun özgün dosyalarının yedeği bulunamadı, hiçbir şey değiştirilmedi. ${DOGRULA}`); return y; };
    const uretilen = uret({ girdiYolu, varlik, ceviriAdlari: m.ceviri, gecici: path.join(gecici, 'is'), gunluk: (s) => ayrinti.push(s) });
    const kaynak = {};
    for (const r of CIKTI_DOSYALARI) {
      if (sha256(uretilen[r]) !== m.cikti[r]) throw new Sorun('Türkçe dosyalar bu bilgisayarda beklendiği gibi hazırlanamadı, oyuna dokunulmadı.');
      kaynak[r] = path.join(gecici, 'uretilen', r);
      fs.mkdirSync(path.dirname(kaynak[r]), { recursive: true }); fs.writeFileSync(kaynak[r], uretilen[r]);
    }
    adim('Özgün dosyalar yedekleniyor, Türkçe yazılıyor …'); ilerle(75, 95, 1);
    ozguneDondur(); // yarım kurulum ve eskimiş yedek kaydı buradan temizlenir; oyun zaten özgünse yalnızca eski yedek silinir
    cekirdekKur({ oyun, yedek: YEDEK, kaynak, yeni: YENI, yaz: (s) => ayrinti.push(s) });
  } finally { fs.rmSync(gecici, { recursive: true, force: true }); }
  if (olc().durum !== 'kurulu') throw new Error('kurulumdan sonra dosyalar beklenen hâlde değil');
  adim(`${CIKTI_DOSYALARI.length} dosya yazıldı ve denetlendi.`); ilerle(100, 100, 1);
  return 'Türkçe kuruldu. Oyunu açın, dil menüsünden Türk bayrağını seçin.';
}

function geriAl() {
  const d = olc();
  if (d.durum === 'taninmadi') throw new Sorun(`${ACIKLAMA.taninmadi} ${DOGRULA}`);
  if (d.durum === 'ozgun') return 'Türkçe zaten kurulu değil.';
  adim('Oyunun özgün dosyaları geri konuyor …'); ilerle(10, 90, 1);
  ozguneDondur(); ilerle(100, 100, 1);
  return 'Türkçe kaldırıldı. Oyun özgün hâline döndü.';
}

const cumle = (e) => {
  const neden = e instanceof Sorun || e instanceof UretimSorunu ? e.message
    : ['EPERM', 'EACCES'].includes(e.code) ? 'Oyunun klasörüne yazılamadı. Programa sağ tıklayıp "Yönetici olarak çalıştır" ile yeniden deneyin.'
      : e.code === 'EBUSY' ? 'Dosya kullanımda: oyun ya da başka bir program açık olabilir. Kapatıp yeniden deneyin.' : `Beklenmeyen bir hata: ${e.message}.`;
  return yazildi && !(e instanceof Durdu) && !(e instanceof Sorun) ? `${neden} İşlem yarım kaldı. ${DOGRULA}` : neden;
};
try {
  if (komut === 'durum') bitir(durum());
  else if (komut === 'kur' || komut === 'geri-al') {
    if (!oyunMu(oyun)) throw new Sorun(ACIKLAMA.yol);
    if (oyunAcikMi()) throw new Sorun('Oyun açık. Önce oyunu kapatın.');
    bitir({ tamam: true, mesaj: komut === 'kur' ? kur() : geriAl() });
  } else throw new Sorun('kullanım: pencere-kur.mjs durum|kur|geri-al --oyun <klasör> --json');
} catch (e) { ayrinti.push(`HATA: ${e.stack}`); bitir({ tamam: false, hata: cumle(e) }, 1); }
if (komut !== 'durum') try { fs.mkdirSync(VERI, { recursive: true }); fs.appendFileSync(path.join(VERI, 'kurulum.log'), ayrinti.join('\n') + '\n'); } catch { /* günlük yazılamadı: işin sonucu değişmez */ }
