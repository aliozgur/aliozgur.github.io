---
layout: post
title: "Mücevherler Sizde Kalsın: Modeli Kiralayın, Bağlamı Sahiplenin"
subtitle: "McKinsey'in \"AI işletim sistemi\" önerisi üzerine: Yapay zekâ çağında kurumların asıl rekabet avantajı neden modeller değil, kendi bağlamları?"
date: 2026-12-07
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - enterprise-ai
  - ontology
  - knowledge-graph
  - ai-strategy
  - vendor-lock-in
---

McKinsey'in 2026 yapay zekâ araştırmasında dikkat çekici bir tablo var: Büyük şirketlerde çalışan katılımcıların yüzde 40'ı AI ajanlarını pilot projelerin ötesine taşıyıp yaygın olarak kullandıklarını söylüyor. Ancak AI'dan elde edilen kazancın faaliyet kârının (EBIT) en az yüzde 5'ine ulaştığını söyleyenlerin oranı sadece yüzde 6 ve bu oran bir önceki yıla göre neredeyse hiç değişmemiş [1].

Yani kurumlar AI'ı kullanıyor ama AI kurumların çalışma şeklini henüz değiştirmiyor. McKinsey'in 13 Ekim 2026'da yayımladığı "The AI operating system: A new way for CEOs to run the enterprise" başlıklı makale bu açığı kapatmak için bir öneri ortaya koyuyor: kurumun "ikinci beyni" olarak çalışan bir AI işletim sistemi (AI OS) [2].

{::comment}end-of-excerpt{:/comment}

Makalenin büyük bölümü bu işletim sisteminin şirketlerin yönetilme biçimini nasıl değiştireceğine ayrılmış. Ancak bana göre makalenin en önemli cümlesi stratejik öncelikler arasında geçen kısa bir kural: **Bağlamı sahiplenin; teknolojiyi kiralayın ya da değiştirin.** Makaledeki örneklerden birinde bir üretici firma aynı ilkeyi daha çarpıcı bir şekilde ifade ediyor: *"own the crown jewels"*, yani taç mücevherleri sizde kalsın.

Bu yazıda McKinsey'in önerisini kısaca özetledikten sonra bu "mücevherlerin" neler olduğu, kurumların onları farkında olmadan nasıl kaybettiği ve nasıl sahiplenebileceği üzerinde durmak istiyorum. Makaleye eleştirel baktığım birkaç noktayı ve Türkiye'deki kurumlar açısından bazı gözlemlerimi de paylaşacağım.

## AI İşletim Sistemi Nedir?

McKinsey AI OS'u sürekli çalışan bir yönetim katmanı olarak tanımlıyor. Bu katman kurumsal bağlamı (veriye anlam kazandıran bilgiyi) yönetiyor, farklı birimlerden gelen bilgiyi birlikte değerlendiriyor, kararlar öneriyor ya da uyguluyor ve sonuçlardan öğreniyor. Geçmişi raporlayan bir yönetici paneli değil; şu anda ne olduğunu ve ne olabileceğini gösteren, insanların ve ajanların birlikte çalıştığı bir kokpit.

Makale bunu bir sigorta şirketi senaryosuyla anlatıyor. Kısaca özetlemek gerekirse: Genel müdür birkaç ülkedeki düzenleyici kurumların bazı bireysel sigorta ürünlerinde kâr marjlarına üst sınır getirmeyi planladığını öğreniyor. AI OS dakikalar içinde taslak düzenlemeleri okuyup ürün kataloğuyla eşleştiriyor ve yedi ülkede yaklaşık 140 ürünün etkilendiğini tespit ediyor. Ancak sistemin kendi başına çözemediği bir sorun var: Her düzenleyici kurum "marj" kavramını farklı tanımlıyor. Ülke yöneticileri bu tanımları şirketin fiyatlama, finans ve komisyon sistemlerindeki marj tanımlarıyla eşleştiriyor, varsayımları sorguluyor ve hesaplamaları yeniden yapıyor. Üç gün içinde ürünler yeniden tasarlanıyor, kararlar sisteme guardrail olarak kaydediliyor ve bir sonraki düzenleme geldiğinde tanımlar, kurallar ve modeller hazır bekliyor.

Bu senaryoda benim için en öğretici detay "marj" örneği. Çünkü kurumlardaki AI projelerinin büyük kısmı model yetersizliği yüzünden değil, tam olarak bu tür anlam uyuşmazlıkları yüzünden başarısız oluyor. Aynı kelime finans biriminde bir şey, satış biriminde başka bir şey, düzenleyici kurumda ise bambaşka bir şey ifade ediyor. Bu farkları bilen bir sistem olmadan en güçlü model bile yanlış soruya doğru cevap veriyor.

## Mücevherler Neler?

McKinsey makalesinde bağlamın ne olduğunu tek bir listede toplamıyor ama örneklerden bu listeyi çıkarmak mümkün. Ben kurumsal "mücevherleri" beş başlıkta topluyorum:

1. **Tanımlar:** Müşteri, ürün, marj, aktif kullanıcı, teslim tarihi gibi kavramların kurum içinde ve kurum dışında (düzenleyici kurumlar, iş ortakları) ne anlama geldiği.
2. **İlişkiler:** Hangi ürünün hangi parçalardan oluştuğu, hangi tedarikçinin hangi riski taşıdığı, hangi müşterinin hangi sözleşmeye bağlı olduğu.
3. **İş kuralları:** Fiyatlama kuralları, onay limitleri, uyum politikaları, istisnalar. Bu kurallar çoğu zaman kayıt altında olsa da prosedür dokümanlarına, sistem ayarlarına ve uygulamadaki alışkanlıklara dağılmış durumda.
4. **Karar geçmişi:** Hangi kararın hangi varsayımlarla, kim tarafından ve hangi sonuçla verildiği. Kayıtlarda çoğu zaman kararın kendisi yer alıyor; gerekçesi ve dayandığı varsayımlar ise yer almıyor.
5. **Örtük bilgi:** Yirmi yıllık deneyime sahip bir uzmanın "bu tedarikçiye kış aylarında güvenilmez" ya da "bu müşteri fiyat değil teslim süresi için pazarlık eder" şeklindeki, hiçbir sistemde yazılı olmayan bilgisi.

![Kurumsal bağlamı oluşturan beş mücevher]({{ root.url }}/media/mucevherler-sizde-kalsin/01-bes-mucevher.svg)

Makalede anlatılan OEM örneği bu bilginin pratikte nasıl değere dönüştüğünü iyi gösteriyor. Geleneksel bir süreçte, bir ürün için belirli bir paslanmaz çelik vida gerekiyorsa satın alma ekibi aynı vidayı daha ucuza satan başka bir tedarikçi arar. Vidanın neden paslanmaz çelik olduğunu (ısıl performans, korozyon direnci, dayanım, ağırlık) bilen ajanlar ise tasarımcıyla birlikte galvanizli çelik ya da plastik gibi alternatifleri ve farklı tedarikçileri değerlendirebiliyor. Burada değeri yaratan şey model değil, parçanın **neden seçildiğini** anlatan bilgi.

## Neden Şimdi?

Daha önceki yazılarımda AI'ın yazılım üretimini ucuzlattığını ve yazılımın giderek "kullan-at" bir nesneye dönüştüğünü [3], buna karşılık AI sağlayıcılarının altyapıdan uygulamaya kadar her katmanda genişleyerek yazılım ekonomisini merkezileştirdiğini [4] tartışmıştım. Bu iki eğilim birlikte düşünüldüğünde ortaya basit bir soru çıkıyor: Yazılım ucuzluyorsa ve modelleri herkes aynı sağlayıcılardan kiralıyorsa, bir kurumu rakiplerinden ayıran şey ne olacak?

McKinsey'in cevabı açık: Yıllar içinde biriken veri, operasyonel deneyim ve alan uzmanlığı. Makaleye göre AI işletim sistemini kurmaya bugün başlayan bir kurum, zamanla büyüyen bir avantaj elde edebilir. Sonradan başlayan bir rakip aynı modelleri kiralasa bile bu farkı kolayca kapatamaz. Çünkü sistemin kaydettiği her karar ve her sonuç bir sonraki öneriyi iyileştiriyor.

Makalede ekonomik açıdan da dikkat çekici bir veri var: Token birim maliyetleri yüzde 95'in üzerinde düşmüş olmasına rağmen birçok şirketin AI harcaması üç katından fazla artmış [2]. Yani modeller hızla ucuzlayıp birbirine benzerken toplam harcama artıyor. Bu harcamanın kalıcı bir varlığa mı yoksa her yıl yeniden ödenen bir kiraya mı dönüştüğü, kurumun bağlamını nerede tuttuğuna bağlı.

![Neyi sahiplenmeli, neyi kiralamalı?]({{ root.url }}/media/mucevherler-sizde-kalsin/02-sahiplen-kirala.svg)

## Mücevherler Nasıl Kaybediliyor?

İşin ilginç tarafı, kurumların bağlamlarını genellikle bilinçli bir kararla değil, küçük ve masum görünen adımlarla kaybetmesi:

- **SaaS araçlarının içine gömülen bilgi:** Bir CRM'in AI asistanına yazılan talimatlar, bir destek platformuna yüklenen bilgi tabanı, bir otomasyon aracında kurulan iş akışları. Her biri tek başına makul görünüyor ama toplamda kurumun iş mantığı onlarca farklı sağlayıcının formatına dağılıyor.
- **Kara kutu platformlar:** Hızlı sonuç vaat eden bir sağlayıcının platformunda kurulan ontoloji ve ajanlar o platformun formatına bağlı kalıyor. Kurum sağlayıcıyı değiştirmek istediğinde bu ontolojiyi ve ajanları yanında götüremiyor; hepsini yeni ortamda baştan kurmak zorunda kalıyor. McKinsey de belirli bir sağlayıcıyla hızlı ilerlemenin cazip olduğunu ama en değerli varlıkların kontrolünü kaybetmenin, kazanılan hızdan çok daha pahalıya mal olabileceğini vurguluyor.
- **Her birime ayrı bir AI çözümü:** Her birimin kendi AI çözümünü, her kullanım senaryosunun kendi teknoloji altyapısını kurması. Bu durumda kurumun bütününü gören tek bir resim oluşamıyor. Makale bu nedenle kurum genelinde birden üçe kadar AI OS'a izin verilmesini öneriyor.
- **Gölge sistemler:** Resmi sistem dışında, kişisel hesaplarla ve kişisel prompt koleksiyonlarıyla yürüyen işler. Bilgi üretiliyor ama kuruma kalmıyor.
- **Emekli olan uzmanlar:** Hiçbir sisteme aktarılmamış örtük bilgi, sahibi kurumdan ayrıldığında tamamen kayboluyor. Bu aslında AI'dan çok önce de var olan bir sorun ama AI bu bilgiyi ilk kez makul bir maliyetle kayıt altına alma imkânı sunuyor.

![Kurumsal bağlamın sızdığı noktalar]({{ root.url }}/media/mucevherler-sizde-kalsin/03-sizinti-noktalari.svg)

## Mücevherler Nasıl Sahiplenilir?

McKinsey'in önerileri ve makaledeki iki üretici firma örneği birlikte okunduğunda birkaç pratik ilke öne çıkıyor:

**Karardan başlayın, taksonomiden değil.** Makaledeki ABD'li üretici işe fiyatlama ve planlama gibi iki alanla başlıyor. Önce kritik kararları ve bu kararlar için gereken verileri belirliyor, ardından kayıtlardan kuralları ve deneyimi çıkarıyor. Kurumun bütün kavramlarını modellemeye çalışan "her şeyi kapsayan ontoloji" projeleri yerine, belirli bir kararın daha iyi verilmesi için gereken bilgiyi modellemek hem daha hızlı değer üretiyor hem de neyin önemli olduğunu gösteriyor.

**Veriyi yerinde bırakın, anlamı üstüne kurun.** Makale başlangıçta büyük bir veri taşıma projesine gerek olmadığını, verinin bulunduğu yerde bırakılabileceğini ve veriler arasındaki ilişkilerin iş problemleri çözüldükçe adım adım kurulabileceğini söylüyor. Veri kalitesi ise veri değer üretmeye başladıkça, verinin kaynağında iyileştiriliyor.

**Açık standartlar kullanın.** Makaledeki OEM firması, AI işletim sistemini kurmaya başlamadan önce mimarisini ve ontolojilerini açık standart formatlarda tanımlama kararı almış. Böylece kurumun "ikinci beyni" tek bir sağlayıcının kapalı sistemine bağımlı hale gelmemiş. Bunun için W3C'nin RDF (bilgiyi özne-yüklem-nesne üçlüleri halinde ifade eden veri modeli) [5], OWL (kavramları ve aralarındaki ilişkileri tanımlayan ontoloji dili) [6] ve SHACL (verinin bu tanımlara uyup uymadığını denetleyen kural dili) [7] gibi açık standartları kullanılabilir. Bu standartlar kullanılmasa bile şema tanımlarının dışa aktarılabilir olması ve sürümlerinin takip edilmesi, model ya da platform değiştiğinde kurumsal bilginin yeni ortama taşınabilmesini sağlar.

**Bilgiyi çıkarmak için AI'ı kullanın.** Ontoloji ve anlamsal katman oluşturmak geleneksel olarak yavaş ve pahalı bir el işçiliği. Makaledeki üretici bu süreci AI ile hızlandırmış, yaklaşık 100 iç ve dış veri kaynağını bağlamış ve ilk aşamayı yaklaşık 16 haftada çalışır hale getirmiş.

**Başarıyı ajan performansıyla ölçün.** OEM örneğindeki en akıllıca karar bence bu: Ajanların performansını iş sonuçlarına bağlamışlar. Çünkü kurumsal bilginin sisteme gerçekten doğru aktarılıp aktarılmadığını anlamanın başka bir yolu yok. Ajan yanlış karar veriyorsa eksik olan genellikle model değil, bağlamdır.

**Yeniden kullanım için tasarlayın.** Her yeni alan bir önceki alanda oluşturulan tanımları, ilişkileri, ajanları ve iş akışlarını kullanabilmeli. McKinsey bu nedenle tek tek kullanım senaryolarının değil, ortak katmanın finanse edilmesini öneriyor. Makalede bu yaklaşımın ilerleyen alanlarda yatırımın geri dönüş süresini yarıya indirdiği belirtiliyor.

![Karar odaklı bağlam döngüsü]({{ root.url }}/media/mucevherler-sizde-kalsin/04-karar-odakli-dongu.svg)

## Makaleye Eleştirel Bir Bakış

Makalenin ana fikrine, yani kurumların asıl değerinin kendi bağlamlarında olduğuna katılıyorum. Ancak hem iddiaların dayanağı hem de önerilen organizasyonel değişiklikler konusunda bazı soru işaretleri var.

### Rakamlar bağımsız olarak doğrulanmış değil

Planlama döngülerinde on kata varan hızlanma, yüzde 40 verimlilik artışı ya da iş süreçlerinin süresinde yüzde 90'a varan kısalma gibi rakamlar McKinsey'in kendi projelerinden elde edildiği belirtilen sonuçlar. Yöntem, örneklem ve neyle karşılaştırıldıkları paylaşılmıyor. Genel eğilimi göstermeleri açısından anlamlı olabilirler ama bağımsız olarak doğrulanmış sonuçlar gibi okunmamalılar.

### Bağımlılık uyarısı, bağımlılık yaratabilecek bir kaynaktan geliyor

Kurumları tek bir sağlayıcıya bağımlı olmamaları konusunda uyaran bir makalenin, bu dönüşüm için danışmanlık hizmeti sunan bir firmadan gelmesi kendi içinde ironik. Bağımlılık sadece yazılım platformlarına karşı değil, kurumun bağlamını kurumun kendisinden daha iyi bilen dış ekiplere karşı da oluşabilir. Sahiplenmek, bilginin sadece kurumun sistemlerinde değil kurumun ekiplerinde de kalması anlamına geliyor.

### Ontoloji projelerinin geçmişi pek parlak değil

Semantik web, kurumsal veri modelleri ve ana veri yönetimi (MDM) projeleri uzun yıllardır benzer vaatlerle yapıldı ve büyük kısmı ya hiç bitmedi ya da bittiğinde güncelliğini yitirmişti. Bugün farklı olan üç şey var: Bilgi çıkarma işinin büyük kısmını AI yapabiliyor, kapsam bütün kurum yerine belirli kararlarla sınırlanabiliyor ve ajan performansı modelin doğruluğunu sürekli test eden bir geri bildirim mekanizması sağlıyor. Bu üç koşul sağlanmazsa yeni AI OS projelerinin de eski ontoloji projelerinin akıbetine uğraması çok olası.

### Toplantılar sadece bilgi aktarmak için yapılmıyor

Makale, bilgi sürekli erişilebilir hale geldiğinde düzenli performans toplantılarına daha az ihtiyaç duyulacağını ve yönetimin önceden belirlenmiş eşikler aşıldığında müdahale etmeye dayanması gerektiğini savunuyor. Bu yaklaşım toplantıları sadece bilgi aktarma aracı olarak görüyor. Oysa düzenli gözden geçirmeler aynı zamanda ekiplerin ortak bir anlayışa varmasını, önceliklerin birlikte yeniden belirlenmesini ve sorumluluğun açıkça üstlenilmesini sağlıyor. Sadece bir eşik aşıldığında devreye giren bir yönetim ise henüz hiçbir göstergeye yansımamış sorunları ve fırsatları gözden kaçırma riski taşıyor.

### Katmanları kaldırmak, deneyimin aktarıldığı yeri de kaldırabilir

Makale yöneticilerin bugün 10-12 kişi yerine 20-40 kişilik ekipleri yönetebileceğini ve birçok yönetim kademesinin gereksizleşeceğini öngörüyor. Bu öngörü, orta kademe yöneticilerin işinin büyük ölçüde bilgi toplamak ve aktarmak olduğu varsayımına dayanıyor. Oysa bu kademeler aynı zamanda deneyimin aktarıldığı, yeni yöneticilerin yetiştiği ve örtük bilginin bir kuşaktan diğerine geçtiği yerler. Makale AI işletim sisteminin koçluğu ve çalışanların gelişimini nasıl destekleyeceğini soruyor ama bu soruya bir cevap vermiyor.

Daha önce junior geliştiriciler için tartıştığım risk [8] burada da geçerli: Bugün verimlilik adına kaldırılan basamaklar, yarın ihtiyaç duyulacak deneyimli yöneticilerin yetişeceği yolu da ortadan kaldırabilir. Bu durum makalenin kendi ana fikriyle de çelişiyor, çünkü korunması gereken mücevherlerden biri tam olarak bu örtük bilgi.

### Doğrudan müdahale, ara kademeleri işlevsiz bırakabilir

Makalede bir üst yöneticinin bir sorunu fark edip birkaç kademe aşağıdaki bir çalışanla doğrudan ilgilenebilmesi bir avantaj olarak sunuluyor. Ancak bu sık yapıldığında ara kademelerdeki yöneticilerin yetkisi ve sorumluluğu belirsizleşiyor, çalışanlar kimin önceliğine göre çalışacaklarını bilemiyor ve sonunda üst yönetimin her ayrıntıya karıştığı bir yapı ortaya çıkabiliyor. Makale "tamamen şeffaf" bir organizasyonun kurum kültürünü nasıl koruyacağını da soruyor. Ancak her işin anlık olarak izlenebildiği bir ortamın çalışanlar tarafından nasıl algılanacağı ve KVKK gibi düzenlemelerle nasıl bağdaşacağı sorusu açık kalıyor.

### Ajan kararlarında sorumluluğun kimde olduğu belirsiz

Makale hangi kararların AI ajanlarına devredilebileceğinin belirlenmesini öneriyor ve aşırı temkinli davranmanın ilerlemeyi engelleyebileceği konusunda uyarıyor. Ancak guardrail'ler içinde kalarak verilmiş bir ajan kararı yanlış çıktığında sorumluluğun kimde olacağına değinmiyor. Bankacılık ve sigortacılık gibi düzenlemeye tabi sektörlerde her kararın bir sahibinin olması zaten bir gereklilik. Bu sektörlerde temkinli olmak bir tercih değil, yasal bir yükümlülük.

### Gölge sistemler asıl sorun değil, bir belirti

Makale önemli kararların AI işletim sisteminin dışında, gölge sistemlerde alınmasını önlemek için teşvik ve kontrol mekanizmaları öneriyor. Ancak çalışanlar resmi sistemin dışına genellikle o sistem işlerini yapmalarına yetmediğinde çıkar ve kendi kişisel araçlarını, tablolarını ya da AI hesaplarını kullanmaya başlar. Çalışanları teşvik ve kontrollerle resmi sisteme yönlendirmek, sorunun kaynağı yerine belirtisiyle uğraşmak anlamına gelebilir. Gölge sistemler, AI işletim sisteminin neyi eksik yaptığını gösteren değerli bir geri bildirim olarak da okunabilir.

## Türkiye'deki Kurumlar Açısından

Türkiye'de bu tartışmanın kurumların ölçeğine göre oldukça farklı bir görünümü olduğunu düşünüyorum.

### Holdingler, bankalar ve büyük üretim şirketleri: Bilgi kayıt altında ama erişilebilir değil

Holdinglerde, bankalarda ve büyük üretim şirketlerinde bilgi sistematik bir ontoloji olarak modellenmemiş olsa bile, hem düzenleyici kurumların gereklilikleri hem de kurum kültürü nedeniyle büyük ölçüde kayıt altına alınıyor: prosedürler, politikalar, onay akışları, denetim kayıtları ve toplantı tutanakları gibi. Ancak bir bilginin kayıt altında olması, kurum içinde ve AI ajanları tarafından kolayca erişilebilir olduğu anlamına gelmiyor. Bu kayıtlar çoğu zaman farklı sistemlere dağılmış durumda, aralarındaki ilişkiler tanımlanmamış ve belirli bir karar için gereken kesiti çıkarmak hâlâ ciddi bir insan emeği gerektiriyor.

İnsanlar tarafından üretilen kayıtların bir zayıf yanı daha var: Güncelliklerini hızla kaybediyorlar. Bir prosedür dokümanı yayımlandığı gün doğrudur; aylar sonra uygulamada değişen adımların ne kadarının dokümana yansıdığı ise çoğu zaman belirsizdir. Bu nedenle AI ajanlarının kurumsal bilgiye yapısal erişimini sadece okuma açısından düşünmemek gerekiyor. Ajanlar, iş sırasında kayıtlarla uygulama arasında fark ettikleri tutarsızlıkları ve uygulamadaki değişiklikleri kayıtlara işleyebilmeli. Bu güncellemeler de ancak ilgili kişi onayladıktan sonra kalıcı hale gelmeli. Böylece kurumsal hafıza, zamanla eskiyen bir arşiv olmaktan çıkar ve sürekli güncel kalan bir yapıya dönüşür.

### KOBİ'ler ve mikro işletmeler: Bilgi Excel'lerde ve insanların hafızasında

KOBİ'lerde ve mikro işletmelerde tablo oldukça farklı. Bu ölçekteki şirketlerin çoğunda süreçleri ve kararları kayıt altına almayı zorunlu kılan bir düzenleyici baskı ya da bunu destekleyen bir kurum kültürü bulunmuyor. Fiyat listeleri, maliyet hesapları, müşteri ve tedarikçi bilgileri çoğunlukla Excel dosyalarında tutuluyor. Kritik bilginin önemli bir kısmı ise kurucunun ve birkaç deneyimli çalışanın hafızasında duruyor. Hangi müşteriyle hangi koşullarda çalışıldığı, hangi tedarikçinin hangi durumda tercih edildiği ya da bir teklifin nasıl hazırlandığı çoğu zaman hiçbir yerde yazılı değil. Bu kişilerden biri işten ayrıldığında ya da şirket kurucudan sonraki kuşağa geçtiğinde, bu bilginin önemli bir kısmı da onunla birlikte gidiyor.

Bu durum bir risk olduğu kadar bir fırsat da. Büyük kurumların yıllar içinde ve ciddi bütçelerle kurduğu bilgi yönetimi altyapısı KOBİ'ler için hiçbir zaman erişilebilir olmadı. AI bu dengeyi ilk kez değiştiriyor. Excel dosyalarını, e-postaları, teklif ve sipariş geçmişini okuyup bunlardan kuralları ve ilişkileri çıkarmak ya da deneyimli çalışanlarla yapılan görüşmeleri yapılandırılmış bilgiye dönüştürmek artık küçük bir şirketin de karşılayabileceği bir maliyetle mümkün.

### KOBİ'ler kurumsal hafızalarını nasıl inşa edebilir?

KOBİ'ler için önerim büyük bir AI işletim sistemi projesi değil, bu yazıda anlattığım ilkelerin küçük ölçekte uygulanması:

- **Bir veya iki kritik kararla başlayın.** Teklif hazırlama, fiyatlama ya da tedarikçi seçimi gibi, işin sonucunu en çok etkileyen kararları seçin.
- **Bilgiyi kişilerden ve dosyalardan çıkarın.** Bu kararlar için gereken bilgiyi kurucunun ve deneyimli çalışanların hafızasından, Excel dosyalarından ve geçmiş yazışmalardan AI desteğiyle çıkarın.
- **Size ait ve taşınabilir bir formatta saklayın.** Bu bilgiyi tek bir yazılımın içine gömmek yerine, gerektiğinde başka bir araca taşıyabileceğiniz açık bir formatta kayıt altına alın.
- **Bilgiyi kullanan ve güncel tutan ajanlar kurun.** Teklif hazırlayan, fiyat öneren ya da tedarikçi karşılaştıran ajanlar bu bilgiyi kullansın; fark ettikleri değişiklikleri ise insan onayıyla geri yazsın.

Bu yaklaşım bilginin birkaç kişiye bağımlı olmaktan çıkmasını sağlıyor, yeni bir çalışanın işe alışma süresini kısaltıyor ve kurucunun her kararda bizzat bulunma zorunluluğunu azaltıyor.

Rekabet açısından da durum giderek netleşiyor. AI'ı etkin kullanan rakipler daha hızlı teklif verebiliyor, daha tutarlı fiyatlayabiliyor ve daha az hata yapabiliyor. Büyük şirketlerle aynı modellere erişebilen bir KOBİ'yi onlardan ayıracak olan şey de yine kendi bağlamı: müşterisini, ürününü ve işini ne kadar iyi tanıdığı. Bu bilgiyi kayıt altına alıp AI ajanlarının kullanabileceği hale getiren KOBİ'ler, hızla değişen rekabet koşullarında ayakta kalma şanslarını önemli ölçüde artırabilir.

### Her ölçekte geçerli iki konu: Veri egemenliği ve nesil değişimi

KVKK ve sektörel düzenlemeler nedeniyle verinin nerede tutulduğu ve kimlerin erişebildiği, ölçeği ne olursa olsun her kurum için hassas bir konu. Bağlamı taşınabilir ve kurum içinde tutulan bir katmanda modellemek, modelleri yurt içinde, yurt dışında ya da kurum içinde çalıştırma esnekliğini de beraberinde getiriyor.

Nesil değişimi açısından ise önümüzdeki on yılda birçok kurumda operasyonel bilginin önemli bir kısmını taşıyan kuşak emekli olacak. Bu bilgiyi yakalamanın en uygun zamanı, onu yakalamanın ekonomik hale geldiği bu dönem.

## Sonuç

AI modelleri giderek daha yetenekli, daha ucuz ve birbirine daha benzer hale geliyor. Bugün bir avantaj gibi görünen model seçimi, birkaç yıl içinde elektrik sağlayıcısı seçmekten çok farklı olmayacak. Kurumları birbirinden ayıracak olan şey, bu modellere ne anlattıkları olacak: tanımları, ilişkileri, kuralları, kararları ve deneyimleri.

McKinsey'in önerisini tek cümleyle özetlemem gerekirse: Modeli kiralayın, bağlamı sahiplenin. Mücevherler sizde kalsın.

## Kaynaklar

1. McKinsey, 25 Ağustos 2026: [The state of AI in 2026: On the road to ROI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
2. McKinsey, 13 Ekim 2026: [The AI operating system: A new way for CEOs to run the enterprise](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-ai-operating-system-a-new-way-for-ceos-to-run-the-enterprise)
3. Ali Özgür, Ekim 2026: [Yazılımın Kalıcı Olması Gerekiyor mu?]({% post_url 2026-10-20-ai-disposable-software %})
4. Ali Özgür, Kasım 2026: [AI Yazılım Üretimini Demokratikleştirirken Yazılım Ekonomisini Merkezileştiriyor mu?]({% post_url 2026-11-13-ai-platforms-centralizing-software-economy %})
5. W3C: [RDF 1.1 Concepts and Abstract Syntax](https://www.w3.org/TR/rdf11-concepts/)
6. W3C: [OWL 2 Web Ontology Language Document Overview](https://www.w3.org/TR/owl2-overview/)
7. W3C: [Shapes Constraint Language (SHACL)](https://www.w3.org/TR/shacl/)
8. Ali Özgür, Ağustos 2026: [AI Çağında Junior Geliştiricileri Kaybetmemeliyiz]({% post_url 2026-08-27-apprenti-junior-devs %})

*Not: Bu yazı 7 Aralık 2026 tarihi itibarıyla kamuoyuyla paylaşılmış bilgiler esas alınarak hazırlanmıştır.*

---

{% include share_twitter_tr.html %}

---
