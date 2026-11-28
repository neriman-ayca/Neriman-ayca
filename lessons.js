// Her ders aynı küçük satış veri kümesiyle bağımsız olarak kullanılabilir.
const courses = [
  {
    name: "Python",
    slug: "python",
    description: "pandas ile tablodan bulguya",
    lessons: [
      {
        title: "Bir tablo oluştur",
        intro: "Bir satır bir satışı, her sütun o satışın bir özelliğini temsil eder. pandas içindeki DataFrame, bu dikdörtgen tabloyu bellekte tutar. Aşağıdaki tabloyu sonraki Python örneklerinde de kullan.",
        templateLabel: "Python Şablonu · DataFrame Kurulumu",
        code: `import pandas as pd

df = pd.DataFrame({
    "urun": ["Çay", "Kahve", "Çay"],
    "adet": [2, 1, 3],
    "fiyat": [10, 30, 10]
})

print(df.shape)`,
        output: `(3, 3)`,
        result: "shape sırasıyla (satır, sütun) sayısını döndürür. Tabloda 3 satış satırı ve 3 sütun vardır.",
        question: "Tabloya bir satış daha eklersen shape ne olur?",
        choices: ["(3, 4)", "(4, 3)", "(4, 4)"],
        answer: 1,
        why: "Yeni satış bir satır ekler; üç sütun aynı kalır."
      },
      {
        title: "Satırları koşulla seç",
        intro: "Bir koşulu bütün sütuna uyguladığında her satır için True veya False elde edersin. loc yalnızca True olan satırları seçer.",
        templateLabel: "Python Şablonu · Koşullu Filtreleme",
        code: `secim = df["adet"] >= 2
print(df.loc[secim, ["urun", "adet"]])`,
        output: `  urun  adet
0  Çay     2
2  Çay     3`,
        result: "İlk ve üçüncü satır kalır. İki satırda da ürün Çay’dır.",
        question: "Koşulu adet > 2 yaparsan kaç satış kalır?",
        choices: ["0", "1", "2"],
        answer: 1,
        why: "Yalnızca 3 adetlik satış 2’den büyüktür."
      },
      {
        title: "Satış tutarını hesapla",
        intro: "Birim fiyat ile adedi aynı satırda çarparak yeni bir ölçü oluştur. pandas iki sütunu satır satır çarpar.",
        templateLabel: "Python Şablonu · Hesaplanan Sütun",
        code: `df["tutar"] = df["adet"] * df["fiyat"]

print(df["tutar"].tolist())
print("Toplam ciro:", df["tutar"].sum())`,
        output: `[20, 30, 30]
Toplam ciro: 80`,
        result: "Satır tutarları 20, 30 ve 30 TL; toplam ciro ise 80 TL olur.",
        question: "Kahve satışının adedi 2 olsaydı toplam ciro ne olurdu?",
        choices: ["90 TL", "100 TL", "110 TL"],
        answer: 2,
        why: "Bir kahve daha 30 TL ekler ve toplam 110 TL olur."
      },
      {
        title: "Ürünlere göre özetle",
        intro: "groupby aynı ürünü taşıyan satırları toplar. Ardından seçtiğin sütuna sum uygulayarak ürün başına satılan toplam adedi bulabilirsin.",
        templateLabel: "Python Şablonu · groupby Özeti",
        code: `ozet = (
    df.groupby("urun")["adet"]
    .sum()
    .sort_values(ascending=False)
)

print(ozet)`,
        output: `urun
Çay      5
Kahve    1
Name: adet, dtype: int64`,
        result: "Çay toplam 5, Kahve 1 adettir. Bu sonuç satış satırlarının sayısından farklıdır.",
        question: "Çay için sum() yerine count() kullansaydın sonuç ne olurdu?",
        choices: ["2", "3", "5"],
        answer: 0,
        why: "Çay iki satış satırında geçer; count dolu hücreleri sayar."
      }
    ]
  },
  {
    name: "SQL",
    slug: "sql",
    description: "PostgreSQL ile sorgulama",
    lessons: [
      {
        title: "Tablo kur ve sütun seç",
        intro: "SQL sorgusu hangi sütunları hangi tablodan okuyacağını söyler. PostgreSQL oturumunda aşağıdaki kurulum şablonunu bir kez çalıştır; sonraki SQL dersleri de aynı satis tablosunu kullanır.",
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
        question: "En küçük adedi en üstte görmek için ORDER BY ifadesinde ne kullanırsın?",
        choices: ["ORDER BY adet DESC", "ORDER BY adet ASC", "GROUP BY adet"],
        answer: 1,
        why: "ASC artan (küçükten büyüğe) sıralamayı belirtir."
      },
      {
        title: "GROUP BY ile ciro hesapla",
        intro: "Bir ürün birden fazla satırda yer alabilir. Satır düzeyinde adet * fiyat çarpımını hesaplayıp GROUP BY ile ürün bazında toplayabilirsin.",
        templateLabel: "SQL Şablonu · Gruplama ve Toplam (KPI)",
        code: `-- Ürün bazında toplam adet ve ciro özeti
SELECT
    urun,
    SUM(adet)         AS toplam_adet,
    SUM(adet * fiyat) AS ciro
FROM satis
GROUP BY urun
ORDER BY ciro DESC;`,
        output: ` urun  | toplam_adet | ciro
-------+-------------+------
 Çay   |           5 |   50
 Kahve |           1 |   30`,
        result: "Çay 50 TL ciro ile ilk sırada, Kahve 30 TL ile ikinci sıradadır. AS ile hesaplanan sütunlara anlaşılır adlar verilir.",
        question: "Bu sorguda COUNT(*) eklenseydi Çay için kaç döndürürdü?",
        choices: ["50", "5", "2"],
        answer: 2,
        why: "Çay için tabloda iki satış satırı vardır."
      },
      {
        title: "HAVING ile grupları filtrele",
        intro: "Bir ürünün toplam adedi ancak GROUP BY çalıştıktan sonra bilinir. Bu nedenle grup toplamlarına ait koşullar WHERE yerine HAVING içine yazılır.",
        templateLabel: "SQL Şablonu · Grup Koşulu (HAVING)",
        code: `-- Toplamda en az 3 adet satılan ürünleri getir
SELECT
    urun,
    SUM(adet) AS toplam_adet
FROM satis
GROUP BY urun
HAVING SUM(adet) >= 3;`,
        output: ` urun | toplam_adet
------+-------------
 Çay  |           5`,
        result: "Çay toplam 5 adetle koşulu geçer; Kahve toplam 1 adetle elenir.",
        question: "Tek tek satışlarda birim fiyatı filtrelemek için hangi ifade uygundur?",
        choices: ["HAVING", "WHERE", "ORDER BY"],
        answer: 1,
        why: "Satır başına fiyat koşulunu gruplamadan önce WHERE ile uygularsın."
      }
    ]
  },
  {
    name: "KNIME",
    slug: "knime",
    description: "Düğümlerle görsel analiz",
    lessons: [
      {
        title: "Table Creator ile veri gir",
        intro: "Boş bir iş akışına Table Creator ekle. urun sütununu String, adet ve fiyat sütunlarını Integer olarak oluştur ve üç satırı girip düğümü çalıştır.",
        templateLabel: "KNIME Şablonu · Veri Giriş Tablosu",
        code: `Düğüm: Table Creator
Sütun tipleri: urun (String) | adet (Integer) | fiyat (Integer)

urun    adet    fiyat
Çay        2       10
Kahve      1       30
Çay        3       10`,
        output: `3 satır × 3 sütunluk giriş tablosu hazır.`,
        result: "Çıktı tablosunda üç satır ve üç veri sütunu görmelisin.",
        question: "Adet hangi sütun tipiyle toplama işlemine uygundur?",
        choices: ["String", "Integer", "Date"],
        answer: 1,
        why: "Integer tam sayıları sayısal değer olarak saklar."
      },
      {
        title: "Row Filter ile satır seç",
        intro: "Table Creator çıkışını Row Filter girişine bağla. urun sütununda yalnızca Çay değerini içeren satırları tutacak şekilde ayarla ve çalıştır.",
        templateLabel: "KNIME Şablonu · Satır Filtresi",
        code: `Akış: Table Creator → Row Filter
Include rows by attribute value:
  Sütun: urun
  Değer: Çay`,
        output: `urun | adet | fiyat
Çay  |    2 |    10
Çay  |    3 |    10`,
        result: "Kahve satırı çıkar; adet değerleri 2 ve 3 olan iki satış kalır.",
        question: "Filtrelemeden sonra adet toplamı kaçtır?",
        choices: ["2", "3", "5"],
        answer: 2,
        why: "Kalan iki satırın adetleri 2 + 3 = 5 eder."
      },
      {
        title: "Math Formula ile sütun ekle",
        intro: "Tüm satışları kullanmak için Math Formula düğümünü doğrudan Table Creator çıkışına bağla. İki sayısal sütunu çarpıp sonucu yeni sütuna yaz.",
        templateLabel: "KNIME Şablonu · Formül Düğümü",
        code: `Akış: Table Creator → Math Formula
İfade: $adet$ * $fiyat$
Append Column: tutar`,
        output: `urun  | adet | fiyat | tutar
Çay   |    2 |    10 |    20
Kahve |    1 |    30 |    30
Çay   |    3 |    10 |    30`,
        result: "Çıktıda mevcut sütunlara ek olarak 20, 30 ve 30 değerlerini görürsün.",
        question: "Bu işlem kaç çıktı satırı üretir?",
        choices: ["1", "3", "4"],
        answer: 1,
        why: "İşlem her satıra bir değer ekler; satır sayısı değişmez."
      },
      {
        title: "GroupBy ile sonuçları birleştir",
        intro: "Math Formula çıkışına GroupBy bağla. Gruplama sütunu olarak urun seç; toplanacak sütun olarak tutar ve işlem olarak Sum kullan.",
        templateLabel: "KNIME Şablonu · GroupBy Düğümü",
        code: `Akış: Math Formula → GroupBy
Groups: urun
Manual Aggregation: tutar → Sum`,
        output: `urun  | Sum(tutar)
Çay   |         50
Kahve |         30`,
        result: "Çay için 50, Kahve için 30 elde edersin. Çıktı iki satırdır.",
        question: "Grup sütunu seçmeden tüm tutarları toplarsan ne elde edersin?",
        choices: ["80", "50", "3"],
        answer: 0,
        why: "Bütün satışlar tek bir grup gibi toplanır."
      }
    ]
  },
  {
    name: "R",
    slug: "r",
    description: "Veri çerçeveleri ve istatistik",
    lessons: [
      {
        title: "Veri çerçevesi kur",
        intro: "R’da data.frame eşit uzunluktaki sütunları bir tabloda bir araya getirir. Bu kodu bir kez çalıştır; diğer R dersleri satis tablosunu kullanır.",
        templateLabel: "R Şablonu · data.frame Kurulumu",
        code: `satis <- data.frame(
  urun  = c("Çay", "Kahve", "Çay"),
  adet  = c(2, 1, 3),
  fiyat = c(10, 30, 10)
)

dim(satis)
str(satis)`,
        output: `[1] 3 3
'data.frame':	3 obs. of  3 variables:
 $ urun : chr  "Çay" "Kahve" "Çay"
 $ adet : num  2 1 3
 $ fiyat: num  10 30 10`,
        result: "dim satır ve sütun sayısını, str ise sütunların tipini ve örnek değerlerini gösterir.",
        question: "Yalnızca satır sayısını hangi işlev verir?",
        choices: ["ncol(satis)", "nrow(satis)", "names(satis)"],
        answer: 1,
        why: "nrow satırları, ncol sütunları sayar."
      },
      {
        title: "Bir koşulu satırlara uygula",
        intro: "Köşeli parantezde virgülden önceki ifade satırları, sonraki ifade sütunları seçer. Virgülden sonrasını boş bırakınca tüm sütunlar korunur.",
        templateLabel: "R Şablonu · Koşullu Alt Küme",
        code: `cay <- satis[satis$urun == "Çay", ]
sum(cay$adet)`,
        output: `[1] 5`,
        result: "Seçilen iki çay satırında toplam 5 adet vardır.",
        question: "Yalnızca adet sütununu vektör olarak nasıl alırsın?",
        choices: ["satis$adet", "adet$satis", "nrow(satis)"],
        answer: 0,
        why: "$ işaretinden sonra tablonun sütun adı gelir."
      },
      {
        title: "Ortanca ile ortalamayı karşılaştır",
        intro: "Üç satışın birim fiyatları 10, 30 ve 10 TL. Ortalama bütün fiyatları kullanırken medyan sıralı dizinin ortasındaki değeri alır.",
        templateLabel: "R Şablonu · Ortalama ve Medyan",
        code: `round(mean(satis$fiyat), 2)
median(satis$fiyat)`,
        output: `[1] 16.67
[1] 10`,
        result: "Ortalama yaklaşık 16,67 TL, medyan 10 TL. Burada her satış satırının ağırlığı eşittir.",
        question: "30 TL olan fiyat 90 TL olursa medyan ne olur?",
        choices: ["10", "30", "90"],
        answer: 0,
        why: "Sıralı değerler 10, 10, 90 olur; ortadaki değer hâlâ 10’dur."
      },
      {
        title: "İlk grafiğini çiz",
        intro: "Önce ürün bazında toplam adedi hesapla. Sonra barplot ile her ürünün toplamını bir sütun olarak çiz. Eksen adını ölçtüğün büyüklüğe göre yaz.",
        templateLabel: "R Şablonu · tapply + barplot",
        code: `toplam <- tapply(satis$adet, satis$urun, sum)
barplot(
  toplam,
  ylab = "Satılan adet",
  main = "Ürüne göre satış"
)`,
        output: `Çay: 5 yüksekliğinde sütun · Kahve: 1 yüksekliğinde sütun`,
        result: "Çay sütunu 5, Kahve sütunu 1 yüksekliğindedir.",
        question: "Grafik hangi soruyu yanıtlıyor?",
        choices: [
          "Hangi ürün daha pahalı?",
          "Hangi ürün daha çok satıldı?",
          "Kaç müşteri geldi?"
        ],
        answer: 1,
        why: "Sütunlar ürün başına satılan toplam adedi gösterir."
      }
    ]
  }
];
