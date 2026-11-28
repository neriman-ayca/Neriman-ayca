// Tüm dersler anlaşılır, kopyalanabilir veri analizi şablonları ve uygulamalı örneklerle hazırlanmıştır.
const courses = [
  {
    name: "Python",
    slug: "python",
    description: "pandas ile veri temizleme, birleştirme ve analiz",
    lessons: [
      {
        title: "DataFrame oluşturma ve ilk inceleme",
        intro: "pandas içindeki DataFrame, satırların gözlemleri ve sütunların değişkenleri temsil ettiği dikdörtgen tablo yapısıdır. Bir veri kümesini açtığında ilk adım her zaman boyutları, sütun adlarını ve veri tiplerini kontrol etmektir.",
        templateLabel: "Python Şablonu · DataFrame Kurulumu",
        code: `import pandas as pd

df = pd.DataFrame({
    "urun": ["Çay", "Kahve", "Çay", "Limonata"],
    "sube": ["Merkez", "Merkez", "Sahil", "Sahil"],
    "adet": [2, 1, 3, 4],
    "fiyat": [10, 30, 10, 25]
})

print("Boyut:", df.shape)
print(df.dtypes)`,
        output: `Boyut: (4, 4)
urun     object
sube     object
adet      int64
fiyat     int64
dtype: object`,
        result: "shape özelliği (satır, sütun) çiftini verir. dtypes ise hangi sütunların metin (object), hangilerinin sayısal (int64) tutulduğunu gösterir.",
        tip: "Sayı gibi görünen bir sütun dtypes çıktısında object çıkıyorsa içinde metin veya boşluk karakteri kalmış olabilir; toplama yapmadan önce dönüştürmek gerekir.",
        question: "Bu tabloya aynı sütunlarla 1 satış satırı daha eklersen df.shape ne döndürür?",
        choices: ["(4, 5)", "(5, 4)", "(5, 5)"],
        answer: 1,
        why: "Yeni satış bir satır ekler; dört sütun aynı kalır."
      },
      {
        title: "Çoklu koşullarla satır ve sütun seçimi",
        intro: "Tek bir koşul çoğu zaman yetmez; gerçek analizlerde örneğin hem belirli bir şubeyi hem de belirli bir adet eşiğini aynı anda filtrelemek gerekir. pandas’ta birden çok koşul parantez içine alınarak & (ve) ya da | (veya) ile birleştirilir.",
        templateLabel: "Python Şablonu · Çoklu Koşullu loc",
        code: `kosul = (df["adet"] >= 2) & (df["sube"] == "Sahil")
secilen = df.loc[kosul, ["urun", "adet", "fiyat"]]

print(secilen)`,
        output: `       urun  adet  fiyat
2       Çay     3     10
3  Limonata     4     25`,
        result: "loc yalnızca iki koşulu birden sağlayan 2 ve 3 numaralı indeksleri ve seçilen üç sütunu döndürür.",
        tip: "Python’daki and / or anahtar sözcükleri pandas serilerinde hata verir; sütun karşılaştırmalarında daima & ve | kullanıp her koşulu paranteze al.",
        question: "Koşulu (df['adet'] >= 2) & (df['sube'] == 'Merkez') yaparsan kaç satır döner?",
        choices: ["1", "2", "3"],
        answer: 0,
        why: "Merkez şubesinde adedi 2 ve üzeri olan yalnızca ilk Çay satırı vardır."
      },
      {
        title: "Eksik verileri bulma ve doldurma",
        intro: "Gerçek veri kümelerinde boş (NaN) hücreler sık görülür. Eksik veriyi silmeden önce kaç satırda eksiklik olduğunu saymak, ardından ortanca ya da sabit bir değerle doldurmanın uygun olup olmadığına karar vermek gerekir.",
        templateLabel: "Python Şablonu · Eksik Veri Yönetimi",
        code: `import numpy as np

veri = pd.DataFrame({
    "urun": ["Çay", "Kahve", "Bitki Çayı"],
    "fiyat": [10.0, np.nan, 20.0]
})

print("Eksik sayısı:", veri["fiyat"].isna().sum())
veri["fiyat_temiz"] = veri["fiyat"].fillna(veri["fiyat"].median())
print(veri)`,
        output: `Eksik sayısı: 1
         urun  fiyat  fiyat_temiz
0         Çay   10.0         10.0
1       Kahve    NaN         15.0
2  Bitki Çayı   20.0         20.0`,
        result: "isna().sum() eksik hücre sayısını verir. fillna(median()) ise uç değerlerden etkilenmeyen ortanca değerle (15.0) boşluğu doldurur.",
        tip: "Orijinal sütunu ezmek yerine yeni bir temiz sütun açmak ya da kopya üzerinde çalışmak geri dönmeyi kolaylaştırır.",
        question: "Eksik değere sahip satırları tamamen tablodan çıkarmak için hangi yöntem kullanılır?",
        choices: ["veri.fillna(0)", "veri.dropna()", "veri.isna()"],
        answer: 1,
        why: "dropna() eksik değer içeren satırları (veya axis=1 ile sütunları) tablodan çıkarır."
      },
      {
        title: "Hesaplanan sütunlar ve özet istatistikler",
        intro: "Birim fiyat ile adedi çarparak satır düzeyinde ciro (tutar) üretebilir, ardından describe() ile sayısal sütunların temel dağılım özetini tek adımda görebilirsin.",
        templateLabel: "Python Şablonu · Türetilen Sütun ve describe()",
        code: `df["tutar"] = df["adet"] * df["fiyat"]

print("Toplam ciro:", df["tutar"].sum())
print(df[["adet", "tutar"]].describe().round(2))`,
        output: `Toplam ciro: 180
       adet   tutar
count  4.00    4.00
mean   2.50   45.00
std    1.29   38.73
min    1.00   20.00
50%    2.50   30.00
max    4.00  100.00`,
        result: "Tutarlar sırasıyla 20, 30, 30 ve 100 TL olur; toplam ciro 180 TL’dir. Ortalama tutar 45 TL iken medyan (%50) 30 TL’dir.",
        tip: "Ortalama (mean) ile medyan (%50) arasındaki belirgin fark, Limonata satışı (100 TL) gibi yüksek bir gözlemin ortalamayı yukarı çektiğini gösterir.",
        question: "describe() çıktısındaki 50% satırı hangi istatistiği gösterir?",
        choices: ["Standart sapma", "Aritmetik ortalama", "Medyan (ortanca)"],
        answer: 2,
        why: "%50 yüzdelik dilimi sıralı verinin tam ortasındaki değer olan medyandır."
      },
      {
        title: "groupby ve agg ile çoklu özetleme",
        intro: "Tek bir groupby çağrısı içinde aynı anda hem toplam adedi, hem toplam ciroyu hem de işlem sayısını hesaplamak rapor tablolarını çok daha verimli hale getirir.",
        templateLabel: "Python Şablonu · İsimlendirilmiş agg() Özeti",
        code: `ozet = (
    df.groupby("urun", as_index=False)
      .agg(
          toplam_adet=("adet", "sum"),
          toplam_ciro=("tutar", "sum"),
          islem_sayisi=("urun", "count")
      )
)

print(ozet)`,
        output: `       urun  toplam_adet  toplam_ciro  islem_sayisi
0       Çay            5           50             2
1     Kahve            1           30             1
2  Limonata            4          100             1`,
        result: "Named aggregation (isimlendirilmiş özetleme) ile çıktı sütun adlarını doğrudan okunaklı biçimde belirlersin.",
        tip: "as_index=False kullanmak, gruplanan urun sütununu indekse gömmek yerine normal bir sütun olarak tutar; sonraki birleştirmeleri kolaylaştırır.",
        question: "Çay için islem_sayisi neden 2 çıkarken toplam_adet 5 çıktı?",
        choices: [
          "Çay 2 farklı satış satırında toplam 5 adet satıldığı için",
          "count() yalnızca benzersiz değerleri saydığı için",
          "sum() yalnızca ilk satırı aldığı için"
        ],
        answer: 0,
        why: "count satır sayısını, sum ise o satırlardaki adetlerin toplamını verir."
      },
      {
        title: "Sıralama ve en yüksek kayıtları seçme",
        intro: "Yöneticiler veya analiz raporları genellikle 'en yüksek ciro getiren ilk 2 ürün' gibi sıralı sorular sorar. sort_values ve nlargest bunun için en hızlı araçlardır.",
        templateLabel: "Python Şablonu · Sıralama ve nlargest",
        code: `en_cok_ciro = ozet.sort_values("toplam_ciro", ascending=False)
ilk_iki = ozet.nlargest(2, "toplam_ciro")

print(ilk_iki[["urun", "toplam_ciro"]])`,
        output: `       urun  toplam_ciro
2  Limonata          100
0       Çay           50`,
        result: "Limonata 100 TL ile birinci, Çay 50 TL ile ikinci sırada gelir.",
        tip: "Büyük tablolarda yalnızca ilk N satır gerekiyorsa tüm tabloyu sıralamak yerine nlargest(N, sütun) kullanmak hem daha kısa hem daha hızlıdır.",
        question: "En düşük cirolu ürünü ilk sırada görmek için sort_values içinde ne ayarlanmalıdır?",
        choices: ["ascending=False", "ascending=True", "na_position='first'"],
        answer: 1,
        why: "ascending=True küçükten büyüğe (artan) sıralama yapar."
      },
      {
        title: "İki tabloyu birleştirme (merge)",
        intro: "Analiz verileri genellikle tek tabloda durmaz: satışlar bir tabloda, ürün kategorileri veya maliyetler başka bir tabloda bulunur. SQL’deki JOIN mantığını pandas’ta merge() üstlenir.",
        templateLabel: "Python Şablonu · left merge ile Tablo Birleştirme",
        code: `kategoriler = pd.DataFrame({
    "urun": ["Çay", "Kahve"],
    "kategori": ["Sıcak İçecek", "Sıcak İçecek"]
})

birlesik = df.merge(kategoriler, on="urun", how="left")
print(birlesik[["urun", "tutar", "kategori"]])`,
        output: `       urun  tutar      kategori
0       Çay     20  Sıcak İçecek
1     Kahve     30  Sıcak İçecek
2       Çay     30  Sıcak İçecek
3  Limonata    100           NaN`,
        result: "how='left' sol tablodaki tüm satışları korur. Kategoriler tablosunda karşılığı olmayan Limonata için kategori sütunu NaN olur.",
        tip: "Eşleşmeyen kayıtları kaybetmek istemiyorsan her zaman how='left' kullan ve birleştirme sonrası NaN kalan satırları kontrol et.",
        question: "Yukarıdaki kodda how='inner' kullanılsaydı sonuçta kaç satır kalırdı?",
        choices: ["1", "2", "3"],
        answer: 2,
        why: "inner yalnızca iki tabloda da eşleşen Çay (2 satır) ve Kahve (1 satır) kayıtlarını tutar; toplam 3 satır kalır."
      },
      {
        title: "Tarih sütunu ve aylık gruplama",
        intro: "Zaman damgalı verilerde tarihleri metin yerine datetime tipine çevirmek, ay veya hafta bazında eğilimleri (trend) çıkarmayı sağlar.",
        templateLabel: "Python Şablonu · Zaman Serisi Özeti",
        code: `zamanli = pd.DataFrame({
    "tarih": ["2026-01-10", "2026-01-24", "2026-02-05"],
    "tutar": [40, 60, 120]
})

zamanli["tarih"] = pd.to_datetime(zamanli["tarih"])
zamanli["ay"] = zamanli["tarih"].dt.to_period("M")

print(zamanli.groupby("ay")["tutar"].sum())`,
        output: `ay
2026-01    100
2026-02    120
Freq: M, Name: tutar, dtype: int64`,
        result: "Ocak toplamı 100 TL, Şubat toplamı 120 TL olarak aylık bazda özetlenir.",
        tip: "Tarih sütununu to_datetime() ile dönüştürmeden .dt erişimcisi çalışmaz.",
        question: "Satışların hangi gün (Pazartesi, Salı vb.) yoğunlaştığını bulmak için hangi erişimci uygundur?",
        choices: [".dt.year", ".dt.day_name()", ".dt.month"],
        answer: 1,
        why: "day_name() her tarihin haftanın hangi gününe denk geldiğini döndürür."
      }
    ]
  },
  {
    name: "R",
    slug: "r",
    description: "Veri çerçeveleri, dağılım ve istatistiksel modelleme",
    lessons: [
      {
        title: "data.frame kurulumu ve yapı inceleme",
        intro: "R’da data.frame eşit uzunluktaki vektörleri sütunlar halinde bir tabloda bir araya getirir. Analize başlamadan önce dim, str ve summary ile yapıyı tanımak temel alışkanlıktır.",
        templateLabel: "R Şablonu · Tablo Yapısı ve Özet",
        code: `satis <- data.frame(
  urun  = c("Çay", "Kahve", "Çay", "Limonata"),
  sube  = c("Merkez", "Merkez", "Sahil", "Sahil"),
  adet  = c(2, 1, 3, 4),
  fiyat = c(10, 30, 10, 25)
)

dim(satis)
str(satis)`,
        output: `[1] 4 4
'data.frame':	4 obs. of  4 variables:
 $ urun : chr  "Çay" "Kahve" "Çay" "Limonata"
 $ sube : chr  "Merkez" "Merkez" "Sahil" "Sahil"
 $ adet : num  2 1 3 4
 $ fiyat: num  10 30 10 25`,
        result: "dim() 4 gözlem (obs.) ve 4 değişken olduğunu gösterir; str() ise metin (chr) ve sayısal (num) tipleri listeler.",
        tip: "Kategorik değişkenlerde grup sayısını görmek için karakter sütununu as.factor() ile faktöre çevirebilirsin; summary() o zaman her kategoriyi ayrı sayar.",
        question: "Yalnızca gözlem (satır) sayısını veren R işlevi hangisidir?",
        choices: ["ncol(satis)", "nrow(satis)", "names(satis)"],
        answer: 1,
        why: "nrow satır sayısını, ncol sütun sayısını, names ise sütun adlarını döndürür."
      },
      {
        title: "Koşullu filtreleme ve alt küme seçimi",
        intro: "Köşeli parantez sözdiziminde virgülden öncesi satırları, virgülden sonrası sütunları seçer. Birden çok koşul & (ve) ya da | (veya) operatörleriyle birleştirilir.",
        templateLabel: "R Şablonu · İndeksleme ve subset()",
        code: `sahil_cay <- satis[satis$sube == "Sahil" & satis$adet >= 2, c("urun", "adet")]
sahil_cay

# Alternatif olarak daha okunabilir subset() kullanımı:
subset(satis, sube == "Sahil", select = c(urun, fiyat))`,
        output: `  urun adet
3  Çay    3

      urun fiyat
3      Çay    10
4 Limonata    25`,
        result: "İlk ifade yalnızca Sahil şubesindeki adedi 2’den büyük/eşit Çay satırını getirir. subset() ise satis$ tekrarını ortadan kaldırır.",
        tip: "Virgülden sonrasını boş bırakırsan ([koşul, ]) tablodaki tüm sütunlar korunur.",
        question: "Yalnızca adet sütununu tek başına bir sayısal vektör olarak nasıl çekersin?",
        choices: ["satis$adet", "adet$satis", "nrow(satis)"],
        answer: 0,
        why: "$ operatörünün soluna veri çerçevesinin adı, sağına sütun adı yazılır."
      },
      {
        title: "Yeni değişken türetme ve vektör işlemleri",
        intro: "R vektör tabanlı bir dildir; iki sütunu çarptığında döngü yazmadan tüm satırlar için işlem aynı anda gerçekleşir.",
        templateLabel: "R Şablonu · Vektörel Hesaplama",
        code: `satis$tutar <- satis$adet * satis$fiyat
satis$yuksek_ciro <- ifelse(satis$tutar >= 50, "Yüksek", "Standart")

satis[, c("urun", "tutar", "yuksek_ciro")]`,
        output: `      urun tutar yuksek_ciro
1      Çay    20  Standart
2    Kahve    30  Standart
3      Çay    30  Standart
4 Limonata   100    Yüksek`,
        result: "ifelse() vektörel koşul uygular: tutarı 50 TL ve üzeri olan satırları 'Yüksek', diğerlerini 'Standart' olarak etiketler.",
        tip: "ifelse(koşul, doğruysa, yanlışsa) yapısı büyük veri çerçevelerinde for döngülerinden çok daha hızlı çalışır.",
        question: "Toplam ciroyu bulmak için hangi ifade kullanılır?",
        choices: ["length(satis$tutar)", "mean(satis$tutar)", "sum(satis$tutar)"],
        answer: 2,
        why: "sum() tüm tutar vektörünü toplar (180 TL)."
      },
      {
        title: "Merkezi eğilim ve yayılım ölçüleri",
        intro: "Bir veri setini yalnızca ortalamayla özetlemek verideki dağınıklığı ve uç değerleri gizleyebilir. R’da mean ve median yanında sd (standart sapma) ve IQR (çeyrekler arası aralık) birlikte incelenir.",
        templateLabel: "R Şablonu · Dağılım İstatistikleri",
        code: `fiyatlar <- satis$fiyat

c(
  ortalama = round(mean(fiyatlar), 2),
  medyan   = median(fiyatlar),
  std_sapma = round(sd(fiyatlar), 2),
  iqr      = IQR(fiyatlar)
)`,
        output: ` ortalama    medyan std_sapma       iqr
    18.75     17.50     10.31     16.25`,
        result: "Ortalama 18,75 TL, medyan 17,50 TL ve standart sapma 10,31 TL’dir. Sıralı değerler (10, 10, 25, 30) çift sayıda olduğu için medyan ortadaki iki sayının (10 ve 25) ortalamasıdır.",
        tip: "Vektörde NA (eksik değer) varsa mean(x) sonucu NA döner; bunu engellemek için mean(x, na.rm = TRUE) parametresi eklenir.",
        question: "30 TL olan fiyat 90 TL’ye çıkarsa medyan (17,50) değişir mi?",
        choices: [
          "Hayır, ortadaki iki değer (10 ve 25) aynı kaldığı için medyan yine 17,50 olur",
          "Evet, medyan doğrudan 90 olur",
          "Evet, medyan 30’a çıkar"
        ],
        answer: 0,
        why: "Medyan sıralamadaki konuma bağlıdır; en büyük değerin büyümesi ortadaki iki değeri değiştirmez."
      },
      {
        title: "tapply ve aggregate ile gruplu özetler",
        intro: "Kategorilere göre toplam veya ortalama almak R’da tapply() ya da formül tabanlı aggregate() ile yapılır.",
        templateLabel: "R Şablonu · Grup Bazlı Özetleme",
        code: `tapply(satis$tutar, satis$urun, sum)

aggregate(tutar ~ sube, data = satis, FUN = mean)`,
        output: `     Çay    Kahve Limonata 
      50       30      100 

    sube tutar
1 Merkez    25
2  Sahil    65`,
        result: "tapply ürün bazında toplam ciroyu vektör olarak döndürürken, aggregate şube bazında ortalama satış tutarını düzenli bir data.frame olarak verir.",
        tip: "aggregate(hedef ~ grup, data = ..., FUN = ...) formül sözdizimi R’daki regresyon ve ANOVA modellerinde de aynıdır.",
        question: "Hem şube hem ürün bazında toplam ciroyu görmek için formül nasıl yazılır?",
        choices: ["tutar ~ sube", "tutar ~ sube + urun", "sube ~ tutar"],
        answer: 1,
        why: "Tilde (~) solunda özetlenecek sayısal değişken, sağında ise + ile ayrılmış grup değişkenleri yer alır."
      },
      {
        title: "Frekans tabloları ve oranlar (table / prop.table)",
        intro: "Kategorik değişkenlerin kaç kez görüldüğünü ve toplam içindeki yüzdesel payını bulmak için table() ve prop.table() ikilisi kullanılır.",
        templateLabel: "R Şablonu · Çapraz Tablo ve Oranlar",
        code: `sayim <- table(satis$sube, satis$yuksek_ciro)
sayim

round(prop.table(sayim) * 100, 1)`,
        output: `         Standart Yüksek
  Merkez        2      0
  Sahil         1      1

         Standart Yüksek
  Merkez     50.0    0.0
  Sahil      25.0   25.0`,
        result: "Toplam 4 işlemin %50’si Merkez şubesinde standart, %25’i Sahil’de standart, %25’i ise Sahil’de yüksek ciroludur.",
        tip: "Satır toplamlarının %100 olmasını istersen prop.table(sayim, margin = 1), sütun toplamları için margin = 2 kullan.",
        question: "Sadece tek bir kategorik sütunun sayımını almak için hangisi yazılır?",
        choices: ["cor(satis$urun)", "sd(satis$urun)", "table(satis$urun)"],
        answer: 2,
        why: "table() her kategorinin kaç kez geçtiğini sayar."
      },
      {
        title: "Korelasyon ve ilişki yönü analizi",
        intro: "İki sayısal değişkenin birlikte artıp azalmadığını ölçmek için Pearson korelasyon katsayısı cor() ile hesaplanır. Sonuç -1 ile +1 arasında değer alır.",
        templateLabel: "R Şablonu · Korelasyon Hesaplama",
        code: `reklam_tl <- c(100, 200, 300, 400, 500)
satis_adet <- c(12, 18, 25, 31, 40)

round(cor(reklam_tl, satis_adet), 3)`,
        output: `[1] 0.996`,
        result: "r = 0,996 değeri reklam harcaması ile satış adedi arasında çok güçlü, pozitif ve doğrusal bir ilişki olduğunu gösterir.",
        tip: "Güçlü korelasyon tek başına 'reklam satışı kesin olarak doğurdu' demek değildir; mevsimsellik gibi üçüncü bir etkeni de kontrol etmek gerekir.",
        question: "Korelasyon katsayısı r = -0,85 çıktığında bu nasıl yorumlanır?",
        choices: [
          "İki değişken arasında güçlü ve ters yönlü (biri artarken diğeri azalan) ilişki vardır",
          "İki değişken arasında hiçbir ilişki yoktur",
          "Hesaplama hatalıdır çünkü r negatif olamaz"
        ],
        answer: 0,
        why: "Negatif korelasyon ters yönlü ilişkiyi, mutlak değerinin 1’e yakınlığı ise ilişkinin gücünü gösterir."
      },
      {
        title: "Basit doğrusal regresyon ve grafik (lm / barplot)",
        intro: "lm() işlevi bağımlı bir değişkeni açıklayan doğrusal modeli kurar. Elde edilen bulguları barplot() ile sunmak ise raporlamayı tamamlar.",
        templateLabel: "R Şablonu · Doğrusal Model ve Grafik",
        code: `model <- lm(satis_adet ~ reklam_tl)
coef(model)

toplam <- tapply(satis$adet, satis$urun, sum)
barplot(toplam, ylab = "Satılan adet", main = "Ürüne göre toplam satış")`,
        output: `(Intercept)   reklam_tl 
      4.500       0.069`,
        result: "Model eğimi 0,069’dur: reklam harcamasındaki her 100 TL’lik artış ortalama yaklaşık 6,9 adetlik satış artışıyla ilişkilidir.",
        tip: "summary(model) çalıştırarak katsayıların p-değerini ve modelin açıklayıcılık oranı olan R² değerini de görebilirsin.",
        question: "coef(model) çıktısındaki (Intercept) değeri neyi ifade eder?",
        choices: [
          "reklam_tl sıfır olduğundaki tahmin edilen başlangıç satış adedini",
          "En yüksek satış değerini",
          "Verideki toplam satır sayısını"
        ],
        answer: 0,
        why: "Intercept (kesişim noktası), bağımsız değişken sıfır iken modelin öngördüğü y değeridir."
      }
    ]
  },
  {
    name: "İstatistik",
    slug: "istatistik",
    description: "Veri okuryazarlığı, dağılım, hipotez testi ve olasılık",
    lessons: [
      {
        title: "Değişken türleri ve ölçüm ölçekleri",
        intro: "Doğru grafik ve doğru istatistik testini seçmek, elindeki değişkenin tipini bilmekle başlar. Kategorik (nitel) ve sayısal (nicel) değişkenler farklı analiz araçları gerektirir.",
        templateLabel: "İstatistik Özeti · Ölçüm Ölçekleri",
        code: `1. Nominal (Sınıflayıcı) : Sıra yok       -> Şehir ("Ankara", "İzmir"), Ürün ("Çay")
2. Ordinal (Sıralayıcı)  : Doğal sıra var -> Memnuniyet ("Düşük", "Orta", "Yüksek")
3. Aralık / Oran         : Sayısal fark   -> Adet (3), Ciro (80 TL), Sıcaklık (22°C)`,
        output: `Nominal  -> Mod, frekans tablosu, çubuk grafik
Ordinal  -> Medyan, yüzdelik, sıralı çubuk grafik
Sayısal  -> Ortalama, standart sapma, histogram`,
        result: "Nominal bir değişkene (ör. Şehir kodları 1, 2, 3) aritmetik ortalama almak anlamsızdır; bunun yerine frekans ve mod kullanılır.",
        tip: "Anketlerdeki 1–5 arası memnuniyet puanları sayı gibi görünse de ordinaldir; çoğu durumda ortalamayla birlikte dağılım oranlarını göstermek daha doğrudur.",
        question: "Müşteri segmenti ('Bronz', 'Gümüş', 'Altın') hangi ölçüm ölçeğine girer?",
        choices: ["Nominal", "Ordinal", "Sürekli oran"],
        answer: 1,
        why: "Segmentler arasında net bir hiyerarşi (sıra) olduğu için ordinal ölçektedir."
      },
      {
        title: "Ortalama, medyan ve mod (çarpık dağılımlar)",
        intro: "Merkezi eğilim ölçüleri verinin 'tipik' değerini özetler. Ancak aşırı büyük veya küçük birkaç değer varsa ortalama hızla sapar, medyan ise dirençli kalır.",
        templateLabel: "İstatistik Örneği · Maaş / Sepet Tutarı Karşılaştırması",
        code: `Sepet tutarları (TL): [40, 45, 50, 50, 55, 60, 400]

Ortalama = (40 + 45 + 50 + 50 + 55 + 60 + 400) / 7  = 100.0 TL
Medyan   = Sıralı 7 değerin tam ortadaki 4. elemanı =  50.0 TL
Mod      = En sık tekrar eden değer                  =  50.0 TL`,
        output: `Ortalama : 100.0 TL (tek bir 400 TL'lik sipariş ortalamayı iki katına çıkardı)
Medyan   :  50.0 TL (müşterilerin tipik harcamasını daha doğru yansıtır)`,
        result: "7 müşteriden 6’sı 60 TL veya altında harcama yapmışken ortalama 100 TL çıkar. Bu tür sağa çarpık dağılımlarda medyan tek başına ortalamadan daha güvenilir bir özet sunar.",
        tip: "Gelir, ev fiyatı ve sipariş tutarı gibi verilerde daima ortalama ve medyanı yan yana raporla.",
        question: "Yukarıdaki veri sağa çarpık mıdır, sola çarpık mıdır?",
        choices: [
          "Sağa çarpıktır (yüksek uç değer ortalamayı medyanın sağına/üstüne çeker)",
          "Sola çarpıktır",
          "Tam simetriktir"
        ],
        answer: 0,
        why: "Ortalama > Medyan (100 > 50) durumu dağılımın sağa doğru uzun bir kuyruğu olduğunu gösterir."
      },
      {
        title: "Aralık, varyans ve standart sapma",
        intro: "Aynı ortalamaya sahip iki şube ya da iki sınıf bambaşka tutarlılık düzeylerine sahip olabilir. Yayılım ölçüleri değerlerin ortalamadan ne kadar uzaklaştığını sayısal olarak ifade eder.",
        templateLabel: "İstatistik Örneği · İki Şubenin Tutarlılığı",
        code: `A Şubesi günlük satış: [48, 50, 52]  -> Ortalama = 50, Standart Sapma (s) = 2.0
B Şubesi günlük satış: [20, 50, 80]  -> Ortalama = 50, Standart Sapma (s) = 30.0

Örneklem Varyansı (s²) = Σ (xᵢ - x̄)² / (n - 1)
A için: ((−2)² + 0² + 2²) / 2 = 4   -> s = √4 = 2.0
B için: ((−30)² + 0² + 30²) / 2 = 900 -> s = √900 = 30.0`,
        output: `A Şubesi: Ortalama 50 ± 2   (istikrarlı, tahmin edilebilir)
B Şubesi: Ortalama 50 ± 30  (yüksek oynaklık / risk)`,
        result: "İki şubenin ortalaması da 50 olmasına rağmen B şubesinin standart sapması 15 kat daha büyüktür.",
        tip: "Varyans birimin karesi (ör. TL²) cinsindendir; yorumlarken verinin kendi birimiyle aynı olduğu için standart sapmayı (s) kullanmak daha sezgiseldir.",
        question: "Tüm gözlemlerin birbirine tamamen eşit olduğu [50, 50, 50] serisinde standart sapma kaçtır?",
        choices: ["50", "1", "0"],
        answer: 2,
        why: "Ortalamadan hiç sapma olmadığı için varyans da standart sapma da 0 olur."
      },
      {
        title: "Çeyreklikler, IQR ve aykırı değer (outlier)",
        intro: "Kutu grafiklerinin (boxplot) temelini çeyreklikler oluşturur. Veri dört eşit parçaya bölünür ve ortadaki %50’lik dilimin genişliği olan IQR aykırı değerleri yakalamada kullanılır.",
        templateLabel: "İstatistik Şablonu · 1.5 × IQR Kuralı",
        code: `Sıralı veri: [10, 12, 14, 15, 18, 20, 45]
Q1 (Alt çeyrek, %25) = 12
Q2 (Medyan, %50)     = 15
Q3 (Üst çeyrek, %75) = 20

IQR = Q3 - Q1 = 20 - 12 = 8
Üst Sınır = Q3 + 1.5 × IQR = 20 + (1.5 × 8) = 32`,
        output: `Üst Sınır = 32
45 > 32 olduğu için 45 değeri istatistiksel aykırı değerdir (outlier).`,
        result: "1.5 × IQR kuralı, ortalamaya dayanmadığı için uç değerlerin kendi sınırını bozmasına izin vermez.",
        tip: "Bir aykırı değer gördüğünde hemen silme: önce veri giriş hatası mı (ör. sıfır fazla yazılmış mı) yoksa gerçek ve önemli bir olay mı (ör. VIP müşteri) olduğunu araştır.",
        question: "Q1 = 25 ve Q3 = 45 ise IQR (çeyrekler arası aralık) kaçtır?",
        choices: ["70", "20", "35"],
        answer: 1,
        why: "IQR = Q3 − Q1 = 45 − 25 = 20 olur."
      },
      {
        title: "Normal dağılım ve 68–95–99,7 kuralı",
        intro: "Doğadaki ve iş hayatındaki pek çok ölçüm (hata payları, üretim ölçüleri, işlem süreleri) çan eğrisi biçimindeki normal dağılıma yaklaşır. Bu dağılımda standart sapma bize yüzdelik olasılıkları verir.",
        templateLabel: "İstatistik Şablonu · Ampirik Kural",
        code: `Ortalama (μ) = 100 dk, Standart Sapma (σ) = 10 dk

μ ± 1σ (90 – 110 dk)  -> Verinin yaklaşık %68'i
μ ± 2σ (80 – 120 dk)  -> Verinin yaklaşık %95'i
μ ± 3σ (70 – 130 dk)  -> Verinin yaklaşık %99,7'si`,
        output: `z-skoru = (x - μ) / σ
x = 120 dk için z = (120 - 100) / 10 = +2.0 (ortalamanın 2 standart sapma üstü)`,
        result: "z-skoru bir değerin ortalamadan kaç standart sapma uzakta olduğunu standart bir ölçekle gösterir.",
        tip: "Farklı birimlerdeki iki ölçümü (ör. matematik notu ile fizik notu) kıyaslarken z-skoru kullanmak adil bir karşılaştırma sağlar.",
        question: "Ortalama 50, standart sapma 5 olan normal dağılımda verinin yaklaşık %95’i hangi aralıktadır?",
        choices: ["40 ile 60 arası", "45 ile 55 arası", "35 ile 65 arası"],
        answer: 0,
        why: "%95 aralığı μ ± 2σ formülüyle 50 ± (2 × 5) = 40 ile 60 arasıdır."
      },
      {
        title: "Örneklem, standart hata ve güven aralığı",
        intro: "Tüm popülasyona (ör. milyonlarca kullanıcıya) ulaşamadığımızda bir örneklem çekeriz. Örneklem ortalamasının gerçek popülasyon ortalamasından ne kadar sapabileceğini standart hata (SE) ve güven aralığı gösterir.",
        templateLabel: "İstatistik Formülü · Standart Hata ve %95 Güven Aralığı",
        code: `Örneklem ortalaması (x̄) = 80 TL, s = 20 TL, n = 100 müşteri

Standart Hata (SE) = s / √n = 20 / √100 = 20 / 10 = 2.0 TL
%95 Güven Aralığı  ≈ x̄ ± 1.96 × SE
                   ≈ 80 ± 3.92 -> [76.08 TL , 83.92 TL]`,
        output: `n = 100 iken SE = 2.00 TL
n = 400 iken SE = 1.00 TL (örneklem 4 kat artınca hata yarıya düşer)`,
        result: "Güven aralığı tahminimizin belirsizliğini şeffaf biçimde gösterir. Tek bir nokta tahmin yerine aralık vermek karar vericiye riski de anlatır.",
        tip: "Hata payını yarıya indirmek için örneklem sayısını 2 katına değil, karesi olan 4 katına çıkarmak gerekir.",
        question: "Örneklem büyüklüğü (n) arttıkça standart hata (SE) nasıl değişir?",
        choices: ["Artar", "Değişmez", "Azalır"],
        answer: 2,
        why: "Paydadaki √n büyüdükçe standart hata küçülür ve tahmin keskinleşir."
      },
      {
        title: "Hipotez testi ve p-değeri mantığı",
        intro: "A/B testlerinde yeni tasarımın gerçekten işe yarayıp yaramadığını ya da farkın şans eseri oluşup oluşmadığını ölçmek için hipotez testi kurulur.",
        templateLabel: "İstatistik Şablonu · H₀ / H₁ ve Karar Kuralı",
        code: `H₀ (Sıfır Hipotezi)      : Yeni buton rengi dönüşümü değiştirmez (Fark = 0)
H₁ (Alternatif Hipotez): Yeni buton rengi dönüşümü değiştirir (Fark ≠ 0)

Anlamlılık düzeyi (α)  = 0.05
Test sonucu p-değeri   = 0.018`,
        output: `p (0.018) < α (0.05) -> H₀ reddedilir.
Gözlenen farkın yalnızca şans eseri oluşma olasılığı düşüktür.`,
        result: "p-değeri 'H₀ doğru olsaydı elimizdeki sonucu (veya daha ucunu) görme olasılığımız nedir?' sorusunun yanıtıdır. p < 0,05 genellikle istatistiksel anlamlılık eşiği olarak kullanılır.",
        tip: "İstatistiksel anlamlılık her zaman iş açısından anlamlılık demek değildir: 100.000 kullanıcıda %0,1’lik fark p < 0,01 çıkabilir ama uygulamaya değecek kadar büyük olmayabilir.",
        question: "Test sonucunda p-değeri = 0,24 ve α = 0,05 çıkarsa ne karar verilir?",
        choices: [
          "H₀ reddedilir, yeni yöntem kesinlikle üstündür",
          "H₀ reddedilemez, farkın tesadüfi olmadığına dair yeterli kanıt yoktur",
          "H₁ doğrulanmış sayılır"
        ],
        answer: 1,
        why: "p > α olduğunda sıfır hipotezini reddetmek için yeterli istatistiksel kanıt elde edilememiştir."
      },
      {
        title: "Korelasyon ve nedensellik tuzağı",
        intro: "İki verinin birlikte artması birinin diğerine sebep olduğu anlamına gelmez. Karıştırıcı değişkenler (confounders) çoğu zaman görünürde güçlü ilişkiler üretir.",
        templateLabel: "İstatistik Örneği · Sahte Korelasyon (Spurious Correlation)",
        code: `Gözlem: Dondurma satışları arttıkça güneş gözlüğü satışları da artıyor (r = 0.92)

Yanlış yorum : Dondurma yemek güneş gözlüğü aldırıyor.
Gerçek neden : Hava sıcaklığı (Karıştırıcı değişken) ikisini birden artırıyor.`,
        output: `Korelasyon (r = 0.92) ≠ Nedensellik
Nedensellik kanıtı için kontrollü deney (A/B testi) veya zaman önceliği kontrolü gerekir.`,
        result: "Veride örüntü bulmak ilk adımdır; ikinci adım 'Bu ikisini aynı anda etkileyen gizli bir üçüncü faktör var mı?' diye sormaktır.",
        tip: "Yönetime veya rapora bulgu sunarken 'X, Y’yi artırdı' yerine nedensellik test edilmediyse 'X ile Y arasında güçlü bir ilişki gözlendi' ifadesini kullan.",
        question: "Yaz aylarında hem klima kullanımı hem boğulma vakalarının artması hangi kavrama örnektir?",
        choices: [
          "Karıştırıcı değişken (hava sıcaklığı) kaynaklı sahte ilişki",
          "Doğrudan nedensellik",
          "Normal dağılım hatası"
        ],
        answer: 0,
        why: "İki olay da doğrudan birbirinden değil, ortak üçüncü değişken olan yaz sıcaklığından etkilenir."
      }
    ]
  },
  {
    name: "SQL",
    slug: "sql",
    description: "PostgreSQL ile sorgulama, birleştirme ve raporlama",
    lessons: [
      {
        title: "Tablo kur ve sütun seç",
        intro: "SQL sorgusu hangi sütunları hangi tablodan okuyacağını söyler. PostgreSQL oturumunda aşağıdaki kurulum şablonunu bir kez çalıştır; diğer SQL dersleri de bu satis tablosunu kullanır.",
        templateLabel: "SQL Şablonu · PostgreSQL (Kurulum + SELECT)",
        code: `-- 1. Örnek satış tablosunu oluştur (oturum boyunca geçerli)
CREATE TEMP TABLE satis (
    urun  TEXT,
    adet  INT,
    fiyat INT
);

INSERT INTO satis (urun, adet, fiyat) VALUES
    ('Çay', 2, 10),
    ('Kahve', 1, 30),
    ('Çay', 3, 10);

-- 2. Yalnızca ihtiyacın olan sütunları seç
SELECT
    urun,
    adet
FROM satis;`,
        output: ` urun  | adet
-------+------
 Çay   |    2
 Kahve |    1
 Çay   |    3`,
        result: "Sorgu tablodaki üç satış satırını ve seçtiğin iki sütunu döndürür. Sütunları alt alta yazmak okunabilirliği artırır.",
        tip: "Büyük üretim tablolarında SELECT * yerine yalnızca gereken sütunları yazmak sorguyu hızlandırır ve gereksiz veri aktarımını önler.",
        question: "Yalnızca birbirinden farklı ürün adlarını hangi şablon getirir?",
        choices: [
          "SELECT DISTINCT urun FROM satis;",
          "SELECT adet FROM satis;",
          "SELECT * FROM satis;"
        ],
        answer: 0,
        why: "DISTINCT, sonuçta tekrar eden ürün adlarını teke indirir."
      },
      {
        title: "WHERE ile filtrele ve sırala",
        intro: "WHERE satırları koşula göre eler, ORDER BY ise kalan satırları belirli bir düzende sıralar.",
        templateLabel: "SQL Şablonu · Filtreleme ve Sıralama",
        code: `-- Adedi 2 ve üzeri olan satışları büyükten küçüğe sırala
SELECT
    urun,
    adet,
    fiyat
FROM satis
WHERE adet >= 2
ORDER BY adet DESC;`,
        output: ` urun | adet | fiyat
------+------+-------
 Çay  |    3 |    10
 Çay  |    2 |    10`,
        result: "İlk satır Çay (3), ikinci satır Çay (2) olur. DESC büyükten küçüğe, ASC ise küçükten büyüğe sıralar.",
        tip: "Birden fazla sütuna göre sıralama yapabilirsin: örneğin ORDER BY urun ASC, adet DESC.",
        question: "En küçük adedi en üstte görmek için ORDER BY ifadesinde ne kullanırsın?",
        choices: ["ORDER BY adet DESC", "ORDER BY adet ASC", "GROUP BY adet"],
        answer: 1,
        why: "ASC artan (küçükten büyüğe) sıralamayı belirtir."
      },
      {
        title: "GROUP BY ile ürün bazlı KPI hesapla",
        intro: "Bir ürün birden fazla satırda yer alabilir. Satır düzeyinde adet * fiyat çarpımını hesaplayıp GROUP BY ile ürün bazında toplayabilirsin.",
        templateLabel: "SQL Şablonu · Gruplama ve Toplam (KPI)",
        code: `-- Ürün bazında işlem sayısı, toplam adet ve ciro özeti
SELECT
    urun,
    COUNT(*)          AS islem_sayisi,
    SUM(adet)         AS toplam_adet,
    SUM(adet * fiyat) AS ciro
FROM satis
GROUP BY urun
ORDER BY ciro DESC;`,
        output: ` urun  | islem_sayisi | toplam_adet | ciro
-------+--------------+-------------+------
 Çay   |            2 |           5 |   50
 Kahve |            1 |           1 |   30`,
        result: "Çay 50 TL ciro ile ilk sırada, Kahve 30 TL ile ikinci sıradadır. AS ile hesaplanan sütunlara anlaşılır adlar verilir.",
        tip: "SELECT içinde toplama (SUM, COUNT) dışında kalan her sütun mutlaka GROUP BY listesinde yer almalıdır.",
        question: "Bu sorguda Çay satırı için islem_sayisi neden 2, toplam_adet neden 5 çıkar?",
        choices: [
          "Çay kelimesi 2 harfli olduğu için",
          "Fiyatı 10 TL olduğu için",
          "Tabloda Çay için 2 satış satırı, toplamda ise 2 + 3 = 5 adet bulunduğu için"
        ],
        answer: 2,
        why: "COUNT(*) satır sayısını (2), SUM(adet) ise adet toplamını (5) döndürür."
      },
      {
        title: "Grup filtreleme: WHERE ve HAVING farkı",
        intro: "Satır bazlı koşullar gruplama yapılmadan önce WHERE ile, grup toplamlarına ait koşullar ise GROUP BY çalıştıktan sonra HAVING ile yazılır.",
        templateLabel: "SQL Şablonu · WHERE + GROUP BY + HAVING",
        code: `-- Birim fiyatı en az 10 TL olan satışlarda toplamda 3+ adet satılan ürünler
SELECT
    urun,
    SUM(adet) AS toplam_adet
FROM satis
WHERE fiyat >= 10
GROUP BY urun
HAVING SUM(adet) >= 3;`,
        output: ` urun | toplam_adet
------+-------------
 Çay  |           5`,
        result: "Önce WHERE satırları süzer, ardından GROUP BY ürünleri toplar, son olarak HAVING toplamı 3’ten küçük olan Kahve’yi (1 adet) eler.",
        tip: "SQL’in çalışma sırası yazılış sırasından farklıdır: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
        question: "Tek tek satışlarda birim fiyatı filtrelemek için hangi ifade uygundur?",
        choices: ["HAVING", "WHERE", "ORDER BY"],
        answer: 1,
        why: "Satır başına fiyat koşulunu gruplamadan önce WHERE ile uygularsın."
      },
      {
        title: "Tabloları birleştirme (INNER ve LEFT JOIN)",
        intro: "İlişkisel veritabanlarında veriler normalize edilerek ayrı tablolarda tutulur. Satışları kategori tablosuyla birleştirmek için JOIN kullanılır.",
        templateLabel: "SQL Şablonu · LEFT JOIN ile Eksiksiz Birleştirme",
        code: `CREATE TEMP TABLE kategori (urun TEXT, tur TEXT);
INSERT INTO kategori VALUES ('Çay', 'Sıcak'), ('Bitki Çayı', 'Sıcak');

SELECT
    s.urun,
    s.adet,
    COALESCE(k.tur, 'Tanımsız') AS kategori_turu
FROM satis s
LEFT JOIN kategori k ON s.urun = k.urun;`,
        output: ` urun  | adet | kategori_turu
-------+------+---------------
 Çay   |    2 | Sıcak
 Kahve |    1 | Tanımsız
 Çay   |    3 | Sıcak`,
        result: "LEFT JOIN sol tablodaki (satis) tüm satırları korur. Kahve’nin kategori tablosunda karşılığı olmadığı için NULL gelir ve COALESCE bunu 'Tanımsız' yapar.",
        tip: "INNER JOIN kullansaydın eşleşmeyen Kahve satırı sonuçtan düşer ve toplam ciro hesabın eksik çıkardı.",
        question: "NULL değerleri okunaklı bir varsayılan metinle değiştirmek için şablonda hangi işlev kullanıldı?",
        choices: ["COALESCE", "DISTINCT", "HAVING"],
        answer: 0,
        why: "COALESCE(deger, yedek) ilk NULL olmayan değeri döndürür."
      },
      {
        title: "CTE (WITH ... AS) ile okunabilir analitik sorgu",
        intro: "İç içe karmaşık alt sorgular yazmak yerine WITH ile adlandırılmış geçici sonuç blokları (CTE — Common Table Expression) kurmak sorguyu adım adım okunabilir kılar.",
        templateLabel: "SQL Şablonu · CTE ile Çok Adımlı Analiz",
        code: `-- Adım 1: Ürün bazlı ciroyu hesapla, Adım 2: Pay oranını bul
WITH urun_ozet AS (
    SELECT
        urun,
        SUM(adet * fiyat) AS ciro
    FROM satis
    GROUP BY urun
)
SELECT
    urun,
    ciro,
    ROUND(ciro * 100.0 / SUM(ciro) OVER (), 1) AS ciro_payi_yuzde
FROM urun_ozet
ORDER BY ciro DESC;`,
        output: ` urun  | ciro | ciro_payi_yuzde
-------+------+-----------------
 Çay   |   50 |            62.5
 Kahve |   30 |            37.5`,
        result: "İlk blok (urun_ozet) ürün cirolarını toplar; ana sorgu ise pencere fonksiyonu (OVER ()) ile toplam ciro içindeki yüzde payını hesaplar.",
        tip: "PostgreSQL’de tam sayıyı tam sayıya bölmek ondalığı atar; yüzde hesaplarken 100.0 ile çarpmak ondalıklı sonucu korur.",
        question: "CTE tanımlamak için sorgunun en başında hangi anahtar sözcük kullanılır?",
        choices: ["GROUP", "JOIN", "WITH"],
        answer: 2,
        why: "CTE blokları WITH tablo_adi AS (...) yapısıyla başlar."
      }
    ]
  },
  {
    name: "KNIME",
    slug: "knime",
    description: "Kod yazmadan düğümlerle görsel veri akışı kurma",
    lessons: [
      {
        title: "Table Creator ile veri girişi ve tip tanımı",
        intro: "Boş bir iş akışına (workflow) Table Creator ekle. Sütun tiplerini doğru seçmek sonraki hesaplama ve filtreleme düğümlerinin düzgün çalışması için kritiktir.",
        templateLabel: "KNIME Şablonu · Veri Giriş Düğümü",
        code: `Düğüm: Table Creator
Sütun tipleri: urun (String) | adet (Integer) | fiyat (Integer)

urun    adet    fiyat
Çay        2       10
Kahve      1       30
Çay        3       10`,
        output: `3 satır × 3 sütunluk giriş tablosu hazır (Yeşil ışık: Executed).`,
        result: "Düğüm çalıştırıldığında altındaki trafik ışığı yeşile döner ve çıktı tablosunu inceleyebilirsin.",
        tip: "Sütun adı başlıklarına çift tıklayarak hem adını hem de String / Integer / Double veri tipini değiştirebilirsin.",
        question: "Adet sütunu hangi veri tipiyle toplama ve çarpma işlemine uygundur?",
        choices: ["String", "Integer", "Date"],
        answer: 1,
        why: "Integer tam sayıları sayısal değer olarak saklar."
      },
      {
        title: "Missing Value ile eksik veriyi yönetme",
        intro: "Dosyalardan gelen gerçek tablolarda boş hücreler (?) olarak görünür. Missing Value düğümü tüm veri tipine göre tek seferde veya sütun bazında temizlik kuralı tanımlamanı sağlar.",
        templateLabel: "KNIME Şablonu · Eksik Değer Temizliği",
        code: `Akış: Table Creator → Missing Value
Varsayılan kurallar (Default):
  Number (Integer/Double) → Median
  String                  → Most Frequent Value`,
        output: `Eksik (?) hücreler veri tipine göre medyan veya en sık değerle doldurulur.`,
        result: "Sayısal boşluklar medyana tamamlanırken metin boşlukları en sık görülen kategoriye atanır.",
        tip: "Column Settings sekmesinden kritik sütunlar için 'Remove Row' (satırı sil) gibi özel kurallar da verebilirsin.",
        question: "Aykırı değerlerin olduğu sayısal bir sütundaki boşluğu doldurmak için hangisi daha güvenli bir seçenektir?",
        choices: ["Median", "Remove Column", "Fixed String"],
        answer: 0,
        why: "Medyan uç değerlerden etkilenmediği için sayısal boşluklarda güvenli bir tercihtir."
      },
      {
        title: "Row Filter ile koşullu satır seçimi",
        intro: "Table Creator veya Missing Value çıkışını Row Filter girişine bağla. urun sütununda yalnızca Çay değerini içeren satırları tutacak şekilde ayarla ve çalıştır.",
        templateLabel: "KNIME Şablonu · Satır Filtresi",
        code: `Akış: Table Creator → Row Filter
Include rows by attribute value:
  Sütun: urun
  Değer: Çay`,
        output: `urun | adet | fiyat
Çay  |    2 |    10
Çay  |    3 |    10`,
        result: "Kahve satırı çıkar; adet değerleri 2 ve 3 olan iki satış kalır.",
        tip: "Bir değeri dahil etmek yerine dışlamak istersen 'Exclude rows by attribute value' seçeneğini işaretle.",
        question: "Filtrelemeden sonra kalan satırların adet toplamı kaçtır?",
        choices: ["2", "3", "5"],
        answer: 2,
        why: "Kalan iki satırın adetleri 2 + 3 = 5 eder."
      },
      {
        title: "Math Formula ile yeni sütun türetme",
        intro: "Tüm satışları kullanmak için Math Formula düğümünü doğrudan Table Creator çıkışına bağla. İki sayısal sütunu çarpıp sonucu tutar adlı yeni sütuna yaz.",
        templateLabel: "KNIME Şablonu · Matematiksel Formül",
        code: `Akış: Table Creator → Math Formula
İfade: $adet$ * $fiyat$
Append Column: tutar`,
        output: `urun  | adet | fiyat | tutar
Çay   |    2 |    10 |    20
Kahve |    1 |    30 |    30
Çay   |    3 |    10 |    30`,
        result: "Çıktıda mevcut sütunlara ek olarak 20, 30 ve 30 değerlerini görürsün.",
        tip: "Mevcut bir sütunu güncellemek istersen 'Append Column' yerine 'Replace Column' seçeneğini kullanabilirsin.",
        question: "Bu işlem kaç çıktı satırı üretir?",
        choices: ["1", "3", "4"],
        answer: 1,
        why: "İşlem her satıra bir değer ekler; satır sayısı değişmez."
      },
      {
        title: "GroupBy ile çoklu özet tablosu kurma",
        intro: "Math Formula çıkışına GroupBy düğümünü bağla. Gruplama sütununu ve birden fazla özet ölçüsünü aynı ekrandan tanımlayabilirsin.",
        templateLabel: "KNIME Şablonu · GroupBy Özeti",
        code: `Akış: Math Formula → GroupBy
Groups: urun
Manual Aggregation:
  adet  → Sum
  tutar → Sum
  urun  → Count`,
        output: `urun  | Sum(adet) | Sum(tutar) | Count(urun)
Çay   |         5 |         50 |           2
Kahve |         1 |         30 |           1`,
        result: "Çay için 5 adet ve 50 TL ciro; Kahve için 1 adet ve 30 TL ciro tek özet tabloda toplanır.",
        tip: "Sütun adlarının başına Sum(...) eklenmesini istemiyorsan 'Column Naming' ayarını 'Keep original name(s)' yapabilirsin.",
        question: "Groups kutusunu boş bırakıp tüm tutarları Sum ile toplarsan ne elde edersin?",
        choices: ["80 (genel toplam)", "50", "3"],
        answer: 0,
        why: "Grup seçilmediğinde tüm satırlar tek bir grup gibi toplanır ve genel toplam 80 bulunur."
      },
      {
        title: "Joiner ve Bar Chart ile görselleştirme",
        intro: "İki farklı tabloyu ortak bir sütun üzerinden birleştirmek için Joiner düğümünü, elde ettiğin özet sonucu sunmak içinse Bar Chart düğümünü akışın sonuna ekle.",
        templateLabel: "KNIME Şablonu · Birleştirme ve Grafik",
        code: `Akış: GroupBy + Kategori Tablosu → Joiner (Left Outer Join on urun)
      → Bar Chart (Category: urun | Occurrence/Value: Sum(tutar))`,
        output: `Kategori bilgisiyle zenginleştirilmiş özet tablo + etkileşimli sütun grafiği`,
        result: "Joiner düğümü SQL’deki JOIN ile aynı mantıkta çalışır; Bar Chart ise sonuçları anında görselleştirip görsel olarak dışa aktarmanı sağlar.",
        tip: "Bar Chart ayarlarında 'Interactive View' penceresini açarak grafiği PNG veya SVG olarak kaydedebilirsin.",
        question: "Sol tablodaki hiçbir kaydı kaybetmeden ikinci tablodan ek bilgi getirmek için Joiner modunda hangisi seçilmelidir?",
        choices: ["Inner Join", "Right Outer Join", "Left Outer Join"],
        answer: 2,
        why: "Left Outer Join üst (sol) giriş portundaki tüm satırları korur."
      }
    ]
  }
];
