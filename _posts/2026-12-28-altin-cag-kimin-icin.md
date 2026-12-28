---
layout: post
title: "Altın Çağ Kimin İçin?"
subtitle: "Satya Nadella'nın Rönesans denemesini Microsoft'un AI stratejisiyle yan yana okumak"
date: 2026-12-28
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - microsoft
  - ai-governance
  - vendor-lock-in
  - strategy
---

Satya Nadella 27 Aralık'ta X hesabında "A Golden Age for the Living" başlıklı uzun bir deneme yayımladı [1]. Dünyanın en büyük yazılım şirketlerinden birinin CEO'su bu kez bir ürünü değil, Rönesans'ı anlatıyor. Çıkış noktası tarihçi Ada Palmer'ın *Inventing the Renaissance* kitabı ve oradan devraldığı rahatsız edici bir soru: Bugün hayranlıkla baktığımız o "altın çağ", içinde yaşayanlar için gerçekten altın mıydı? Rönesans insanlarının önemli bir bölümü savaş, salgın ve siyasi istikrarsızlıkla boğuşuyordu. Nadella aynı soruyu yapay zekâ için soruyor ve bu dönemin geride bırakacağı eserlerle değil, bugün yaşayanların hayatını ne kadar iyileştirdiğiyle değerlendirilmesini istiyor.

{::comment}end-of-excerpt{:/comment}

Denemeyi beğendim. Savunduğu fikirlerin çoğuna da katılıyorum. Ancak bu satırları yazan kişi bir tarihçi değil, yapay zekâ altyapısına en çok yatırım yapan şirketlerden birini yönetiyor. Bu nedenle metni bir niyet beyanı olarak okumakla yetinmeyip Microsoft'un son aylarda yaptıklarıyla yan yana koymanın daha öğretici olacağını düşündüm.

Bu yazıda önce denemenin Microsoft stratejisiyle örtüştüğü noktaları, ardından ikisi arasındaki gerilimleri tek tek ele almak istiyorum. Baştan bir ayrım yapmam gerekiyor: Aşağıda sıralayacağım gerilimlerin hepsi çelişki değil. Bir kısmı doğrudan iş modelinden kaynaklanıyor, bir kısmı henüz sonuçlanmamış tartışmalar, bir tanesi ise bana göre yalnızca ilk bakışta çelişki gibi görünüyor.

## Denemenin beş dersi

Nadella Rönesans'tan beş ders çıkarıyor:

1. İcat ile toplumsal etki arasındaki süreyi kısaltmak.
2. Kıyaslama puanlarını değil, gerçek sonuçları ölçmek.
3. Zekâyı dışarıdan alırken yetkiyi insanda bırakmak.
4. Deneyen ve hatalarından öğrenen kurumlar kurmak.
5. Rekabet ederken bile sınırların ötesinde konuşmaya devam etmek.

Üçüncü dersin örneği bence denemenin en güçlü bölümü. Milano, kendisini savunması için paralı komutan Francesco Sforza'yı tutuyor, Sforza ise sonunda şehrin hâkimi oluyor. Nadella buradan AI ajanlarına geçiyor: Yetenekli bir gücü hizmetinize alabilirsiniz, ama onu denetleyecek mekanizmayı da ona teslim ederseniz kimin kimin için çalıştığı belirsizleşir.

Bu hikâyeyi aklınızda tutmanızı rica ediyorum, çünkü yazının ilerleyen bölümlerinde Sforza'ya geri döneceğiz.

## Paralellikler

### Yetkiyi zekâdan ayırmak

Denemenin Microsoft stratejisiyle en açık biçimde örtüştüğü yer burası. Nadella ajanlara kuruma içeriden zarar verebilecek aktörler gibi yaklaşılmasını, denetimin modelin dışında kurulmasını, her ajanın kendi kimliğine sahip olmasını, yalnızca görevinin gerektirdiği kaynaklara erişmesini, yaptıklarının okunabilir bir kaydının tutulmasını ve gerektiğinde durdurulabilmesini istiyor. Aynı ilkeyi Ekim ayındaki finansal sonuçlar toplantısında (*earnings call*) yatırımcılara da anlatmıştı [2]. Microsoft'un ajanlar için kontrol düzlemi olarak konumlandırdığı Agent 365 ve ajanlara kimlik veren Entra Agent ID bu fikrin ürüne dönüşmüş hali [3] [4].

Bu yaklaşım yeni değil, ama eski olması onu zayıflatmıyor. Saltzer ve Schroeder 1975'te yayımladıkları klasik makalede her programın ve her kullanıcının işini tamamlamak için gereken en az yetkiyle çalışması gerektiğini yazmışlardı [5]. Ben de [AI Safety yazımda]({% post_url 2026-08-13-ai-safety-security %}) bir dil modelinin kendi kendisini yetkilendiremeyeceğini, sistem istemine yazılan bir cümlenin de güvenlik sınırı olamayacağını anlatmaya çalışmıştım [6]. Bu konuda Nadella ile aynı yerdeyiz.

Bir kaydı da düşmek gerekiyor: Yerel ve gölge ajanlara yönelik ayrıntılı kontroller ile üçüncü taraf ağ geçitleri üzerinden MCP yönetişimi gibi bazı yetenekler, Kasım ayındaki Ignite etkinliğinde henüz önizleme aşamasında duyuruldu [4]. İlke olgun, ürünün bazı parçaları ise henüz değil.

### Zekâyı üretmek kadar zekâyla üretmek

Nadella iki cepheden söz ediyor: zekânın kendisini geliştirmek ve o zekâyla bir şeyler geliştirmek. Microsoft'un ticari ağırlığı ikinci cephede. Copilot, Foundry ve kurumsal bağlamı ajanlara taşıyan Microsoft IQ, matbaanın kendisinden çok kitabın okura ulaşmasını sağlayan dağıtım ağına benziyor.

Araştırmalar, icat ile etki arasındaki gecikme fikrini destekliyor. Paul David'in dinamo örneğini [daha önce]({% post_url 2026-06-11-dynamo-effect-in-ai %}) ele almıştım [7], o yüzden burada iki farklı çalışmaya değinmek istiyorum. Brynjolfsson, Rock ve Syverson, genel amaçlı teknolojilerin yeni süreçler, iş modelleri ve beceriler gibi ölçülmesi zor tamamlayıcı yatırımlar gerektirdiğini, bu nedenle ilk yıllarda verimlilik artışının olduğundan düşük ölçüldüğünü gösteren bir model kuruyor [8]. Humlum ve Vestergaard ise Danimarka'nın idari kayıtlarını geniş ölçekli anketlerle birleştirerek ChatGPT'den iki yıl sonrasına bakıyor. İşverenlerin çoğu AI girişimi başlatmış, çalışanlar fayda bildiriyor, yeni görevler ortaya çıkmış. Buna karşılık kazançlarda ve çalışma saatlerinde yüzde 2'den büyük bir etki bulunmuyor [9]. Bu çalışma sohbet botlarını kapsıyor, bugünün ajanları için aynı sonucun geçerli olduğunu söyleyemeyiz. Yine de işin yapısının sonuçlardan çok daha önce değişebildiğini gösteriyor.

Matbaanın kendisi hakkında da ilginç bir araştırma var. Jeremiah Dittmar, iktisatçıların matbaanın makroekonomik etkisine dair kanıt bulamadığını hatırlatıp şehir düzeyindeki verilere bakıyor. 1400'lerin sonunda matbaa kurulan Avrupa şehirleri, 1500 ile 1600 arasında benzer şehirlerden yüzde 60 daha hızlı büyümüş [10]. Bu bulgu bana Nadella'nın dersine eklenmesi gereken bir cümleyi düşündürüyor: **Etki yalnızca geç gelmiyor, eşitsiz de dağılıyor.** Ortalamaya baktığınızda göremediğiniz altın çağ, matbaanın kurulduğu şehirde yaşanıyor olabilir.

### İşe yeten zekâyı kullanmak

Nadella 6 Aralık'ta yayımladığı "The Two Frontiers of Intelligence" yazısında her iş için en büyük modele uzanmak yerine zekânın miktarını işin değerine göre belirlemeyi öneriyordu [11]. Verdiği örnek Unilever'di. Şirket, perakendeciler gibi ticari iş ortaklarından gelen promosyon ve indirim kaynaklı ödeme taleplerini (*trade claims*) işlemek için önce en gelişmiş modellerden biriyle başlamış. Ardından açık ağırlıklı modelleri kendi verisiyle bu işe uyarlamış ve benzer sonuçları çok daha düşük maliyetle elde etmiş. Yalnızca daha yetenekli modellere para harcamanın daha iyi bir toplum getirmeyeceğini söyleyen yeni deneme, bu fikrin toplumsal ölçekteki karşılığı gibi duruyor.

Bu, Microsoft için ticari açıdan da mantıklı bir pozisyon. En güçlü modelin kimde olduğuna daha az bağımlı bir dünyada değer, modelleri seçen, yönlendiren ve işe bağlayan platforma kayıyor. Bir fikrin sahibine yaraması onu yanlış yapmaz, ama okurken akılda tutmak gerekir.

### Olaylardan öğrenen kurumlar

Denemenin son iki dersi, yani öğrenen kurumlar ve sınır ötesi iş birliği, Microsoft'un 8 Aralık'ta yayımladığı güvenlik önerileriyle neredeyse birebir örtüşüyor. Nadella da denemede bu önerilere açıkça atıf yapıyor [1]. Şirket orada kritik olayların zorunlu olarak bildirilmesini, ramak kala olayların korunan bir kanaldan paylaşılmasını ve havacılıktakine benzer uluslararası bir iş birliği kurulmasını savunuyor [12].

Havacılık benzetmesi yerinde. NASA'nın yürüttüğü ASRS, pilotların, hava trafik kontrolörlerinin ve diğer çalışanların gönüllü olarak bildirdiği olayları topluyor, analiz ediyor ve sistemdeki eksiklikleri düzeltebilecek kişilere iletiyor [13]. AI tarafında da benzer bir girişim var: Sean McGregor'un tanıttığı AI Incident Database, şirketlerin birbirinin hatalarından haberi olmadığı için aynı hataları tekrarladığı gözleminden doğdu [14]. Yani fikrin hem işleyen bir örneği hem de AI için atılmış bir ilk adımı var. Eksik olan, büyük sağlayıcıların kendi olaylarını düzenli olarak bu tür ortak hafızalara taşıması.

## Gerilimler

### Zekâyı satan ile denetimi satan aynı şirket olduğunda

Bana göre en önemli gerilim bu, çünkü bir ihmalden değil iş modelinin kendisinden kaynaklanıyor.

Nadella zekâyı tedarik etmek ile yetkiyi elde tutmayı birbirinden ayırmamızı istiyor. Microsoft ise zekâyı, o zekânın çalıştığı bulutu, ajanın kimliğini, kurumsal bağlamını ve ajanı denetleyen kontrol düzlemini aynı anda satıyor. Milano örneğine dönersek, komutanı da komutanı denetleyecek meclisi de aynı yerden kiralıyoruz.

Microsoft'un buna verilebilecek ciddi bir cevabı var. Agent 365 yalnızca Microsoft ajanlarını değil, aralarında Claude, OpenAI, Salesforce ve ServiceNow'ın da bulunduğu başka platformlarda geliştirilen ajanları bağlamayı hedefliyor [3]. Kurumların onlarca ajanı tek yerden görmesi gerçek bir ihtiyaç ve bunu dağınık araçlarla çözmek güvenliği artırmak yerine azaltabilir. Üçüncü taraf ajanlar için ayrıntılı içgörülerin ayrı bir lisans gerektirmesi ise [4] güvenlik ilkesinin aynı zamanda bir gelir kalemi olduğunu hatırlatıyor.

Burada 1975'teki makaleye geri dönmek istiyorum. Saltzer ve Schroeder, en az yetki ilkesinin hemen yanında daha az hatırlanan bir ilkeden de söz ediyor: yetkinin bölünmesi. İki anahtarla açılan bir kilit, tek anahtarla açılandan daha sağlamdır, çünkü anahtarlar farklı programlara, **kuruluşlara** veya kişilere verilebilir [5]. Bugün ajan yönetişiminde birinci ilkeyi çok, ikincisini az konuşuyoruz.

![Denetimin tek sağlayıcıda toplanması ile ikinci anahtarın müşteride kalması arasındaki fark]({{ root.url }}/media/altin-cag/01-ikinci-anahtar.svg)

Farrell ve Klemperer'in geçiş maliyetleri üzerine derlemesi de sorunun ekonomik tarafını anlatıyor: Geçiş maliyetleri ve ağ etkileri, ürünler birbiriyle uyumlu olmadığında müşterileri erken yaptıkları seçimlere kilitleyebiliyor [15]. Kimlik, politika ve denetim kayıtları bir kurumun taşıması en zor varlıkları arasında.

[AI platformlarının yazılım ekonomisini merkezileştirmesi]({% post_url 2026-11-13-ai-platforms-centralizing-software-economy %}) üzerine yazarken model bağımsızlığı ile platform bağımsızlığının aynı şey olmadığını söylemiştim [16]. Nadella'nın 6 Aralık'taki egemenlik testi, herhangi bir modeli değiştirdiğinizde hedeflediğiniz sonuçta ilerlemeye devam edip edemediğinizi soruyor [11]. İyi bir test, ama eksik. **Aynı soruyu modeli değil, kimlik ve kontrol katmanını değiştirdiğimizi varsayarak da sormamız gerekiyor.** Nadella'nın önerdiği testin en zor sorusu, Microsoft'un kendisi için sorulduğunda ortaya çıkıyor.

### Sonuçları savunmak, kullanımı raporlamak

Deneme kıyaslama puanlarına mesafeli. Puanların neden yanıltıcı olabileceğine dair elimizde iyi bir araştırma da var: "The Leaderboard Illusion" çalışması, Chatbot Arena'da bazı büyük sağlayıcıların yeni bir modeli kullanıma sunmadan önce o modelin birçok varyantını gizlice test edip yalnızca en iyi skoru açıklayabildiğini, bunun da sıralamayı bozduğunu gösterdi [17].

Ancak Ekim ayındaki finansal sonuçlar toplantısına baktığımızda öne çıkan rakamların önemli bir bölümü başka bir vekil ölçüye, yani kullanıma dayanıyor: günlük Copilot kullanıcılarında bir önceki çeyreğe göre yaklaşık yüzde 50 artış, Agent 365'te 50 milyonu aşan ajan, hatta bir kodlama ajanı kıyaslamasındaki sıralama [2]. Bunlar bir ürünün benimsendiğini gösteriyor. Birilerinin hayatının iyileştiğini göstermiyor.

Haksızlık etmemek için aynı toplantıda Unilever ve Rolls-Royce gibi müşterilerin sonuçlarından da söz edildiğini eklemeliyim. Üstelik yatırımcıya kullanım büyümesini anlatmak halka açık bir şirketin olağan işi. Agent 365'e eklenen Business Analytics de harcamayı iş değerine bağlamaya çalışıyor, fakat şimdilik önizlemede ve başarı oranı, kullanıcı memnuniyeti, "destek verilen saat" gibi göstergelere dayanıyor [4]. Bunlar doğrudan iş sonucu değil. [Karanlık yazılım fabrikaları]({% post_url 2026-12-14-ai-karanlik-yazilim-fabrikalari %}) yazısında çıktı kapasitesinin müşteri değeri anlamına gelmediğini tartışmıştım [18]. Burada da benzer bir mesafe var. Bu nedenle bu başlığı bir çelişkiden çok, söylemin raporlamanın önünde gitmesi olarak görüyorum.

### Söz hakkı ve varsayılan seçenekler

Nadella denemeyi, bana göre bütün metnin ağırlığını taşıyan bir cümleyle bitiriyor: *"Golden ages feel golden to the people who have agency in them."* Yani bir çağın altın gibi hissedilmesi, insanların kendi hayatları üzerinde söz sahibi olmasına bağlı.

Yazılımda söz hakkı çoğu zaman büyük ilkelerde değil, küçük ekranlarda kullanılır. Hangi özellik varsayılan olarak açık geliyor, nasıl kapatılıyor, daha ucuz seçenek nerede yazıyor? Johnson ve Goldstein, organ bağışı kararları üzerine yaptıkları bilinen çalışmada yalnızca varsayılan seçeneğin değişmesinin insanların kararlarında büyük fark yarattığını göstermişti [19]. Konu bambaşka olsa da tasarım açısından ders aynı: Varsayılanı belirleyen, sonucu da büyük ölçüde etkiliyor.

Microsoft'un bu konudaki sicili karışık. Avustralya'da rekabet ve tüketici kurumu ACCC, Copilot eklenerek fiyatı artırılan Microsoft 365 bireysel ve aile aboneliklerinde yaklaşık 2,7 milyon müşterinin yanıltıldığını iddia ederek 2025'te dava açtı. İddiaya göre müşterilere zammı kabul etmek ya da iptal etmek dışında, Copilot içermeyen daha ucuz bir plan bulunduğu açıkça söylenmedi [20]. Microsoft, AI içermeyen seçeneğin varlığını daha açık anlatabileceğini kabul edip özür diledi ve uygun abonelere iade önerdi [21]. Ulaşabildiğim kaynaklarda davanın sonuçlandığına dair bir bilgi bulamadım, dolayısıyla ACCC'nin söyledikleri şimdilik iddia. ABD'de FTC'nin de Microsoft'un bulut, lisanslama ve AI uygulamalarını incelediği Şubat ayında haber olmuştu [22]. Bu da bir inceleme, bir ihlal tespiti değil.

Hukuki sonuç ne olursa olsun ürün geliştirenler için soru ortada duruyor. **Kullanıcının AI'a hayır diyebilmesi, evet diyebilmesi kadar kolay değilse söz hakkından bahsetmek zorlaşıyor.**

### Bugün yaşayanlar ve işten ayrılma programı

Deneme bugün yaşayan insanları merkeze alıyor, ancak o insanların en somut kaygısına, işlerine doğrudan değinmiyor. Oysa Microsoft iki ay önce dört ülkede yaklaşık 60 bin çalışanını, yani küresel iş gücünün dörtte birinden fazlasını kapsayan bir gönüllü işten ayrılma programı (*Voluntary Exit Offer*) başlattı [23] [24].

İlginç olan, Nadella'nın bu programı da aynı kavramla açıklaması. CNBC'nin aktardığına göre 18 Kasım'daki DealBook zirvesinde asıl amacın, çalışanların kendi seçimlerinde söz sahibi olmasını sağlamak olduğunu söyledi [24]. Aynı kelime yaklaşık bir ay arayla hem altın çağın ölçütü hem de bir işten ayrılma programının gerekçesi oldu.

Bunu ikiyüzlülük olarak okumak kolay, ama eldeki bilgiler bu kadar net bir hükme izin vermiyor. Program gönüllü. Microsoft amacın iş gücünü önemli ölçüde küçültmek olmadığını söylüyor ve programa katılanların yüzde 5'in altında kalmasını bekliyor [25]. Gönüllü bir program, tek taraflı bir işten çıkarmaya göre çalışana gerçekten daha fazla seçenek bırakıyor. Yine de seçeneklerin çerçevesini kimin çizdiği önemli. Ayrılmayı seçebilmek bir söz hakkı, kalanların işinin nasıl yeniden tasarlanacağına katılabilmek ise başka bir söz hakkı. Denemenin ruhu ikincisini gerektiriyor, program ise yalnızca birincisini sunuyor.

### Gezegenin sorunları ve veri merkezleri

Nadella yapay zekânın başarısını insanların ve gezegenin karşı karşıya olduğu sorunlar üzerinden ölçmek istiyor. Microsoft'un kendi raporladığı rakamlara göre ise şirketin toplam emisyonları 2025 mali yılında bir önceki yıla göre yüzde 25 arttı [26].

Rakamın arkasında iki neden var. Biri veri merkezlerinin büyümesi. Diğeri ise şirketin yeni yenilenebilir enerji kapasitesi yaratmayan bazı sertifikaları satın almaya ara vermesi. İkincisi aslında daha dürüst bir muhasebe tercihi, dolayısıyla artışın tamamını AI'a yazmak doğru olmaz. Şirket aynı yıl elektrik tüketiminin tamamını yenilenebilir enerjiyle eşleştirdiğini de belirtiyor [26].

Buna rağmen gerilim ortadan kalkmıyor. Luccioni, Strubell ve Crawford, AI'ın çevresel etkisi tartışılırken verimlilik artışının tek başına toplam etkiyi azaltacağı varsayımına karşı uyarıyor, çünkü ucuzlayan kaynak daha fazla kullanılabiliyor [27]. [Jevons Paradoksu'nu]({% post_url 2026-04-26-jevons-paradox-in-ai-coding %}) yazılım üretimi için ele almıştım [28]. Nadella da 6 Aralık yazısında Jevons'a ucuzlayan zekânın talebi büyüteceğini anlatmak için başvuruyor [11]. Aynı mekanizma enerji tarafında da çalışıyorsa, bir yazıda iyi haber olan şey diğerinde sorunun kaynağına dönüşüyor. Bu başlıkta gerilimin gerçek ve ölçülebilir olduğunu düşünüyorum.

### Kuralları önerenler ve kurallara uyacak olanlar

Microsoft en gelişmiş modeller için devletlerin zorunlu değerlendirme yapmasını ve gerekirse bir modelin yayımlanmasını durdurabilmesini öneriyor [12]. Denemedeki iş birliği çağrısıyla tutarlı bir pozisyon.

Güzel bir tesadüf olarak Nadella 6 Aralık yazısında George Stigler'in 1961 tarihli bilgi ekonomisi çalışmasına başvuruyor. Aynı Stigler on yıl sonra, düzenlemenin çoğu zaman düzenlenen sektör tarafından elde edildiğini ve öncelikle onun yararına işlediğini savunan makalesini yazdı [29]. [Yapay Zekâ Korkusu Kimin İşine Yarıyor?]({% post_url 2026-09-15-ai-amodei-slowdown %}) yazısında regülasyonun büyük oyuncuların etrafına nasıl bir hendek kazabileceğini anlatmıştım [30], burada tekrarlamayacağım.

Microsoft bu eleştirinin farkında. Önerisi, açık ağırlıklı ekosistem dahil en ileri düzeyde olmayan modelleri kapsam dışında bırakıyor. Düzenleyicinin sektörün etkisi altına girmesi (*regulatory capture*) riskini de açıkça kabul ediyor, ancak özdenetimin bu riske yasal düzenlemeden daha açık olduğunu savunuyor [12]. Bu, itirazı ortadan kaldırmasa da zayıflatıyor. Bana göre asıl eksik başka yerde: Bunlar büyük ölçüde devletlere yapılmış öneriler, şirketin bugünden kendisini bağladığı taahhütler değil. Oysa olay bildirimi gibi bazı adımlar için yasa beklemek gerekmiyor.

### Çelişki gibi görünen ama olmayan: yatırım harcamaları

Yalnızca daha yetenekli modellere para harcamanın yetmeyeceğini söyleyen bir CEO'nun şirketi, tek çeyrekte 45,2 milyar dolar yatırım harcaması yaptı [2]. İlk bakışta en kolay eleştiri bu.

Ben buna katılmıyorum. Bu altyapı yalnızca daha büyük modeller eğitmek için değil, müşterilerin mevcut modelleri kullanması için de kuruluyor ve Microsoft talebin kapasiteyi aştığını söylüyor [2]. Nadella da yatırım yapmayalım demiyor, yatırımın tek başına yeterli olmadığını söylüyor. Yatırımın büyüklüğü denemede söylenenleri çürütmüyor, ama beklentiyi yükseltiyor. Bu kadar para harcanıyorsa, bunun kimin hayatını iyileştirdiğini sormak da hepimizin hakkı.

## Peki deneme bize ne söylüyor?

Bütün bunları bir araya getirdiğimde denemeyi Microsoft stratejisinden bir kopuş olarak görmüyorum. Tam tersine, mevcut stratejinin ahlaki gerekçesi gibi okuyorum. Modelin değil dağıtımın, puanın değil sonucun, zekânın değil yetkinin önemli olduğu bir dünya, Microsoft'un en güçlü olduğu dünya. Bu, Nadella'nın söylediklerine inanmadığı anlamına gelmiyor. Samimiyet ile çıkar aynı cümlede yan yana durabilir.

Teknoloji yöneticileri açısından denemeyi değerli kılan da bence bu. Metin bize Microsoft dahil her tedarikçiye sorabileceğimiz soruları veriyor:

- Ajanlarımızın kimliğini, yetkilerini ve denetim kayıtlarını başka bir platforma taşımamız gerekse ne kadar sürer, neyi kaybederiz?
- Tedarikçinin bize gösterdiği rakam kullanım mı, yoksa bizim ölçtüğümüz bir iş sonucu mu?
- Çalışanlarımız ve müşterilerimiz bu özelliğe kolayca hayır diyebiliyor mu?
- Kontrol katmanında bir sorun çıktığında ikinci anahtar kimde?

Son soruya verilecek cevabın yalnızca teknik olmadığını da eklemeliyim. [Döngüde insan var, peki muhakeme kimde?]({% post_url 2026-12-25-dongude-insan-var-muhakeme-kimde %}) yazısında karar yetkisine sahip olmanın o kararı verebilecek yetkinliğe sahip olmak anlamına gelmediğini anlatmıştım [31]. İkinci anahtarı elinde tutan kişinin onu ne zaman çevireceğini bilmesi de gerekiyor.

## Sonuç

Nadella doğru soruyu soruyor ve bu soruyu sorması önemli. Paralellikler gerçek: Yetkiyi zekâdan ayırmak, sonucu ölçmek ve olaylardan öğrenmek hem denemede hem de Microsoft'un ürünlerinde veya önerilerinde karşılık buluyor. Gerilimler de gerçek ve en önemlisi, zekâyı satan ile denetimi satanın aynı şirket olması. Bunun çözümü Nadella'nın deneme yazmaktan vazgeçmesi değil, müşterilerin ikinci anahtarı kendilerinde tutması.

Milano'nun hatası güçlü bir komutan tutmak değildi. Komutan güçlendiğinde ona hayır diyebilecek bir şehrin kalmamış olmasıydı. Yapay zekâ çağının altın olup olmadığına da büyük ihtimalle modeller değil, bu soruya verdiğimiz cevap karar verecek: Gerektiğinde hâlâ hayır diyebiliyor muyuz?

## Kaynaklar

1. Satya Nadella, 27 Aralık 2026: [*A Golden Age for the Living*](https://x.com/satyanadella/status/2137211713187713495)
2. The Motley Fool, 29 Ekim 2026: [*Microsoft (MSFT) Q1 2027 Earnings Call Transcript*](https://www.fool.com/earnings/call-transcripts/2026/10/29/microsoft-msft-q1-2027-earnings-call-transcript/)
3. Microsoft: [*Microsoft Agent 365*](https://www.microsoft.com/en-us/microsoft-agent-365), ürün sayfası
4. Microsoft, Kasım 2026: [*Ignite 2026 Book of News*](https://news.microsoft.com/events/ignite/2026/book-of-news/)
5. Jerome H. Saltzer, Michael D. Schroeder, *Proceedings of the IEEE*, 1975: [*The Protection of Information in Computer Systems*](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html)
6. Ali Özgür, Ağustos 2026: [AI Safety: Yapay Zekâ Daha Fazla Yetki Kazanırken Güvenliği Nasıl Düşünmeliyiz?]({% post_url 2026-08-13-ai-safety-security %})
7. Ali Özgür, Haziran 2026: [Yeni Tasarım Gerekliliği: AI Verimlilik Sıçramasını Ne Zaman Gerçekten Üretecek?]({% post_url 2026-06-11-dynamo-effect-in-ai %})
8. Erik Brynjolfsson, Daniel Rock, Chad Syverson, NBER Working Paper 25148, 2018: [*The Productivity J-Curve: How Intangibles Complement General Purpose Technologies*](https://doi.org/10.3386/w25148)
9. Anders Humlum, Emilie Vestergaard, NBER Working Paper 33777, 2025: [*Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI*](https://doi.org/10.3386/w33777)
10. Jeremiah E. Dittmar, *The Quarterly Journal of Economics*, 126(3), 1133-1172, 2011: [*Information Technology and Economic Change: The Impact of The Printing Press*](https://doi.org/10.1093/qje/qjr035)
11. Satya Nadella, 6 Aralık 2026: [*The Two Frontiers of Intelligence*](https://x.com/satyanadella/status/2129601701812592963)
12. Microsoft, 8 Aralık 2026: [*AI safety can't wait*](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/)
13. NASA: [*Aviation Safety Reporting System, Program Briefing*](https://asrs.arc.nasa.gov/overview/summary.html)
14. Sean McGregor, *Proceedings of the AAAI Conference on Artificial Intelligence*, 2021: [*Preventing Repeated Real World AI Failures by Cataloging Incidents: The AI Incident Database*](https://doi.org/10.1609/aaai.v35i17.17817)
15. Joseph Farrell, Paul Klemperer, *Handbook of Industrial Organization*, Cilt 3, 2007: [*Coordination and Lock-In: Competition with Switching Costs and Network Effects*](https://doi.org/10.1016/S1573-448X%2806%2903031-7)
16. Ali Özgür, Kasım 2026: [AI Yazılım Üretimini Demokratikleştirirken Yazılım Ekonomisini Merkezileştiriyor mu?]({% post_url 2026-11-13-ai-platforms-centralizing-software-economy %})
17. Shivalika Singh ve diğerleri, arXiv:2504.20879, 2025: [*The Leaderboard Illusion*](https://arxiv.org/abs/2504.20879)
18. Ali Özgür, Aralık 2026: [Karanlık Fabrikalardan Yazılım Üreten Karanlık Organizasyonlara]({% post_url 2026-12-14-ai-karanlik-yazilim-fabrikalari %})
19. Eric J. Johnson, Daniel G. Goldstein, *Science*, 302, 2003: [*Do Defaults Save Lives?*](https://doi.org/10.1126/science.1091721)
20. Andrew Colley, iTnews, 6 Kasım 2025: [*Microsoft in damage control over Copilot bundling bungle*](https://www.itnews.com.au/news/microsoft-in-damage-control-over-copilot-bundling-bungle-621568)
21. Microsoft, 6 Kasım 2025: [*An apology to our Microsoft 365 subscribers in Australia*](https://news.microsoft.com/source/asia/2025/11/06/an-apology-to-our-microsoft-365-subscribers-in-australia/)
22. Bloomberg Law, 13 Şubat 2026: [*FTC Ratchets Up Microsoft Probe, Queries Rivals on Cloud, AI*](https://news.bloomberglaw.com/antitrust/ftc-ratchets-up-microsoft-probe-queries-rivals-on-cloud-ai)
23. Amy Coleman, Microsoft, 26 Ekim 2026: [*Introducing a Voluntary Exit Offer*](https://blogs.microsoft.com/blog/2026/10/26/introducing-a-voluntary-exit-offer/)
24. Barbara Booth, CNBC, 3 Aralık 2026: [*Microsoft's 60,000-worker buyout offer deadline is near. Corporate America is watching closely*](https://www.cnbc.com/2026/12/03/microsoft-buyout-ai-jobs-workforce.html)
25. Steven John, Fortune, 30 Ekim 2026: [*Microsoft's 60,000-person buyout offer hints at a future with fewer workers and more equipment*](https://fortune.com/2026/10/30/microsoft-voluntary-exit-offer-buyout-60000-employees/)
26. Microsoft, 9 Temmuz 2026: [*Responsibly building the AI future*](https://blogs.microsoft.com/on-the-issues/2026/07/09/responsibly-building-the-ai-future/)
27. Alexandra Sasha Luccioni, Emma Strubell, Kate Crawford, *FAccT '25*, 2025: [*From Efficiency Gains to Rebound Effects: The Problem of Jevons' Paradox in AI's Polarized Environmental Debate*](https://doi.org/10.1145/3715275.3732007)
28. Ali Özgür, Nisan 2026: [Jevons Paradoksu ve AI Destekli Kodlama]({% post_url 2026-04-26-jevons-paradox-in-ai-coding %})
29. George J. Stigler, *The Bell Journal of Economics and Management Science*, 2(1), 1971: [*The Theory of Economic Regulation*](https://doi.org/10.2307/3003160)
30. Ali Özgür, Eylül 2026: [Yapay Zekâ Korkusu Kimin İşine Yarıyor?]({% post_url 2026-09-15-ai-amodei-slowdown %})
31. Ali Özgür, Aralık 2026: [Döngüde İnsan Var, Peki Muhakeme Kimde?]({% post_url 2026-12-25-dongude-insan-var-muhakeme-kimde %})

*Not: Bu yazı 28 Aralık 2026 tarihi itibarıyla kamuoyuyla paylaşılmış bilgiler esas alınarak hazırlanmıştır. Devam eden dava ve incelemelere ilişkin ifadeler iddia niteliğindedir.*

---

{% include share_twitter_tr.html %}

---
