---
layout: post
title: "Karanlık Fabrikalardan Yazılım Üreten Karanlık Organizasyonlara"
subtitle: "Yapay zekâ, yazılım fabrikaları ve müşteri değeri üzerine"
date: 2026-12-14
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - software-factory
  - dark-factory
  - ai-agents
  - lean
  - software-economics
  - software-engineering
---

Son dönemde yapay zekâ destekli yazılım geliştirme dünyasında giderek daha fazla karşılaştığımız kavramlardan biri *software factory*, yani yazılım fabrikası. AI ajanlarının gereksinimleri analiz ettiği, kod yazdığı, testleri gerçekleştirdiği, hataları düzelttiği ve yazılımı kullanıma hazır hale getirdiği, büyük ölçüde otonom çalışan yazılım geliştirme ortamlarından bahsediyoruz. Bu yaklaşımın insanın kod yazma ve kod inceleme süreçlerinden tamamen çıkarıldığı örnekleri için ise *dark factory*, yani karanlık fabrika kavramı kullanılıyor.

Üretim sektöründe uzun yıllardır gündemde olan bir kavramın bugün yazılım dünyasında yeniden karşımıza çıkmasını oldukça ilginç buluyorum. Çünkü üretim sektörünün otomasyon yolculuğu boyunca edindiği deneyimlerin, bugün yazılım dünyasında yaşadığımız dönüşümü anlamlandırmamıza yardımcı olabileceğini düşünüyorum.

Ancak bu yazıda AI ajanlarının ne kadar iyi kod yazabildiklerini veya insan müdahalesi olmadan ne kadar karmaşık yazılımlar geliştirebildiklerini tartışmak istemiyorum. Bence üzerinde düşünmemiz gereken daha temel bir soru var: Yazılım fabrikaları gerçekten müşterileri için daha fazla değer üretebilen organizasyonlar mı, yoksa yıllardır yaptığımız işi çok daha hızlı ve çok daha düşük maliyetle yapmamızı sağlayan üretim sistemleri mi?

{::comment}end-of-excerpt{:/comment}

Bu iki durum ilk bakışta birbirinin doğal sonucu gibi görünüyor. Ancak üretim sektörünün geçmişine baktığımızda aralarındaki ilişkinin o kadar da basit olmadığını görüyoruz.

## Yazılım Fabrikası Aslında Yeni Bir Kavram Değil

Yazılım fabrikası kavramının ortaya çıkışı yapay zekâdan çok daha eskiye dayanıyor. 1960'lı yılların sonunda yazılım üretimini daha sistematik, öngörülebilir ve tekrarlanabilir bir faaliyet haline getirmek amacıyla çeşitli yaklaşımlar geliştirilmeye başlanmıştı.

Japonya'da Hitachi, 1969 yılında Software Works adını verdiği bir organizasyon kurarak yazılım geliştirme faaliyetlerini fabrika benzeri bir organizasyon modeli içerisinde yönetmeye başladı. Michael A. Cusumano'nun 1991 yılında yayımlanan *Japan's Software Factories* kitabı, Japon şirketlerinin bu alandaki deneyimlerini oldukça kapsamlı biçimde ele alıyor [1].

O dönemde yazılım fabrikası yaklaşımının temelinde geliştirme yöntemlerinin standardizasyonu, yazılım bileşenlerinin yeniden kullanımı, ortak araçların geliştirilmesi, kalite kontrol süreçleri ve disiplinli proje yönetimi bulunuyordu. Amaç, her yazılım projesini kendine özgü yöntemlerle yürütülen bir mühendislik faaliyeti olmaktan çıkarıp daha sistematik bir üretim modeline yaklaştırmaktı.

Bugün kullandığımız framework'ler, kod üretim araçları, yazılım ürün aileleri, CI/CD sistemleri ve *internal developer platform*'lar da farklı açılardan bu arayışın devamı olarak değerlendirilebilir.

Yapay zekâ ile birlikte değişen şey, üretim sürecinde standardize etmeye ve otomatikleştirmeye çalıştığımız faaliyetlerin kapsamı. Daha önce yazılım geliştiricilerin gerçekleştirdiği faaliyetleri kolaylaştıran ve destekleyen sistemler oluştururken bugün bu faaliyetlerin önemli bir bölümünü doğrudan gerçekleştirebilen sistemler geliştiriyoruz.

![Hitachi Software Works'ten AI ajanlarıyla çalışan karanlık yazılım fabrikalarına]({{ root.url }}/media/karanlik-fabrikalar/01-yazilim-fabrikasi-zaman-cizelgesi.svg)

Dolayısıyla yazılım üretimini endüstriyel bir faaliyet haline getirme arayışımızın yaklaşık altmış yıllık bir geçmişi olduğunu hatırlamakta fayda var.

## Üretim Sektörünün Karanlık Fabrika Deneyimi

Üretim sektöründe *dark factory* veya *lights-out manufacturing* olarak adlandırılan yaklaşım, üretim faaliyetlerinin fiziksel olarak insan bulunmasına ihtiyaç duyulmadan gerçekleştirilebilmesini ifade ediyor. Üretim hattında çalışan robotların, CNC tezgâhlarının, otomatik taşıma sistemlerinin ve kalite kontrol sistemlerinin aydınlatmaya ihtiyaç duymaması kavramın ortaya çıkış gerekçesini oluşturuyor.

Japon robot üreticisi FANUC'un üretim tesisleri bu yaklaşımın bilinen örneklerinden biri. FANUC, robotik üretim hücreleri sayesinde bazı talaşlı imalat operasyonlarını geceleri ve hafta sonları uzun süre insan müdahalesi olmadan gerçekleştirebildiğini belirtiyor. Bununla birlikte aynı şirketin farklı üretim süreçlerinde insanların ve robotların birlikte çalıştığı modeller de bulunuyor [2].

Karanlık fabrika oluşturmak, dışarıdan bakıldığında üretim hattına yeterli sayıda robot yerleştirmekle çözülebilecek bir mühendislik problemi gibi görünebilir. Ancak üretimin otomatikleştirilmesi, üretim faaliyetlerinin kendisinden çok daha geniş bir sistemin yönetilmesini gerektiriyor.

Hammadde tedariği, üretim planlama, ürün reçeteleri, kalite kriterleri, ekipman bakımı, malzeme akışı, izlenebilirlik, değişen müşteri talepleri ve istisnai durumların yönetimi bu sistemin parçaları. İnsanların üretim hattından çıkarılması, bütün bu faaliyetlerin ortadan kalkması anlamına gelmiyor.

Aksine, üretim hattında insanların deneyimlerine dayanarak çözdüğü pek çok problemin önceden tanımlanması ve sistematik olarak yönetilebilir hale getirilmesi gerekiyor.

2018 yılında Tesla'nın Model 3 üretimini artırmaya çalışırken yaşadığı problemler bu açıdan ilginç bir örnek. Elon Musk o dönemde aşırı otomasyonun bir hata olduğunu kabul etmiş, şirket bazı üretim süreçlerindeki otomasyon yaklaşımını yeniden değerlendirmek zorunda kalmıştı [3].

Buradan otomasyonun yanlış bir yatırım olduğu sonucunu çıkarmak elbette doğru olmaz. Ancak bir üretim sürecini teknik olarak otomatikleştirebiliyor olmamız, o süreci otomatikleştirmenin her koşulda ekonomik ve operasyonel açıdan doğru bir karar olduğu anlamına gelmiyor.

## Yapay Zekâ Çağının Karanlık Yazılım Fabrikaları

Dan Shapiro, 23 Ocak 2026 tarihinde yayımladığı *The Five Levels: from Spicy Autocomplete to the Dark Factory* başlıklı yazısında AI destekli yazılım geliştirmeyi farklı otonomi seviyeleri üzerinden ele alıyor. En üst seviyede ise verilen spesifikasyonları yazılıma dönüştüren, geliştiricinin kodla doğrudan etkileşime girmediği bir üretim sistemi tarif ediyor [4].

StrongDM'in 6 Şubat 2026 tarihinde yayımladığı yazılım fabrikası yaklaşımı bu modelin somut örneklerinden biri. StrongDM ekibi, insanların kod yazmadığı ve üretilen kodu incelemediği bir geliştirme modeli oluşturmuş. İnsanlar spesifikasyonları ve doğrulama senaryolarını hazırlarken ajanlar yazılımı geliştiriyor, çalıştırıyor ve beklenen davranışları sağlayana kadar gerekli değişiklikleri gerçekleştiriyor [5].

OpenAI'ın 11 Şubat 2026 tarihinde yayımladığı *harness engineering* deneyimi de benzer bir dönüşüme işaret ediyor. Şirket, elle yazılmış kod kullanmadan bir yazılım ürününün dahili beta sürümünü geliştirdiğini ve geleneksel geliştirme yaklaşımına göre önemli bir zaman avantajı elde ettiğini belirtiyor. Mühendislerin sorumluluğu kod yazmaktan ziyade ajanların çalışabileceği ortamı, mimari kuralları ve geri bildirim mekanizmalarını oluşturmaya doğru kayıyor [6].

Bu çalışmaların yazılım mühendisliği açısından oldukça önemli olduğunu düşünüyorum. Özellikle mimari kararların kayıt altına alınması, spesifikasyonların oluşturulması, test otomasyonu, dokümantasyon ve mühendislik standartlarının uygulanması gibi uzun yıllardır yeterince disiplinli biçimde gerçekleştiremediğimiz faaliyetler, yazılım fabrikalarının çalışabilmesi için önemli ön koşullar haline geliyor.

Bir bakıma yapay zekâ, yıllardır teorik olarak doğru olduğunu bildiğimiz yazılım mühendisliği pratiklerini uygulamamız için yeni bir ekonomik gerekçe oluşturuyor.

Ancak bu çalışmaların ortaya koyduğu yazılım üretim kapasitesi ile bu kapasitenin müşteriler açısından yarattığı ekonomik değeri birbirinden ayırmak gerektiğini düşünüyorum. Bir ürünün onda bir sürede geliştirilebilmesi önemli bir kazanım. Fakat bu bilgi tek başına ürünün müşterisinin problemini ne ölçüde çözdüğünü veya müşterinin elde ettiği değerin ne kadar arttığını söylemiyor.

## Üretim Kapasitesi ile Müşteri Değeri Arasındaki Fark

Üretim sektöründe faaliyet gösteren bir işletmenin saatte 100 birim ürün üretebilen bir üretim hattına sahip olduğunu düşünelim. Yapılan otomasyon yatırımı sonucunda aynı üretim hattının saatte 500 birim ürün üretebilir hale geldiğini varsayalım.

Eğer bu işletmenin ürünlerine olan talep aynı oranda artmıyorsa veya üretilen ürünler müşterilerin beklentilerini karşılamıyorsa üretim kapasitesindeki beş katlık artışın ekonomik karşılığı ne olacaktır?

İşletme birim üretim maliyetlerini düşürebilir, daha kısa teslim süreleri sunabilir veya yeni pazarlara girebilir. Bunların hepsi önemli kazanımlar. Ancak kapasite artışını doğru yönetemediğinde stok maliyetleri, atıl kapasite, finansman ihtiyacı ve başka operasyonel problemlerle de karşılaşabilir.

Yalın üretim yaklaşımının merkezinde tam olarak bu ayrım bulunuyor. Lean Enterprise Institute, yalın düşüncenin başlangıç noktası olarak müşterinin hangi problemi çözmeye çalıştığının anlaşılmasını gösteriyor. Aşırı üretim ise ortadan kaldırılması gereken temel israf türlerinden biri olarak değerlendiriliyor [7].

Yazılım dünyasında fiziksel ürünlerdeki gibi depolarda bekleyen stoklarımız olmadığı için bu problemin bizim açımızdan geçerli olmadığını düşünebiliriz. Ancak kullanılmayan özellikler, müşteriye ulaşmamış geliştirmeler, gereksiz entegrasyonlar, hiç kullanılmayan uygulamalar ve sürekli genişleyen yazılım portföyleri farklı biçimlerde karşımıza çıkan stoklar olarak değerlendirilebilir.

Üstelik bir yazılım özelliğinin kullanılmıyor olması, o özelliğin maliyetinin ortadan kalktığı anlamına gelmiyor. Özelliğin kodu sistemde bulunmaya devam ediyor, güvenlik açıkları açısından takip edilmesi gerekiyor, diğer özelliklerle etkileşimleri test kapsamını genişletiyor ve gelecekte yapılacak mimari değişiklikleri etkileyebiliyor.

Dolayısıyla yazılım fabrikalarının üretim kapasitesi arttıkça yazılım dünyasındaki aşırı üretim probleminin de büyümesi oldukça olası.

## Yazılım Üretiminde Yeni Darboğaz Nerede?

Üretim yönetiminde bir sistemin toplam performansı ile sistemi oluşturan tekil operasyonların performansının aynı şey olmadığını biliyoruz. Bir üretim hattındaki tezgâhlardan birinin hızını iki katına çıkarmak, üretim hattının toplam kapasitesini iki katına çıkarmayabilir. Hatta sonraki operasyonlar bu üretim hızına yetişemiyorsa süreç içerisinde yeni problemler oluşturabilir.

Yazılım geliştirme açısından da benzer bir durumla karşı karşıya olduğumuzu düşünüyorum.

Geleneksel yazılım organizasyonlarında yazılım geliştirme kapasitesi önemli bir darboğazdı. Ürün yöneticileri ve iş birimleri gerçekleştirmek istedikleri değişiklikleri önceliklendirmek, sınırlı mühendislik kapasitesini farklı ihtiyaçlar arasında paylaştırmak zorundaydı.

AI destekli yazılım fabrikaları bu darboğazı önemli ölçüde gevşetebilir. Ancak yazılımın müşteriye ulaşması ve müşteri için değer üretmesi açısından başka darboğazlarımız da var.

Müşterinin gerçek ihtiyacının anlaşılması, iş süreçlerinin analiz edilmesi, gereksinimler arasındaki çelişkilerin çözümlenmesi, organizasyonel değişikliklerin yönetilmesi, kullanıcıların eğitilmesi ve geliştirilen yazılımın operasyonel süreçlere dahil edilmesi bunlardan bazıları.

Örneğin bir üretim tesisinde kalite yönetimi süreçlerini destekleyen bir uygulamanın geliştirilmesi geçmişte üç ay sürerken bugün bir hafta içerisinde gerçekleştirilebiliyor olabilir. Ancak tesisin kalite süreçlerinin anlaşılması, ölçüm yöntemlerinin doğrulanması, operatörlerin uygulamayı benimsemesi ve elde edilen verilerin karar alma süreçlerine dahil edilmesi hâlâ aylar sürebilir.

![Geliştirme süresindeki iyileşme ile müşterinin değere ulaşma süresi arasındaki fark]({{ root.url }}/media/karanlik-fabrikalar/02-kapasite-ve-deger-darbogaz.svg)

Bu durumda yazılım geliştirme süresindeki dramatik iyileşme, müşterinin değer elde etmeye başladığı süreyi aynı oranda kısaltmayacaktır.

Bence önümüzdeki dönemde yazılım organizasyonlarının önemli yönetim problemlerinden biri, yazılım üretme kapasitesinin artırılmasından ziyade bu kapasitenin ortaya çıkardığı yeni darboğazların yönetilmesi olacak.

## Bir Ürünü Üretmek ile Bir Ürünü Tasarlamak Aynı Şey Değil

Karanlık fabrikalar ile yazılım fabrikaları arasında bence önemli bir yapısal fark bulunuyor.

Geleneksel bir üretim fabrikasında çoğunlukla belirli özellikleri, malzemeleri, toleransları ve üretim yöntemleri tanımlanmış ürünlerin fiziksel örnekleri üretiliyor. Fabrikanın otomatikleştirilmesi, önemli ölçüde tanımlanmış bir ürünün tekrarlanabilir biçimde üretilmesine yönelik bir faaliyet.

Yazılımda ise aynı ürünün yeni bir kopyasını üretmenin maliyeti zaten oldukça düşük. Yazılım fabrikasında otomatikleştirmeye çalıştığımız faaliyet, mevcut bir ürünün kopyalarını üretmekten ziyade ürünün kendisini ve ürünün yeni versiyonlarını tasarlamak ve geliştirmek.

Başka bir ifadeyle yazılım fabrikaları, geleneksel üretim fabrikalarından farklı olarak ürün geliştirme ve mühendislik faaliyetlerini de üretim sürecinin içerisine alıyor.

Bu ayrım önemli, çünkü yazılım geliştirme sürecinde gereksinimler çoğu zaman üretim başlamadan önce bütün ayrıntılarıyla bilinmiyor. Müşteri, ihtiyaç duyduğu şeyin tam olarak ne olduğunu geliştirilen yazılımı kullanmaya başladıktan sonra anlayabiliyor. Bazı gereksinimler geçerliliğini kaybederken daha önce öngörülmemiş yeni ihtiyaçlar ortaya çıkabiliyor.

Dolayısıyla yazılım geliştirme süreci aynı zamanda bir keşif ve öğrenme süreci.

Bir yazılım fabrikasının kendisine verilen spesifikasyona uygun yazılım üretebilmesi önemli bir teknik yetenek. Ancak yanlış, eksik veya geçerliliğini kaybetmiş bir spesifikasyona tamamen uygun çalışan bir yazılım üretmek de mümkün.

Bu nedenle yazılım fabrikalarında yalnızca spesifikasyonların yazılıma dönüştürülmesi değil, spesifikasyonların hangi bilgilerden hareketle oluşturulduğu ve elde edilen sonuçlar doğrultusunda nasıl güncellendiği de önemli.

## Yazılım Fabrikalarında Jidoka ve Just-in-Time

Toyota Üretim Sistemi'nin iki temel prensibi olan Jidoka ve Just-in-Time kavramlarının bugün yazılım fabrikaları açısından yeniden değerlendirilmesinin faydalı olacağını düşünüyorum [8].

Jidoka, en basit ifadeyle üretim sırasında anormal bir durum ortaya çıktığında üretimin durdurulabilmesini ve problemin kaynağında çözülebilmesini ifade ediyor. Amaç, hatalı ürünlerin üretim hattının sonraki aşamalarına ulaşmasını engellemek ve kaliteyi üretim sürecinin bir parçası haline getirmek.

Yazılım fabrikalarında bunun teknik karşılıklarını büyük ölçüde oluşturmaya başladığımızı söyleyebiliriz. Otomatik testler, mimari kurallar, statik kod analizleri, güvenlik kontrolleri, değerlendirme senaryoları ve CI/CD süreçleri belirli problemlerin tespit edilmesini ve geliştirme sürecinin durdurulmasını sağlayabiliyor.

Ancak Jidoka prensibini yalnızca teknik kalite açısından değerlendirmemek gerekiyor. Bir AI ajanının gereksinimlerdeki çelişkiyi fark ettiğinde, yeterli iş bilgisine sahip olmadığında veya bir değişikliğin müşteri açısından yaratacağı sonuçları değerlendiremediğinde ne yapacağı da bu kapsamda ele alınabilir.

Yazılım fabrikasının eksik bilgileri kendi varsayımlarıyla tamamlayarak üretime devam etmesi yerine, gerektiğinde durması ve ilgili kişilerden bilgi talep etmesi önemli bir organizasyonel yetenek haline gelebilir.

Just-in-Time ise ihtiyaç duyulan ürünün, ihtiyaç duyulan zamanda ve ihtiyaç duyulan miktarda üretilmesi prensibine dayanıyor. Yazılım dünyasındaki karşılığını müşterinin gerçek ihtiyaçlarıyla ilişkilendirilmiş geliştirme faaliyetleri olarak düşünebiliriz.

Bugün yazılım fabrikalarının sürekli çalışabilmesi, aynı anda onlarca ajanı farklı işler üzerinde görevlendirebilmemiz veya geceleri yüzlerce geliştirme gerçekleştirebilmemiz teknik açıdan oldukça etkileyici. Ancak bütün bu kapasiteyi kullanmak zorunda olduğumuzu düşünmeye başladığımız noktada üretim sektörünün uzun yıllardır mücadele ettiği bir yönetim problemine geri dönmüş oluyoruz.

Bir yazılım fabrikasının boşta kalan kapasitesi, her zaman kullanılmayan bir fırsat anlamına gelmeyebilir. Bazı durumlarda yeni bir özellik geliştirmeden önce müşteriden geri bildirim almak, mevcut özelliklerin kullanımını gözlemlemek veya daha önce ortaya koyduğumuz varsayımları doğrulamak ekonomik açıdan çok daha anlamlı olabilir.

![Yazılım fabrikasında Jidoka ve Just-in-Time prensipleri]({{ root.url }}/media/karanlik-fabrikalar/03-jidoka-ve-jit.svg)

## Yazılım Fabrikasından Feature Factory'ye

Ürün yönetimi dünyasında uzun süredir kullanılan *feature factory* kavramı, başarısı müşteriler için yarattığı değerle değil, geliştirdiği ve yayımladığı özelliklerin sayısıyla ölçülen organizasyonları tarif etmek için kullanılıyor.

AI destekli yazılım fabrikalarının bu problemi daha da büyütme ihtimali var.

Geçmişte mühendislik kapasitesinin sınırlı olması, istemeden de olsa organizasyonları belirli ölçüde seçici davranmaya zorluyordu. Her müşteri talebinin karşılanması, her satış fırsatı için yeni bir özellik geliştirilmesi veya her iş biriminin kendi uygulamasına sahip olması ekonomik açıdan mümkün değildi.

Yazılım üretiminin maliyeti düştükçe bu doğal kısıt zayıflıyor.

Daha önce yayımladığım *Yazılımın Kalıcı Olması Gerekiyor mu?* başlıklı yazımda yazılım kıtlığından yazılım bolluğuna geçişin ekonomik sonuçlarını ele almıştım. Yazılım üretiminin ucuzlaması, daha önce ekonomik bulunmayan pek çok iş ihtiyacının yazılımla karşılanabilmesini sağlayabilir [9].

Bu önemli bir fırsat. Ancak yazılım üretmenin ucuzlaması nedeniyle karşılamaya başladığımız her ihtiyacın gerçek bir iş problemi olması veya bu ihtiyaç için geliştirilen yazılımın organizasyona ekonomik değer sağlaması gerekmiyor.

DORA'nın 2025 yılında yayımladığı AI destekli yazılım geliştirme araştırmasının sonuçları da bu açıdan dikkat çekici. Araştırma, AI'ın organizasyonların mevcut güçlü ve zayıf yönlerinin etkisini artırdığını ortaya koyuyor. Kullanıcı odaklı organizasyonlarda AI daha yüksek performansa katkı sağlayabilirken, kullanıcı odağı zayıf, çıktı odaklı organizasyonlarda düşük değerli yazılım üretimini hızlandırabiliyor [10].

Dolayısıyla müşteri değeri üretmekte zorlanan bir yazılım organizasyonuna yazılım fabrikası kazandırmak, bazı durumlarda o organizasyonun problemlerini çözmek yerine daha hızlı büyümelerine neden olabilir.

## Yazılım Fabrikalarının Ekonomik Başarısını Nasıl Ölçeceğiz?

Yazılım fabrikalarıyla ilgili paylaşımlarda sıklıkla kaç satır kod üretildiği, kaç pull request'in tamamlandığı, kaç ajanın eş zamanlı çalıştığı, kaç token tüketildiği veya belirli bir uygulamanın ne kadar kısa sürede geliştirildiği gibi metriklerle karşılaşıyoruz.

Bu metrikler yazılım fabrikasının operasyonel performansını anlamak açısından faydalı olabilir. Ancak bunların hiçbiri doğrudan müşteri değeri ölçümü değil.

Üretim sektöründe de ekipmanların kapasite kullanım oranları, çevrim süreleri ve OEE (*Overall Equipment Effectiveness*, toplam ekipman etkinliği) gibi göstergeler önemli. Fakat yüksek OEE değerine sahip bir fabrikanın mutlaka yüksek kârlılığa sahip olması veya müşterilerine rakiplerinden daha fazla değer sunması gerekmiyor.

Yazılım fabrikalarının performansını değerlendirirken benzer bir ayrım yapmamız gerekiyor. Geliştirme maliyetleri, teslim süreleri ve yazılım kalitesi gibi göstergelerin yanında geliştirilen yazılımın müşteri tarafında hangi sonuçları ortaya çıkardığını da ölçebilmeliyiz.

Bir MES uygulaması açısından müşterinin plansız duruş sürelerinin azalması, üretim kayıplarının düşmesi veya üretim planına uyum oranının artması anlamlı göstergeler olabilir. Bir CRM uygulaması açısından satış fırsatlarının dönüşüm oranları, müşteri kayıpları veya satış ekiplerinin operasyonel yükleri daha önemli olabilir.

![Yazılım fabrikasının operasyonel metrikleri ve müşteri tarafındaki sonuçlar]({{ root.url }}/media/karanlik-fabrikalar/04-uretim-metrikleri-ve-musteri-degeri.svg)

Elbette bütün yazılım özelliklerinin yarattığı değeri doğrudan finansal göstergelerle ilişkilendirmek her zaman mümkün olmayacaktır. Güvenlik, mevzuata uyum, operasyonel dayanıklılık ve gelecekteki geliştirmelerin kolaylaştırılması gibi konuların da ekonomik bir karşılığı var.

Ancak yazılım fabrikalarının başarısını yalnızca üretim kapasitesi üzerinden değerlendirdiğimiz sürece organizasyonun daha fazla değer üretip üretmediğini değil, daha fazla yazılım üretip üretmediğini ölçmüş olacağız.

## Yazılım Üreten Karanlık Organizasyonlar

Karanlık fabrika metaforunun yazılım dünyasında beni düşündüren başka bir boyutu daha var. Fiziksel bir fabrikanın karanlık olması ile bir yazılım organizasyonunun karanlık olması aynı anlama gelmek zorunda değil.

Bir üretim tesisinde ışıkların kapalı olması, üretimin görünürlüğünü kaybettiğimiz anlamına gelmiyor. Tam tersine bu tesislerde ekipmanların durumu, üretim parametreleri, kalite sonuçları ve operasyonel problemler çoğu zaman kapsamlı dijital sistemler üzerinden izleniyor.

Yazılım fabrikalarında da insanların kod yazmaması veya kodun tamamını incelememesi tek başına önemli bir problem olmayabilir. Ancak organizasyonun hangi yazılımı neden geliştirdiğini, hangi varsayımlara dayanarak kararlar aldığını, ortaya çıkan sistemin nasıl davrandığını ve müşterinin bu sistemden nasıl bir değer elde ettiğini açıklayamaması çok daha önemli bir problem.

Daha önce *Frankenstein Yazılımlar* başlıklı yazımda yazılım üretme kapasitemiz ile ürettiğimiz yazılımları anlama ve yönetme kapasitemiz arasındaki farkı bilgi borcu kavramı üzerinden ele almıştım [11].

Yazılım fabrikaları açısından bu problemin yalnızca teknik değil, organizasyonel bir boyutu da var. Mimari kararların, iş kurallarının ve teknik bağımlılıkların kayıt altına alınması kadar müşteri ihtiyaçlarının, ürün kararlarının ve bu kararların arkasındaki gerekçelerin de korunması gerekiyor.

Çünkü bir yazılım organizasyonunun yıllar içerisinde oluşturduğu en önemli varlıklardan biri, hangi yazılımları geliştirebildiğinden ziyade müşterileri ve müşterilerinin iş problemleri hakkında edindiği bilgi olabilir.

AI ajanlarının bu bilgiyi kullanabilmesi ve yeni deneyimlerden elde edilen bilgilerin organizasyonun kurumsal hafızasına dahil edilebilmesi, yazılım fabrikalarının uzun vadeli başarısı açısından önemli bir gereksinim haline geliyor. Bu konuyu *Mücevherler Sizde Kalsın* başlıklı yazımda kurumsal bağlamın sahiplenilmesi açısından da ele almıştım [12].

Bu mekanizmaları oluşturamadığımızda karanlık yazılım fabrikaları yerine yazılım üreten karanlık organizasyonlar oluşturma riskiyle karşı karşıya kalabiliriz.

## Sonuç

Yazılım fabrikalarının önümüzdeki yıllarda yazılım geliştirme ekonomisini önemli ölçüde değiştireceğini düşünüyorum. Daha önce ekonomik açıdan mümkün olmayan yazılımların geliştirilebilmesi, müşteriye özel çözümlerin yaygınlaşması, yeni ürün fikirlerinin daha düşük maliyetle doğrulanabilmesi ve yazılımın değişen iş ihtiyaçlarına daha hızlı adapte edilebilmesi önemli fırsatlar.

Ancak üretim sektörünün otomasyon ve yalın üretim alanlarında uzun yıllar içerisinde edindiği deneyimleri göz ardı etmememiz gerektiğini de düşünüyorum.

Yazılım üretim kapasitesinin artırılması ile müşteri değerinin artırılması arasında doğrudan ve her koşulda geçerli bir ilişki bulunmuyor. Üretim kapasitesi arttıkça müşterinin gerçek problemlerinin anlaşılması, doğru ürün kararlarının alınması, kurumsal bilginin yönetilmesi ve elde edilen sonuçların ölçülmesi daha kritik hale geliyor.

Belki de yapay zekâ çağında yazılım organizasyonlarının rekabet avantajını belirleyecek şey, en gelişmiş yazılım fabrikasına sahip olmaları değil, bu fabrikayı hangi amaçlarla ve ne zaman çalıştırmaları gerektiğini rakiplerinden daha iyi bilmeleri olacak.

Yazılım üretmenin giderek ucuzladığı bir dünyada hangi yazılımların geliştirilmemesi gerektiğini bilmek de önemli bir ekonomik değer taşıyabilir. Üretim sektörünün uzun yıllardır üzerinde çalıştığı bu yönetim problemini yazılım dünyasında sıfırdan yeniden keşfetmek zorunda olmadığımızı düşünüyorum.

## Kaynaklar

1. Michael A. Cusumano, Oxford University Press, 1991: [*Japan's Software Factories: A Challenge to U.S. Management*](https://academic.oup.com/book/52424)
2. FANUC: [*Introduction of Factories*](https://www.fanuc.co.jp/en/profile/production/factory1.html)
3. MIT Technology Review, 17 Nisan 2018: [*Tesla shuts down Model 3 production to "improve automation"*](https://www.technologyreview.com/2018/04/17/67012/tesla-shuts-down-model-3-production-to-improve-automation/)
4. Dan Shapiro, 23 Ocak 2026: [*The Five Levels: from Spicy Autocomplete to the Dark Factory*](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
5. StrongDM, 6 Şubat 2026: [*Software Factories And The Agentic Moment*](https://factory.strongdm.ai/)
6. OpenAI, 11 Şubat 2026: [*Harness engineering: leveraging Codex in an agent-first world*](https://openai.com/index/harness-engineering/)
7. Lean Enterprise Institute: [*What is Lean?*](https://www.lean.org/explore-lean/what-is-lean/) ve [*Lean Operations*](https://www.lean.org/explore-lean/operations/)
8. Toyota: [*Toyota Production System*](https://global.toyota/en/company/vision-and-philosophy/production-system/)
9. Ali Özgür, Ekim 2026: [Yazılımın Kalıcı Olması Gerekiyor mu?]({% post_url 2026-10-20-ai-disposable-software %})
10. DORA, 2025: [*State of AI-assisted Software Development 2025*](https://dora.dev/research/2025/dora-report/) ve [*User-centric focus*](https://dora.dev/capabilities/user-centric-focus/)
11. Ali Özgür, Ekim 2026: [Frankenstein Yazılımlar: Yapay Zekâ ile Üretebildiğimiz Ama Anlayamadığımız Sistemler]({% post_url 2026-10-03-ai-frankenstein-software %})
12. Ali Özgür, Aralık 2026: [Mücevherler Sizde Kalsın: Modeli Kiralayın, Bağlamı Sahiplenin]({% post_url 2026-12-07-ai-isletim-sistemi-mucevherler-sizde-kalsin %})

---

{% include share_twitter_tr.html %}

---
