using System.Reflection;
[assembly: AssemblyTitle(@"Timespinner Türkçe Yama")] [assembly: AssemblyProduct(@"Timespinner Türkçe Yama")] [assembly: AssemblyCompany("Vechiron")]
[assembly: AssemblyVersion("1.1.0.0")] [assembly: AssemblyInformationalVersion("1.1.0")]
namespace TurkceYama { static class Oyun {
  public const string AD = @"Timespinner", ALT_BASLIK = @"Timespinner için Türkçe çeviri", STEAM_NO = @"368620", STEAM_KLASORU = @"Timespinner", KLASOR_TARIFI = @"içinde Timespinner.exe olan",
    KUR_SURESI = @"Birkaç saniye sürer. Bu sırada oyunu açmayın.", BILGI = @"Türkçe, oyunun dil menüsüne Türk bayrağıyla yeni bir dil olarak eklenir, öteki dillere dokunulmaz. Steam oyunun dosyalarını yenilerse Türkçe gidebilir: bu pencereyi yeniden açıp Kur'a basın. Kaldır'a basınca oyun özgün hâline döner.", GIRIS = @"pencere-kur.mjs",
    NE = @"Türkçe", NEYI = @"Türkçeyi", NE_KUCUK = @"Türkçe", DONECEK = @"oyun eski diline dönecek.", DONUYOR = @"Oyun eski diline döndürülüyor.";
  public static readonly string[] ISARET = { @"Timespinner.exe", @"Content/Localization/TimespinnerStrings.txt" };
} }
