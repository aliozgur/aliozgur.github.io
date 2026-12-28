---
layout: post
title: "Tekerleği Ajanlara Yeniden İcat Ettirmeyelim"
subtitle: "Tasarım desenleri, domain arketipleri ve ajanların aldığı kararları anlayabilmek"
date: 2027-01-04
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - design-patterns
  - software-architecture
  - domain-driven-design
  - software-engineering
---

Yazılım geliştirme faaliyetlerinin giderek daha büyük bir bölümünü yapay zekâ ajanlarına devrettiğimiz bugünlerde Domain-Driven Design (DDD), Onion Architecture veya Hexagonal Architecture gibi yaklaşımları öğrenmek için zaman ayırmamızın hâlâ anlamlı olup olmadığını sorgulayabiliriz. Sonuçta bu yaklaşımların ne olduğunu AI'a sorabiliyor, hatta daha önce hiç kullanmadığımız bir mimariyle yazılım geliştirmesini isteyebiliyoruz.

{::comment}end-of-excerpt{:/comment}

Bence bu soruyu cevaplamak için yalnızca bir yazılımın ilk sürümünü ne kadar hızlı geliştirebildiğimize değil, geliştirdiğimiz yazılım üzerinde bundan sonra gerçekleştireceğimiz çalışmalara da bakmamız gerekiyor.

Bugün birden fazla AI ajanıyla çalışarak kapsamlı kurumsal iş yazılımlarını bile kısa sürede geliştirebiliyoruz. Ancak bu süreçte ajanların yaptığı teknik ve mimari tercihlerin önemli bir bölümünden haberdar olmayabiliriz. Bir sonraki özelliği eklemek, yeni bir entegrasyonu gerçekleştirmek veya değişen bir iş kuralını sisteme yansıtmak istediğimizde önceki tercihlerin hangi gerekçelere dayandığını bilmemiz giderek daha önemli hale geliyor.

Daha önce [Döngüde İnsan Var, Peki Muhakeme Kimde?]({% post_url 2026-12-25-dongude-insan-var-muhakeme-kimde %}) başlıklı yazımda yazılım geliştirme faaliyetlerini ajanlara devrederken bu faaliyetleri yönlendirebilmek için ihtiyaç duyduğumuz mühendislik yetkinliklerini nasıl geliştireceğimizi tartışmıştım [1].

Bu yazıda konunun daha somut bir boyutuna odaklanmak istiyorum. Yazılım mühendisliği alanında yıllar içinde ortaya çıkan tasarım desenlerinden (*design pattern*), mimari yaklaşımlardan ve bankacılık ya da muhasebe gibi iş alanlarına ilişkin birikimden AI ile yazılım geliştirirken nasıl faydalanabiliriz?

## Bir yaklaşımı desen yapan şey nedir?

Yazılım dünyasındaki desen (*pattern*) kavramının kökeni aslında yazılım mühendisliğine dayanmıyor. Mimar Christopher Alexander ve çalışma arkadaşlarının 1977 yılında yayımladıkları *A Pattern Language* adlı kitapta şehirlerin, mahallelerin ve binaların tasarımında tekrar tekrar karşılaşılan problemler ile bu problemlerin çözümüne ilişkin deneyimler ortak bir dil aracılığıyla aktarılıyordu [2].

Kent Beck ve Ward Cunningham 1987 yılında bu düşünceyi nesneye yönelik programlamaya uyarlayan çalışmalarından birini yayımladılar [3]. 1994 yılında ise Erich Gamma, Richard Helm, Ralph Johnson ve John Vlissides'in (Gang of Four) *Design Patterns* adlı kitabıyla desen kavramı yazılım geliştiricileri arasında çok daha yaygın hale geldi [4].

Bu çalışmaların benim açımdan en önemli tarafı, bir problemi çözmek için geliştirilen koddan ziyade o problemin nasıl çözülebileceğine ilişkin bilginin yeniden kullanılabilir hale gelmesidir.

Örneğin bir uygulamada nesne oluşturmak için geliştirdiğimiz bir sınıfı başka bir uygulamaya kopyalayabiliriz. Ancak Factory Method desenini öğrenirsek nesnelerin oluşturulmasıyla ilgili kararları hangi durumlarda alt sınıflara bırakabileceğimizi ve bunun neden faydalı olabileceğini de anlamış oluruz. Üstelik bu bilgiden farklı bir programlama diliyle geliştirdiğimiz bir uygulamada da yararlanabiliriz.

Martin Fowler'ın da üzerinde durduğu gibi, desenlerin değerini yalnızca önerdikleri çözümde değil, o çözümün hangi bağlamda anlamlı olduğunu açıklamalarında da aramak gerekiyor [5]. Bir yaklaşımın desen olarak kabul edilebilmesi için genel olarak şu özellikleri taşımasını bekleriz:

- Belirli bir bağlamda tekrar eden, tanımlanabilir bir problemi ele alması.
- Problemi doğuran kısıtları ve birbiriyle çatışan ihtiyaçları açıklaması.
- Tek bir uygulamaya özgü olmayan, farklı örneklere uyarlanabilir bir çözüm sunması.
- Çözümün hangi koşullarda fayda sağladığını, maliyetlerini ve sınırlarını ortaya koyması.
- Yalnızca teorik bir fikir olarak kalmayıp farklı gerçek uygulamalarda karşılık bulmuş olması.

Bir yaklaşımın desen sayılabilmesi için resmî bir onay sürecinden geçmesi gerekmiyor. Ancak yalnızca bir projede başarıyla kullandığımız bir tekniğe isim vermemiz, onu yerleşik bir desen haline getirmiyor. Bir desen, tek bir deneyimin ötesinde aktarılabilir bir bilgi birikimini temsil ediyor.

Desenlerin her durumda daha iyi sonuçlar verdiğini de düşünmemeliyiz. Prechelt ve arkadaşlarının 2001 yılında profesyonel yazılım mühendisleriyle gerçekleştirdiği kontrollü deneyde, mevcut kod üzerinde değişiklik yapmayı gerektiren dokuz bakım görevinin çoğunda tasarım desenlerinin fayda sağladığı, bazı görevlerde ise daha basit çözümlerin daha az hataya veya daha kısa bakım süresine yol açtığı görüldü [6]. Çalışma nesneye yönelik belirli tasarım desenlerini inceliyor. Dolayısıyla sonuçlarını doğrudan AI ajanlarına veya bütün mimari yaklaşımlara genelleyemeyiz. Ancak bu araştırma, desenleri bilmenin onları her fırsatta kullanmak anlamına gelmediğini hatırlatması açısından önemli.

## AI ile yazılım geliştirirken hangi yaklaşımlardan faydalanabiliriz?

Müşterilerin sipariş oluşturabildiği, ödeme yapabildiği ve siparişlerinin durumunu takip edebildiği bir uygulamayı bir AI kodlama ajanına (*coding agent*) geliştirtmek istediğimizi düşünelim.

Ajan muhtemelen veritabanı tabloları oluşturacak, API'leri geliştirecek ve kullanıcı arayüzünü hazırlayacaktır. Ancak bizim için önemli olan bazı sorular henüz cevaplanmadı.

Sipariş ile ödeme arasındaki ilişki nedir? Hangi koşullarda bir sipariş iptal edilebilir? Müşteriye gösterdiğimiz güncel ürün fiyatı ile siparişin verildiği anda geçerli olan fiyat arasındaki farkı nasıl modelleyeceğiz? Ödeme altyapımızı değiştirdiğimizde sipariş yönetimine ilişkin iş kurallarını da değiştirmemiz gerekecek mi?

Bu soruları ele alırken farklı amaçlara hizmet eden pek çok tasarım deseninden ve mimari yaklaşımdan faydalanabiliriz.

Eric Evans'ın 2003 yılında yayımlanan *Domain-Driven Design: Tackling Complexity in the Heart of Software* adlı kitabıyla sistematik hale getirdiği DDD, tek başına bir tasarım deseni veya mimari değildir. İş alanını (domain) anlamaya ve bu alandaki kavramlarla iş kurallarını bir model üzerinden ifade etmeye yönelik bir yaklaşım ve birbiriyle ilişkili desenler bütünüdür [7]. Ubiquitous Language, Bounded Context, Aggregate ve Value Object gibi kavramlar bu bütünün farklı parçalarını oluşturuyor.

DDD'nin AI ile yazılım geliştirme sırasında sağlayabileceği en önemli faydalardan biri, ajanla yaptığımız konuşmalarda kullandığımız kavramların hangi bağlamda ne anlama geldiğini açıkça ifade edebilmemizdir. Örneğin satış departmanı için "müşteri", görüşme yapılan ve teklif verilen bir kişi veya kuruluşken finans departmanı için fatura kesilen ve bakiyesi takip edilen bir hesaptır. İki departmanın aynı müşteri için aynı veri yapısını ve aynı iş kurallarını kullanması gerekmez. Bounded Context yaklaşımı bu tür farklılıkları görünür hale getirmemize yardımcı oluyor.

Alistair Cockburn'un 2005 yılında yayımladığı Hexagonal Architecture (Ports and Adapters), uygulamanın işlevlerini belirli bir kullanıcı arayüzüne, veritabanı teknolojisine veya başka bir dış sisteme doğrudan bağımlı olmadan geliştirebilmemizi ve test edebilmemizi hedefliyor [8]. Örneğin bir siparişin iptal edilmesi web arayüzünden, başka bir sistemin yaptığı API çağrısıyla veya otomatik bir süreç aracılığıyla başlatılabilir. Her giriş yöntemi için ayrı bir adapter yazıp hepsini aynı port'a bağlayabiliriz. Böylece sipariş nereden iptal edilirse edilsin aynı iş kuralları çalışır.

![Sipariş örneğinde iş kuralları, portlar ve adapter'lar]({{ root.url }}/media/tekerlegi-ajanlara/01-port-ve-adapter.svg)

Jeffrey Palermo'nun 2008 yılında anlattığı Onion Architecture'da da benzer bir ayrım var. Bu yaklaşımda uygulamanın merkezinde domain modeli bulunuyor. Bağımlılıklar ise dıştan içe doğru kuruluyor: Dış katmanlardaki kod iç katmanları kullanabiliyor, iç katmanlardaki kod ise dış katmanlardan haberdar olmuyor [9]. Veritabanına erişme veya belirli bir ödeme sağlayıcısıyla iletişim kurma gibi işlemlere ilişkin teknik ayrıntılar uygulamanın dış katmanlarında yer alabiliyor.

Bu üç yaklaşım farklı tasarım problemlerine odaklanıyor. DDD ile bir iş alanındaki kavramların anlamını, modelini ve sınırlarını ele alırken Hexagonal ve Onion Architecture ile uygulamadaki teknik bağımlılıkları nasıl düzenleyeceğimize ilişkin kararlar alabiliyoruz. Bu yaklaşımları birlikte kullanabiliriz. Ancak DDD kullanabilmek için Onion Architecture'a, Hexagonal Architecture kullanabilmek için de DDD'nin bütün taktik desenlerine ihtiyacımız yok.

Benzer şekilde siparişin bugünkü durumuyla birlikte bu duruma nasıl geldiğini de bilmek istiyorsak Event Sourcing'i değerlendirebiliriz. Event Sourcing'de sistemin durumundaki değişiklikler olaylar (event) biçiminde saklanır ve sistemin durumu bu olaylardan yeniden oluşturulabilir [10]. Okuma ve yazma işlemlerinin farklı modeller üzerinden gerçekleştirilmesinin faydalı olduğu durumlarda ise CQRS (Command Query Responsibility Segregation) yaklaşımından yararlanabiliriz [11]. Bu iki yaklaşım sıklıkla birlikte kullanılabilse de biri diğerini zorunlu kılmaz. Bir uygulamanın olay yayımlıyor olması da tek başına Event Sourcing kullandığı anlamına gelmez.

Uygulamalar ve modüller arasındaki etkileşimleri tasarlarken Event-Driven Architecture gibi yaklaşımları, sistemi hangi parçalara ayıracağımıza ve bu parçaları birlikte mi yoksa ayrı ayrı mı çalıştıracağımıza karar verirken de Modular Monolith ve Microservices gibi mimari seçenekleri inceleyebiliriz [12] [13].

Burada önemli olan bu isimlerden mümkün olduğunca fazlasını bir projede kullanmak değil, hangi tasarım problemleri için hangi yaklaşımlardan yararlanabileceğimizi bilmektir.

Örneğin bir ajandan mevcut ödeme sağlayıcımıza alternatif bir sağlayıcı entegre etmesini istediğimde, yeni entegrasyonun hangi noktada gerçekleştirilmesi ve uygulamanın hangi bölümlerini etkilememesi gerektiğini tarif edebilirim. Modüllerin sınırları ve birbirleriyle hangi arayüzler üzerinden konuşacakları net olduğunda sipariş yönetimi ile ödeme entegrasyonu üzerinde farklı ajanların paralel çalışmasını da daha kolay organize edebilirim.

Daha önce [Yazılımın Kalıcı Olması Gerekiyor mu?]({% post_url 2026-10-20-ai-disposable-software %}) başlıklı yazımda kalıcı iş yetenekleri ile geçici olabilecek uygulamaları birbirinden ayırmamızın öneminden bahsetmiştim [14]. İş kurallarını belirli kullanıcı arayüzlerinden ve teknolojilerden bağımsız tutmamıza yardımcı olan mimari yaklaşımlar, bu ayrımı hayata geçirmek açısından son derece değerli olabilir.

Elbette birkaç tablo üzerinde veri girişi yapan ve kısa süre kullanılacak bir uygulama için bu yapıların tamamına ihtiyaç duymayabiliriz. Palermo da Onion Architecture'ı anlattığı ilk yazısında yaklaşımın küçük web sitelerine değil, uzun ömürlü iş uygulamaları ile karmaşık davranışlar sergileyen uygulamalara uygun olduğunu belirtiyor [9]. AI ile kod üretmenin ucuzlaması, gereksiz karmaşıklığın yazılımı işletirken, bakımını yaparken ve geliştirmeye devam ederken doğuracağı maliyetleri ortadan kaldırmıyor.

## AI ajanları zaten bu desenleri bilmiyor mu?

Bu noktada oldukça haklı bir itirazla karşılaşabiliriz. Bugün kullandığımız büyük dil modelleri ve AI kodlama ajanları DDD'yi, Event Sourcing'i ve Hexagonal Architecture'ı zaten bilmiyorlar mı? Bir ajan bunları kullanarak yazılım geliştirebiliyorsa bizim de aynı konuları öğrenmemiz neden gerekli olsun?

Bence bu sorunun cevabını, bir AI ajanının bir deseni ne kadar iyi bildiğinden ziyade, geliştirdiğimiz yazılımı ileride nasıl değiştireceğimizi düşünerek verebiliriz.

Bir kurumsal iş yazılımını geleneksel yöntemlerle geliştirirken teknik ve mimari kararların önemli bir bölümü haftalar veya aylar içinde alınabiliyordu. Bu kararları alan veya tartışan mühendisler, tercihlerin arkasındaki gerekçelere de çoğu zaman aşinaydı. Elbette bu bilgiler geçmişte de kaybolabiliyordu.

Bugün ise bir ajanın birkaç saat içinde aldığı ve koda yansıttığı kararların sayısı, bizim aynı süre içerisinde inceleyip değerlendirebileceğimiz kararların sayısından çok daha fazla olabilir. Üstelik ilk sürümün ardından geliştirmeye başka bir ajanla, başka bir modelle ya da aynı ajanla yeni bir oturum üzerinden devam ediyor olabiliriz.

Örneğin sipariş yönetimi uygulamamızın ilk sürümünde AI ajanının Event Sourcing ve CQRS kullanmayı tercih ettiğini düşünelim. Siparişe ilişkin değişiklikler olaylar biçiminde saklanıyor, kullanıcıların görüntülediği sipariş bilgileri ise bu olaylardan türetilen bir okuma modeli üzerinden sunuluyor.

Bir süre sonra ajandan, kullanıcıların sipariş için planlanan teslimat tarihini değiştirebilmesini sağlayacak bir özellik geliştirmesini istiyoruz. Önceki mimari tercihin gerekçesini bilmiyorsak, kullanıcı arayüzünde görünen teslimat tarihini değiştirmek için okuma modelindeki bir veritabanı kaydının doğrudan güncellenmesi bize makul bir çözüm gibi görünebilir. Bu değişiklik ilk bakışta istenen sonucu bile verebilir. Ancak okuma modeli olaylardan yeniden oluşturulduğunda yapılan değişiklik kaybolabilir. Üstelik siparişin geçmişi ile kullanıcıya gösterilen bilgi arasında tutarsızlık oluşabilir.

Oysa Event Sourcing'in hangi problemi çözmek için kullanıldığını biliyorsak ajana vereceğimiz talep de değişir. Ajandan, yeni teslimat tarihinin iş kurallarına uygun olup olmadığını önce kontrol etmesini, ardından bu değişikliği "teslimat tarihi değiştirildi" gibi yeni bir olay olarak kaydetmesini isteyebiliriz. Okuma modeli de bu olaya göre güncellenir.

![Teslimat tarihini olay ekleyerek değiştirmek ile okuma modelini doğrudan güncellemek arasındaki fark]({{ root.url }}/media/tekerlegi-ajanlara/02-olaylar-ve-okuma-modeli.svg)

Burada bizim Event Sourcing'i sıfırdan uygulayabilmemiz gerekmiyor. Ancak okuma modeliyle olay kayıtları arasındaki ilişkinin neden kurulduğunu, hangi verinin asıl kaynak (*source of truth*) olduğunu ve yeni bir gereksinimin mevcut modele nasıl yansıtılması gerektiğini anlayabilmemiz gerekiyor.

Kaldı ki Event Sourcing'in ilk aşamada doğru bir tercih olup olmadığını da sorgulayabilmeliyiz. Belki uygulamamızın ihtiyaçları için daha basit bir veri modeli yeterliydi. Bir desenin ajan tarafından kullanılmış olması, o tercihin gerekçesinin doğru olduğu anlamına gelmiyor.

Bu nedenle AI tarafından yapılan önemli mimari tercihlerin kaynaklarını ve gerekçelerini kayıt altına almanın önemi de artıyor. Mimari karar kayıtları (Architecture Decision Records – ADR) bu amaçla uzun yıllardır kullanılan bir yöntemdir. Michael Nygard'ın 2011 yılında anlattığı yaklaşım, bir kararın kendisiyle beraber alındığı bağlamın ve sonuçlarının da kaydedilmesini öngörüyor [15]. Ajanlardan hangi desene başvurduklarını, tercihlerini destekleyen referans kaynakların hangileri olduğunu, hangi alternatifleri değerlendirdiklerini ve bu tercihlerin ne tür sonuçlar doğuracağını açıklamalarını isteyebiliriz. Bu kayıtları kararlar alınırken oluşturmak önemli. Aylar sonra başka bir ajanın mevcut kodu inceleyerek üreteceği makul bir açıklama, ilk tercihin gerçekten o gerekçeyle yapıldığını kanıtlamaz. Elbette kayıtların kod ve testlerle tutarlılığını, atıf yapılan kaynakların gerçekten ilgili kararı destekleyip desteklemediğini de doğrulamamız gerekiyor.

Kurumsal bir iş yazılımının ilk sürümünü geliştiren ajanla ilerleyen yıllarda aynı yazılımı geliştirecek ajanlar birbirinden farklı olabilir. Desenlere ve mimari kararlara ilişkin ortak bir bilgi birikiminin bizim açımızdan değerli olmasının önemli nedenlerinden biri de bu. Yazılım geliştirme hızımız ve üretilen kod miktarı arttıkça, yazılımın nasıl tasarlandığını bilmek kadar neden o şekilde tasarlandığını bilmek de önem kazanıyor.

## Domain'lerin de bir geçmişi var

Yazılım mühendisliğiyle ilgilenen kişilerin önemli bir bölümü tasarım desenlerine aşina. Ancak yalnızca yazılımın teknik tasarımına değil, çözmeye çalıştığımız iş problemlerinin modellenmesine ilişkin de onlarca yıllık bir bilgi birikimimiz var.

Martin Fowler'ın 1996 yılında yayımlanan *Analysis Patterns* kitabı, finansal işlemler, sağlık ve muhasebe gibi farklı alanlarda tekrar eden domain modellerini ele alıyor [16]. Jim Arlow ve Ila Neustadt'ın 2003 yılında yayımlanan *Enterprise Patterns and MDA* kitabında ise müşteri, ürün ve sipariş gibi hemen her işletmede karşımıza çıkan kavramların nasıl modellenebileceği "arketip desenleri" (*archetype patterns*) adı altında anlatılıyor [17]. Benzer şekilde Len Silverston'ın ilk baskısı 1997'de yayımlanan *The Data Model Resource Book* adlı çalışması muhasebe, sipariş yönetimi ve insan kaynakları gibi pek çok iş alanı için yeniden kullanılabilir mantıksal veri modelleri sunuyor [18].

Bu yazıda domain arketipi (domain archetype) ifadesini, belirli iş alanlarının tarihsel gelişimi içinde ortaya çıkan ve farklı uygulamalarda yeniden karşımıza çıkan temel kavramları, ilişkileri, kuralları ve davranış modellerini kapsayan bir anlamda kullanıyorum. Her sektör için üzerinde anlaşılmış tek bir arketip kataloğu bulunmuyor. Bazı kaynaklar daha çok veri modellerine, bazıları iş davranışlarına, bazıları da sektörün temel iş yeteneklerine odaklanıyor.

Örneğin bir kişi, bir şirket, bir müşteri ve bir tedarikçiyi birbirinden tamamen bağımsız dört kavram olarak ele alabiliriz. Oysa aynı tüzel kişilik bir organizasyon açısından hem müşteri hem de tedarikçi olabilir. Kişi ve kuruluşları tek bir "taraf" (*Party*) kavramıyla tanımlayıp müşteri veya tedarikçi olmayı bu tarafın üstlendiği roller olarak ele almak, bazı kurumsal veri modellerinde önemli faydalar sağlayabilir. Ancak basit bir müşteri listesi uygulaması için böyle bir genellemeye ihtiyaç duymayabiliriz.

Domain arketiplerinden yararlanmanın amacı, hazır bir veritabanı şemasını alıp bütün organizasyonlara uygulamak değildir. Asıl amaç, başka insanların benzer problemleri çözerken karşılaştıkları durumları, oluşturdukları kavramları ve yaptıkları ayrımları kendi modelimizi oluştururken değerlendirebilmektir.

Bu birikim AI ajanlarıyla çalışırken bize bir başlangıç noktası da sunuyor. Ajandan her defasında sıfırdan bir veri modeli oluşturmasını istemek yerine ilgili domain için mevcut referans modelleri incelemesini isteyebiliriz. Önerdiği tasarımın bu modellerle hangi noktalarda örtüştüğünü ve hangi gerekçelerle onlardan ayrıldığını da birlikte değerlendirebiliriz.

## Bir muhasebe uygulaması gerçekten muhasebe yapıyor mu?

AI ile küçük bir muhasebe uygulaması geliştirmek istediğimizi düşünelim. Birkaç prompt ile cari hesapları, gelir ve giderleri, faturaları ve hesap bakiyelerini takip edebileceğimiz bir uygulama oluşturmamız mümkün olabilir.

Fakat bir finansal işlem sonucunda hesap bakiyesinin değiştirilmesi, muhasebe kaydının oluşturulması ve bu kaydın daha sonra nasıl düzeltileceğinin belirlenmesi birbirinden farklı tasarım problemleridir.

Örneğin çift taraflı kayıt (double-entry bookkeeping) yaklaşımında bir muhasebe işlemine ait borç ve alacak kayıtlarının dengelenmesi gerekir. Luca Pacioli 1494 yılında yayımlanan *Summa de Arithmetica* adlı eserinde Venedik'te zaten kullanılmakta olan bu yöntemi yazılı olarak aktarmıştı. Fowler'ın *Accounting Transaction* deseni de aynı ilkeye dayanıyor: Bir işleme ait kayıtlar birbirine bağlanır ve toplamlarının sıfır olması gerekir [19]. Dolayısıyla bugün bir AI ajanıyla muhasebe yazılımı geliştirirken yararlanabileceğimiz bilgi, kimi durumlarda yazılım mühendisliğinden yüzyıllar daha eskidir.

Basitleştirilmiş bir örnekte 1.000 TL tutarındaki bir hareketin sonucunu yalnızca bir hesabın bakiye alanını değiştirerek yansıtabiliriz. Kullanıcı ekranda doğru bakiyeyi görebilir. Ancak bu değişikliğin hangi işlem nedeniyle gerçekleştiğini ve karşılığının hangi hesaba kaydedildiğini de bilmemiz gerekiyorsa hesabı, muhasebeleştirme işlemini ve bu işlemi oluşturan kayıtları ayrı ayrı modellememiz gerekir.

İş alanına ilişkin bu bilgi, AI ajanından talep ettiğimiz veritabanı tasarımını doğrudan etkileyebilir. Ajandan hesap planını finansal hareketlerden ayrıştırmasını, bir muhasebe fişindeki kayıtların ya tamamını birlikte kaydetmesini ya da hiçbirini kaydetmemesini (atomik işlem) ve kesinleşmiş kayıtları doğrudan değiştirmek yerine uygun düzeltme veya ters kayıt mekanizmaları oluşturmasını isteyebiliriz. Para birimi, yuvarlama kuralları, işlem tarihleri ve denetim izleri de tasarımın bir parçası haline gelir.

Bankaların ana bankacılık sistemlerinde (*core banking*) de benzer bir birikim var. Burada asıl soru, bir bankanın hangi işleri yaptığı ve bu işlerin birbirinden nasıl ayrılacağı. Banking Industry Architecture Network (BIAN) tarafından geliştirilen *Service Landscape*, bankacılık iş yeteneklerini ve servis alanlarını anlamak ve sınıflandırmak için kullanılabilecek bir sektör referansıdır [20].

Bir core banking sisteminde müşteri bilgileri, hesap yönetimi, ödeme talimatları, işlemlerin gerçekleştirilmesi ve finansal kayıtların oluşturulması gibi sorumlulukları ele alırken BIAN'daki tanımlardan faydalanabiliriz. Ancak burada yer alan her servis alanını bağımsız bir microservice'e veya veritabanına dönüştürmemiz gerekmiyor. Bir iş yeteneğini kavramsal olarak ayrı ele almamız, onu ayrı bir servis olarak çalıştırmamız gerektiği anlamına gelmiyor.

Peki bir finansal işlemi hem veritabanına kaydetmemiz hem de başka sistemlere bildirmemiz gerekiyorsa nelere dikkat etmeliyiz?

Bir para transferi isteği aldığımızı, işlemi yerel veritabanımızda başarıyla tamamladığımızı fakat sonucu döndürürken bağlantı problemi yaşadığımızı düşünelim. İstemci, işlemin gerçekleşip gerçekleşmediğini bilemediği için aynı isteği tekrar gönderiyor. Sistemimiz işlemi ikinci kez gerçekleştirirse ne olacak? Uygulamamız işlemi kaydettikten sonra, mesaj altyapısına (*message broker*) bildirim gönderemeden kapanırsa diğer sistemler tamamlanan işlemden nasıl haberdar olacak?

Bu problemler yapay zekâ ile birlikte ortaya çıkmadı. Jim Gray'in 1981 tarihli *The Transaction Concept: Virtues and Limitations* adlı çalışması işlemlerin atomikliği, tutarlılığı ve kalıcılığı gibi temel özellikleri ele alıyordu [21]. Hector Garcia-Molina ve Kenneth Salem'in 1987 tarihli *Sagas* makalesi ise uzun süren işlemleri daha küçük adımlara bölmeyi, bir adım başarısız olduğunda da önceki adımların etkisini telafi edici işlemlerle (*compensating transactions*) gidermeyi öneriyordu [22]. Günümüzde dağıtık sistemlerde yararlandığımız Transactional Outbox gibi desenler de veritabanına kaydedilen bir değişikliğin diğer sistemlere bildirilmeden kalmasını önlemeyi amaçlıyor [23].

Aynı işlem kimliğiyle tekrar gönderilen isteklerin ikinci bir finansal harekete yol açmaması (idempotency), muhasebe kayıtlarının tutarlılığı, eş zamanlı işlemlerin birbirlerini nasıl etkilediği ve farklı sistemlerdeki kayıtların mutabakatı gibi konuları AI'a kod yazdırmaya başlamadan önce düşünmemiz gerekiyor.

Her finansal işlemi dağıtık bir işlem veya Saga olarak tasarlamak doğru olmayacaktır. Borç ve alacağın eşit olması gibi her koşulda geçerli kalması gereken kuralları (*invariants*) korumak için tek bir veritabanı transaction'ı çoğu zaman daha basit bir başlangıçtır. Outbox kullanılması mesajın yalnızca bir kez teslim edileceği anlamına gelmez. Bir Saga'daki telafi edici işlem de gerçekleşmiş bir finansal hareketin veritabanından silinmesiyle aynı şey değildir. Bu ayrımları yaparken hem domain'e hem de yazılım mimarisine ilişkin birikimimizden yararlanıyoruz.

Örneğin ajandan doğrudan bir para transferi API'si geliştirmesini istemek yerine önce hangi referans modellerden faydalanacağımızı, muhasebe kayıtlarının nasıl dengeleneceğini ve hangi adımların aynı transaction içinde tamamlanması gerektiğini tartışabiliriz. Aynı işlem kimliğinin tekrar gönderilmesi, eş zamanlı iki talebin gelmesi ve bir mesajın birden fazla kez teslim edilmesi halinde sistemin nasıl davranması gerektiğini örneklerle tarif edebiliriz. Böylece veritabanı şeması ve API geliştirilmeden önce değerlendirebileceğimiz bir tasarım elde ederiz.

AI bu desenlerin açıklamalarını ve uygulama örneklerini üretebilir. Ancak geliştirdiğimiz sistemin hangi koşullarda hangisine ihtiyaç duyduğunu belirlemek ve finansal kuralları ilgili uzmanlarla doğrulamak bizim sorumluluğumuzdur.

## Desen bilgisini geliştirme sürecine nasıl yansıtabiliriz?

Desenleri uzun yıllardır insanlar arasında ortak bir iletişim dili olarak kullanıyoruz. Şimdi bu dilden AI ajanlarıyla iletişim kurarken de faydalanabiliriz.

Bir ajana yalnızca "Yeni bir ödeme yöntemi ekle" demek ile "Mevcut ödeme portunun sözleşmesini ve siparişe ilişkin iş kurallarını değiştirmeden yeni bir adapter geliştir" demek arasında önemli bir fark var. İkinci durumda önceki mimari tercihlerimizi yeni geliştirmeye de taşıyabiliyoruz.

Ancak projemizin kaynak kod deposuna eklediğimiz bir Markdown dosyasına "DDD ve Hexagonal Architecture kullan" yazmamız, bu mimariyi tek başına güvence altına almayacaktır.

OpenAI'da Ryan Lopopolo'nun Şubat 2026'da yayımladığı *Harness Engineering* başlıklı yazı, Codex ajanlarıyla geliştirilen bir ürüne ilişkin mühendislik deneyimlerini aktarıyor. Yazıda mimari bağımlılıkların ve katman sınırlarının otomatik olarak kontrol edilmesinden bahsediliyor. Ekip, ajanın yalnızca mimari dokümantasyona uymasını beklemek yerine belirli yapısal kuralları otomatik çalışan kontrollerle güvence altına almayı tercih etmiş [24].

Dente, Satriani ve Papotti'nin 2026 yılında yayımladıkları *Constraint Decay* başlıklı ön baskı makalesinde sekiz web framework'üyle gerçekleştirilen toplam 100 backend geliştirme görevinde AI ajanlarının mimari, veritabanı ve ORM tercihleri gibi yapısal gereksinimlere ne ölçüde uyabildiği inceleniyor. Araştırmaya göre geliştirilecek işlev aynı kalsa bile bu tür gereksinimler çoğaldıkça ajanların başarı oranı belirgin biçimde düşüyor [25].

Gloaguen ve arkadaşlarının aynı yıl yayımladıkları, AGENTS.md gibi ajanlara projeyi ve kurallarını anlatan dosyaları inceleyen araştırmada ise bu dosyaların görev başarı oranlarını genel olarak artırmadığı, modeli çalıştırma (*inference*) maliyetini ise ortalama yüzde 20'den fazla yükselttiği ortaya konuluyor. Araştırmacılar, bu dosyaların, projeye özgü ve alışılmışın dışındaki kodlama kurallarını tarif etmek için yine de faydalı olduğunu belirtiyor [26]. Başka bir ifadeyle, ajana daha fazla talimat vermek otomatik olarak daha iyi sonuçlar almamızı sağlamıyor.

Bu çalışmalar doğrudan DDD veya Hexagonal Architecture kullanımının AI kodlama ajanlarının performansını artırdığını kanıtlamıyor. Benim bu araştırmalardan çıkardığım sonuç, önemli mimari tercihleri mümkün olduğunca açık ve sade bir biçimde ifade etmemiz, ardından üretilen yazılımın bu tercihlere uygunluğunu doğrulayabilmemiz gerektiğidir.

Örneğin ajanla bir geliştirme planı oluştururken:

- Hangi domain kavramlarının ve iş kurallarının değişmeden kalması gerektiğini tarif edebiliriz.
- Modüllerin sorumluluklarını ve aralarındaki izin verilen bağımlılıkları belirleyebiliriz.
- Yeni kodun veritabanındaki kayıtları doğrudan değiştirmesi yerine mevcut servisleri ve arayüzleri kullanmasını isteyebiliriz.
- Önemli mimari kararları kayıt altına alabilir, bunların hangi durumlarda yeniden değerlendirilmesi gerektiğini belirleyebiliriz.
- Mimari bağımlılıkları, iş kurallarını ve kritik hata senaryolarını testlerle güvence altına alabiliriz.

Son maddede yalnızca birim testlerinden bahsetmiyorum. Örneğin domain katmanının belirli bir ORM kütüphanesine bağımlı hale gelmediğini mimari testlerle kontrol edebiliriz. Bir para transferi isteğini iki kez göndererek ikinci bir finansal hareketin oluşmadığını entegrasyon testleriyle doğrulayabiliriz. Mesajlaşma altyapısında yaşanacak kesintilerin kayıt bütünlüğünü bozmadığını da test etmemiz gerekebilir.

Burada daha önce [Spec-Driven Development'tan Formal Spec-Driven Development'a]({% post_url 2026-08-31-ai-formal-spec-driven-development %}) başlıklı yazımda tartıştığım bir düşüncenin mimari açıdan da karşılığını görüyoruz: Spesifikasyonlar yalnızca geliştirilecek yazılımı tarif etmekle kalmamalı, üretilen yazılımın hangi koşullarda kabul edilebileceğini de belirlemelidir [27].

## Bu bilgiye kimlerin ihtiyacı var?

Yazılım alanında eğitim alan öğrenciler ve mesleğe yeni başlayan geliştiriciler, desenleri öğrenerek mesleki hayatlarında henüz karşılaşmadıkları bazı problemleri daha erken tanıyabilirler.

Bir öğrencinin Hexagonal Architecture kullanarak geliştirdiği ilk projesinde gerçekten iki farklı veritabanı teknolojisine ihtiyacı olmayabilir. Ancak aynı iş kuralını bir web API'si, bir komut satırı uygulaması ve doğrudan bir test üzerinden çalıştırmayı denediğinde bağımlılıkları ayrıştırmanın neden faydalı olduğunu çok daha iyi anlayabilir. AI, bu tür deneyleri daha kısa sürede gerçekleştirmesine yardımcı olabilir.

Daha önce [AI Çağında Junior Geliştiricileri Kaybetmemeliyiz]({% post_url 2026-08-27-apprenti-junior-devs %}) ve [Yazılım Mesleğinde Akran Öğrenimi]({% post_url 2026-12-21-akran-ogrenimi %}) başlıklı yazılarımda üzerinde durduğum öğrenme süreçleri açısından da bu tür çalışmaların oldukça faydalı olabileceğini düşünüyorum [28] [29]. Örneğin aynı uygulamayı basit katmanlı bir yapıyla ve Ports and Adapters yaklaşımıyla geliştiren iki öğrencinin karşılaştıkları problemleri birlikte tartışmaları, yalnızca mimari yaklaşımların isimlerini ve klasör yapılarını öğrenmelerinden çok daha değerli olabilir. Uygulamaya başlangıçta öngörmedikleri bir gereksinim ekleyip bunun yol açtığı değişikliklerin kapsamını da karşılaştırabilirler.

Mesleğe yeni başlayan bir geliştirici, bunlara ek olarak ajanların mevcut bir projeye eklediği kod üzerinde küçük deneyler yapabilir. Ajanın bir sorumluluğu neden belirli bir modüle yerleştirdiğini araştırabilir ve farklı bir yerleşimin ne tür bağımlılıklar oluşturacağını inceleyebilir. Böylece yalnızca mevcut mimarinin nasıl çalıştığını değil, hangi problemlerden kaçınmak için tasarlandığını da öğrenebilir.

Yıllardır yazılım geliştiren ancak bu yaklaşımları doğrudan inceleme fırsatı bulamamış olan geliştiriciler için durum biraz farklı. Büyük ihtimalle bu desenlerin çözüm önerdiği problemlerin pek çoğuyla zaten karşılaştılar. Belki bazılarını kendi yöntemleriyle çözdüler. Mevcut deneyimlerini desenlerin sunduğu ortak dille ilişkilendirmeleri, bu bilgi birikimini başka bağlamlara ve AI ajanlarına daha kolay aktarabilmelerini sağlayabilir. Özellikle daha önce çalışmadıkları bir iş alanında yazılım geliştirirken domain arketipleri de benzer biçimde başlangıç noktası oluşturabilir.

Citizen developer'lar, yani profesyonel yazılım geliştiricisi olmadığı halde kendi iş ihtiyaçlarına yönelik uygulamalar geliştiren kişiler içinse bu tartışmanın farklı bir boyutu var. Bir muhasebe uzmanının DDD'nin bütün taktik desenlerini bilmesi veya Onion Architecture kullanarak uygulama geliştirebilecek düzeyde programlama bilgisine sahip olması gerektiğini düşünmüyorum.

Ancak geliştirdiği bir uygulamayla ilgili olarak hangi kayıtların asıl kaynak olduğunu, kesinleşmiş kayıtların neden doğrudan değiştirilmemesi gerektiğini, hangi verinin kimin sorumluluğunda olduğunu ve kurumda zaten var olan bir servisi baştan geliştirmek yerine kullanmanın önemini bilmesi, AI ile daha bilinçli çalışmasını sağlayabilir.

Merkezi BT ekipleri de citizen developer'lara sundukları geliştirme ortamlarında bu birikimden faydalanabilirler. Örneğin kurumun onaylı finansal işlem API'sine dayanan bir uygulama şablonu, iş kullanıcısını kendi muhasebe kayıt mekanizmasını oluşturmak zorunda kalmaktan kurtarabilir.

[Frankenstein Yazılımlar]({% post_url 2026-10-03-ai-frankenstein-software %}) başlıklı yazımda citizen development ile birlikte ortaya çıkabilecek mühendislik sorumluluğu problemine değinmiştim [30]. Burada bütün iş kullanıcılarının birer yazılım mühendisine dönüşmesini önermiyorum. Kendi iş alanlarına ilişkin bilgilerini, yazılım mühendisliğindeki birikimle daha etkin biçimde bir araya getirebilmelerinin önemli olduğunu düşünüyorum. Özellikle kritik finansal işlemleri gerçekleştiren sistemlerde domain uzmanlarının katılımına, profesyonel mühendislik desteğine ve bağımsız kontrollere ihtiyaç duymaya devam edeceğiz.

## Geçmişin birikimini neden yeniden keşfetmek zorunda kalalım?

Yazılım üretme biçimimizin değişmesi, yıllar içinde karşılaştığımız bütün yazılım mühendisliği problemlerinin ortadan kalktığı anlamına gelmiyor. Bankacılık, muhasebe veya üretim gibi alanlarda geliştirdiğimiz yazılımlarla modellemeye çalıştığımız iş dünyası da AI ile yazılım geliştirmeye başlamamızla birlikte bütünüyle değişmedi.

Bence bugün desenleri öğrenmemiz için geçmiştekilere ek olarak önemli bir gerekçemiz daha var. Eskiden bu birikimden ağırlıklı olarak kendi yazdığımız kodu daha iyi tasarlayabilmek için faydalanıyorduk. Bugün aynı bilgi, bizim yerimize kod yazan ajanları yönlendirebilmemiz, onların yaptığı tercihleri anlayabilmemiz ve geliştirdiğimiz yazılım üzerinde sonraki çalışmaları daha bilinçli biçimde gerçekleştirebilmemiz açısından da değer taşıyor.

Elbette önümüzdeki yıllarda AI destekli yazılım geliştirme faaliyetlerine özgü yeni desenler ortaya çıkacaktır. Belki bugün yaygın olarak kullandığımız bazı desenlerin önemi azalacaktır. Ancak yeni bir geliştirme yöntemine geçmiş olmamız, geçmişin mühendislik deneyimlerini bir kenara bırakmamızı gerektirmiyor.

Özellikle yıllar boyunca geliştirmeye devam edeceğimiz kurumsal iş yazılımlarında AI'ın bugün kaç satır kod üretebildiğinden daha önemli bir konu var: Yarın aynı yazılımı geliştirmeye devam ettiğimizde bugün alınan kararların ne anlama geldiğini bilecek miyiz? Desenleri öğreniyor olmamız, bu kararların tamamını kendimizin almasını veya kodun tamamını kendimizin yazmasını gerektirmiyor. Asıl ihtiyacımız, bu kararları anlamlandırabilmek, gerektiğinde sorgulayabilmek ve sonraki geliştirmelere bilinçli biçimde taşıyabilmektir.

## Nereden başlayabiliriz?

Bu yazıda bahsettiğim birikimin bir bölümü, ajanların ihtiyaç duyduğunda okuyabildiği açık kaynak *skill* dosyalarına da aktarılmaya başladı:

- **Ortak dil ve mimari kararlar:** Matt Pocock'un [*domain-modeling*](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md) skill'i, projedeki kavramları netleştirmeye ve önemli mimari kararları kayıt altına almaya yardımcı oluyor.
- **Mimari desenler:** [*wshobson/agents*](https://github.com/wshobson/agents/tree/main/plugins/backend-development/skills) deposunda DDD, Hexagonal Architecture, CQRS, Event Sourcing ve Saga gibi yaklaşımları ele alan skill'ler var.
- **Desenlerin belirli bir teknolojide uygulanması:** Aaron Stannard'ın [*dotnet-skills*](https://github.com/Aaronontheweb/dotnet-skills) deposu .NET geliştiricilerine yönelik. CQRS, Value Object ve Outbox gibi desenlerin bu ekosistemde nasıl uygulanabileceğine ilişkin örnekler de içeriyor.
- **Domain bilgisi:** Henüz çok yeni ve az bilinen [*fintech-skills*](https://github.com/felipealvarenga/fintech-skills), çift taraflı kayıt ve idempotency gibi finansal kuralları ajanlara aktarmayı deniyor.

Bunları hazır çözüm olarak değil, inceleyip kendi projenize uyarlayacağınız birer başlangıç noktası olarak görmenizi öneririm. Bir skill'i kurmadan önce okumak, hem ajana ne söylediğinizi bilmek hem de bu desenleri öğrenmek için iyi bir fırsat.

## Kaynaklar

1. Ali Özgür, 25 Aralık 2026: [Döngüde İnsan Var, Peki Muhakeme Kimde?]({% post_url 2026-12-25-dongude-insan-var-muhakeme-kimde %})
2. Christopher Alexander, Sara Ishikawa, Murray Silverstein ve diğerleri, Oxford University Press, 1977: [*A Pattern Language: Towns, Buildings, Construction*](https://www.oup.com.au/books/general-interest/art-technology/9780195019193)
3. Kent Beck, Ward Cunningham, OOPSLA-87 Workshop, 1987: [*Using Pattern Languages for Object-Oriented Programs*](https://c2.com/doc/oopsla87.html)
4. Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides, Addison-Wesley, 1994 (telif yılı 1995): [*Design Patterns: Elements of Reusable Object-Oriented Software*](https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780321770462)
5. Martin Fowler: [*Writing Software Patterns*](https://martinfowler.com/articles/writingPatterns.html)
6. Lutz Prechelt, Barbara Unger, Walter F. Tichy, Peter Brössler, Lawrence G. Votta, IEEE Transactions on Software Engineering, 27(12), 1134–1144, 2001: [*A Controlled Experiment in Maintenance: Comparing Design Patterns to Simpler Solutions*](https://ieeexplore.ieee.org/document/988711/)
7. Eric Evans, Addison-Wesley, 2003 (telif yılı 2004): [*Domain-Driven Design: Tackling Complexity in the Heart of Software*](https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-9780321125217); ayrıca yazarın açık erişimli [*DDD Reference*](https://www.domainlanguage.com/ddd/reference/) dokümanı
8. Alistair Cockburn, HaT Technical Report 2005.02, 2005: [*Hexagonal Architecture (Ports & Adapters)*](https://alistair.cockburn.us/hexagonal-architecture)
9. Jeffrey Palermo, Temmuz 2008: [*The Onion Architecture: Part 1*](https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/)
10. Martin Fowler, 2005: [*Event Sourcing*](https://martinfowler.com/eaaDev/EventSourcing.html) (taslak pattern açıklaması)
11. Martin Fowler, 2011: [*CQRS*](https://martinfowler.com/bliki/CQRS.html)
12. Martin Fowler, 2017: [*What do you mean by “Event-Driven”?*](https://martinfowler.com/articles/201701-event-driven.html)
13. Martin Fowler, 2015: [*Monolith First*](https://martinfowler.com/bliki/MonolithFirst.html)
14. Ali Özgür, 20 Ekim 2026: [Yazılımın Kalıcı Olması Gerekiyor mu?]({% post_url 2026-10-20-ai-disposable-software %})
15. Michael Nygard, 2011: [*Documenting Architecture Decisions*](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
16. Martin Fowler, Addison-Wesley, 1996: [*Analysis Patterns: Reusable Object Models*](https://martinfowler.com/books/ap.html); [yayınevi kaydı](https://www.informit.com/store/analysis-patterns-reusable-object-models-9780201895421)
17. Jim Arlow, Ila Neustadt, Addison-Wesley, 2003 (telif yılı 2004): [*Enterprise Patterns and MDA: Building Better Software with Archetype Patterns and UML*](https://www.informit.com/store/enterprise-patterns-and-mda-building-better-software-9780132800082)
18. Len Silverston, Wiley, gözden geçirilmiş baskı, 2001: [*The Data Model Resource Book, Volume 1: A Library of Universal Data Models for All Enterprises*](https://books.wiley.com/authors/len-silverston/vol-1-book/)
19. Martin Fowler, 2005: [*Accounting Transaction*](https://www.martinfowler.com/eaaDev/AccountingTransaction.html) (taslak pattern açıklaması); tarihsel arka plan için ICAEW kütüphanesi: [*Summa de arithmetica, 1494*](https://www.icaew.com/library/library-collection/historical-accounting-literature/highlights-of-the-collection/summa-di-arithmetica)
20. Banking Industry Architecture Network (BIAN): [*BIAN Service Landscape*](https://bian.org/deliverables/service-landscape/)
21. Jim Gray, VLDB, 1981: [*The Transaction Concept: Virtues and Limitations*](https://web.stanford.edu/class/archive/cs/cs240/cs240.1106/readings/Gray81.pdf)
22. Hector Garcia-Molina, Kenneth Salem, ACM SIGMOD, 249–259, 1987: [*Sagas*](https://www.cs.princeton.edu/research/techreps/598), DOI: 10.1145/38713.38742
23. Chris Richardson: [*Pattern: Transactional Outbox*](https://microservices.io/patterns/data/transactional-outbox.html)
24. Ryan Lopopolo, OpenAI, 11 Şubat 2026: [*Harness Engineering: Leveraging Codex in an Agent-First World*](https://openai.com/index/harness-engineering/) (mühendislik deneyimi aktarımı)
25. Francesco Dente, Dario Satriani, Paolo Papotti, arXiv:2605.06445, 2026: [*Constraint Decay: The Fragility of LLM Agents in Backend Code Generation*](https://arxiv.org/abs/2605.06445) (ön baskı)
26. Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev, Martin Vechev, arXiv:2602.11988, 2026: [*Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?*](https://arxiv.org/abs/2602.11988)
27. Ali Özgür, 31 Ağustos 2026: [Spec-Driven Development'tan Formal Spec-Driven Development'a]({% post_url 2026-08-31-ai-formal-spec-driven-development %})
28. Ali Özgür, 27 Ağustos 2026: [AI Çağında Junior Geliştiricileri Kaybetmemeliyiz]({% post_url 2026-08-27-apprenti-junior-devs %})
29. Ali Özgür, 21 Aralık 2026: [Yazılım Mesleğinde Akran Öğrenimi]({% post_url 2026-12-21-akran-ogrenimi %})
30. Ali Özgür, 3 Ekim 2026: [Frankenstein Yazılımlar: Yapay Zekâ ile Üretebildiğimiz Ama Anlayamadığımız Sistemler]({% post_url 2026-10-03-ai-frankenstein-software %})

---

{% include share_twitter_tr.html %}

---
