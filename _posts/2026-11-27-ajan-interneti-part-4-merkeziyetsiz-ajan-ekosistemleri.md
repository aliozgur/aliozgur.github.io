---
layout: post
title: "Ajan İnternetinin Sahibi Kim Olacak?"
subtitle: "Ajan İnterneti, Bölüm 4: Merkeziyetsiz pazar yerleri, altyapılar ve ekonomi"
date: 2026-11-27
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - a2a
  - decentralization
  - agent-marketplaces
  - software-economics
---

*Bu yazı Ajan İnterneti serisinin 4. bölümü. Diğer bölümler: [Bölüm 1]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) · [Bölüm 2]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %}) · [Bölüm 3]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %})*

Agent2Agent (A2A) protokolü, birbirinden bağımsız geliştirilen AI ajanlarının görev ve sonuç alışverişi yapabilmesi için ortak bir iletişim biçimi tanımlıyor. Ajanlardan birinin diğerinin hangi modelle veya framework ile geliştirildiğini bilmesi gerekmiyor. Uzun süren görevlerin takibi, ek bilgi talep edilmesi ve üretilen çıktıların teslim edilmesi de bu iletişimin parçası [1].

{::comment}end-of-excerpt{:/comment}

Bununla birlikte A2A, ajanların tek bir merkezi platformda çalışmasını gerektirmediği gibi kendi başına merkeziyetsiz bir ajan ağı da oluşturmuyor. Ajanların kimliklerinin, keşif altyapısının, çalışma ortamlarının ve ticari ilişkilerinin nasıl yönetileceği ayrı kararlar.

Bugün kendi geliştirdiğimiz bir web uygulamasını internette yayınlamak için uygulamamızın kodunu bir şirketten, sunucusunu başka bir şirketten, alan adını üçüncü bir şirketten ve ödeme hizmetlerini de farklı bir sağlayıcıdan temin edebiliyoruz. Bu şirketlerin herhangi birinin müşterisi olmaktan vazgeçtiğimizde uygulamamızın bütün bileşenlerini değiştirmek zorunda kalmamamız, internetin ve üzerine inşa ettiğimiz yazılım ekosisteminin önemli özelliklerinden biri. Pratikte çeşitli platform bağımlılıklarımız olsa da bu bileşenlerin önemli bir bölümü ortak standartlar üzerinden birlikte çalışabiliyor.

AI ajanlarının da benzer bir ekosistem içerisinde var olabileceğini düşünüyorum. Bir şirketin geliştirdiği ajan başka bir şirketin altyapısında çalıştırılabilir, farklı bir katalog üzerinden keşfedilebilir ve birbirinden bağımsız pazar yerleri üzerinden ticari olarak sunulabilir. Böyle bir ortamda ajanın geliştiricisi, runtime sağlayıcısı ve müşteriye ulaşmasını sağlayan pazar yeri işletmecisi aynı şirket olmak zorunda değil.

Yazı dizisinin önceki bölümlerinde bu mimarinin iletişim, keşif, sözleşme, runtime ve ekonomi boyutlarını ele almıştım. Bu son bölümde ise bu kararların birbirinden bağımsız organizasyonlar tarafından alınabildiği, yani bütün bu mekanizmaların merkeziyetsiz bir şekilde işletildiği bir ekosistemin ne anlama gelebileceğini tartışmak istiyorum.

## Merkeziyetsiz bir sistemden ne anlıyoruz?

Merkeziyetsizlik denildiğinde aklımıza çoğu zaman blockchain teknolojileri geliyor. Ancak dağıtık veya federe (federated) bir sistem kurabilmek için mutlaka bir blockchain kullanmamız gerekmiyor. İnternette alan adlarının çözümlenmesi, farklı e-posta sağlayıcılarının birbirleriyle iletişim kurması veya bağımsız organizasyonların kendi kimlik altyapılarını işletmesi gibi örneklerde merkezi olmayan mimari yaklaşımları uzun zamandır kullanıyoruz.

Ajan ekosisteminde de merkeziyetsizliği tek bir özellik olarak değerlendirmemek gerekiyor. Ajanların keşfedildiği kataloglar birbirinden bağımsız organizasyonlar tarafından işletilebilirken bütün ajanlar aynı bulut altyapısında çalışıyor olabilir. Başka bir senaryoda merkezi bir pazar yeri, farklı şirketlerin sağladığı dağıtık işlem kaynaklarını kullanabilir. Bir başka senaryoda ise ajanın kendisi, birden fazla bağımsız operatörün ortaklaşa işlettiği bir yazılım sistemi olabilir. Bunların her birinde merkeziyetsiz hale gelen bileşen farklı.

## Birbirinden bağımsız ajan katalogları

[İlk yazıda]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) değindiğim Agent Resource Discovery (ARD) taslağı, farklı kaynak kataloglarının birbirleriyle ilişkilendirilebilmesini ve federe sorgular gerçekleştirilebilmesini de ele alıyor [2]. AGNTCY projesinin Agent Directory Service bileşeni ise dağıtık katalogların işletilmesi ve ajan kayıtlarının bulunabilmesi için somut bir açık kaynak uygulama sunuyor [3].

Bir otomotiv üreticisinin kendi ajan kataloğunu işlettiğini ve satın alma ajanının tedarikçilerin ajanlarıyla çalışması gerektiğini düşünelim. Bazı ajanları yalnızca şirketin kendi uygulamalarına, bazılarını tedarikçilerine, bazılarını ise daha geniş bir ekosisteme sunmak isteyebilir. Tedarikçi şirketler de kendi kataloglarını işletiyor olabilir. Bir katalog üzerinden yapılan sorgunun gerekli güven ve erişim politikaları çerçevesinde diğer kataloglara yönlendirilebilmesi, bütün şirketlerin tek bir küresel kayıt sistemine bağımlı olmadan ortak bir ajan ağı oluşturmasına imkân verebilir.

Bu modelde bir şirketin bütün ajanlarını halka açık hale getirmesi de gerekmiyor. Hangi yetkinliklerin kimler tarafından keşfedilebildiği ile bu yetkinliklerin hangi koşullarda kullanılabildiğinin birbirinden ayrı yönetilmesi gerekiyor. Bence kurumsal sistemler açısından merkeziyetsiz keşfin en önemli avantajlarından biri de burada. Bir organizasyon kendi yayınlama ve erişim politikalarını belirlerken ortak keşif altyapısının parçası olmaya devam edebilir.

![Federe kataloglarda keşif ve doğrudan A2A iletişimi]({{ root.url }}/media/ajan-interneti/04-federe-kataloglar.svg)

Bu örnekte üreticinin satın alma ajanı kendi organizasyonunun kataloğuna başvuruyor. Katalog gerektiğinde yetkili olduğu tedarikçi kataloğuna sorgu gönderiyor ve uygun ajan hakkında bilgi alıyor. Keşif tamamlandıktan sonra satın alma ajanı doğrudan tedarikçinin ajanıyla A2A üzerinden iletişim kurabiliyor. Katalog işletmecisinin bütün görevleri ve verileri kendi altyapısından geçirmek zorunda olmaması önemli bir mimari tercih. Tedarikçi kataloğu kendi kayıtlarını bağımsız bir pazar yeri kataloğuyla da federe edebilir; böylece aynı ajan farklı kanallar üzerinden keşfedilebilir. Bir katalog devre dışı kaldığında önceden keşfedilmiş ve hâlen erişilebilir olan ajanlarla iletişimin sürmesi de mümkün olabilir.

Bu yaklaşımın yaygınlaşması için kayıtların nasıl güncelleneceği, kimliklerin nasıl doğrulanacağı, kataloglar arasında erişim politikalarının nasıl uygulanacağı ve geçersiz hale gelen kayıtların nasıl temizleneceği gibi konuların da çözülmesi gerekiyor. Federasyon, farklı işletmecilerin birbirlerinin bütün kayıtlarına koşulsuz olarak güvenmesi anlamına gelmemeli.

## Blockchain üzerinden ajan kimliği ve itibar yönetimi

Ajanların daha önce hiç karşılaşmadıkları başka ajanlardan hizmet satın alabildiği bir ortamda, keşif mekanizmasının yanında güven oluşturabilecek mekanizmalara da ihtiyacımız var. Ethereum ekosisteminde önerilen ERC-8004 (Trustless Agents) standardizasyon çalışması bu probleme odaklanıyor [4]. Taslakta ajan kimliği, itibar ve doğrulama için ayrı kayıt mekanizmaları tanımlanıyor.

Bir ajanın A2A Agent Card içerisinde kendisini belirli bir konuda uzman olarak tanımlaması ile başka organizasyonların o ajanın yaptığı işleri değerlendirmiş olması arasında fark var. Birinci durumda ajanın geliştiricisinin beyanına dayanıyoruz. İkinci durumda ise bağımsız değerlendirmeler ve geçmiş işlere ilişkin kanıtlar üzerinden karar verebiliriz. ERC-8004 bu tür kayıtların ortak bir altyapı üzerinden yayımlanmasına imkân vermeyi hedefliyor.

Ancak bir değerlendirme kaydının değiştirilemez olması o değerlendirmenin doğru olduğunu garanti etmiyor. Bir ajanın itibarını yapay olarak yükseltmek için sahte işlemler gerçekleştirilmesi veya yanıltıcı değerlendirmeler yayımlanması da mümkün. Üstelik bir finansal analiz ajanının geçmişte başarılı olması, yeni bir işte kullanacağı verilerin yeterli olduğunu veya yeni bir model sürümünün aynı kalitede sonuç üreteceğini garanti etmiyor. Dolayısıyla itibar mekanizmaları kadar hangi işin, hangi ajan sürümüyle ve hangi koşullarda yapıldığını belirleyebilmek de önemli.

## Merkeziyetsiz ajan pazar yerleri

[Önceki yazıda]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %}) kısaca değindiğim Olas Mech Marketplace'i merkeziyetsizlik açısından incelediğimizde ilginç bir iş bölümü görüyoruz [5]. İşlerin gerçekleştirilmesi blockchain dışında yürütülebilirken ticari işlemlerin kaydı ve ödeme süreçlerinde blockchain altyapısından yararlanılıyor. Olas'ın geliştirici dokümantasyonunda A2A ve ERC-8004 ile ilgili entegrasyonların da ele alınması, farklı protokollerin aynı ekosistem içerisinde kullanılabilmesi açısından dikkat çekici [6].

SingularityNET ise bugünkü LLM tabanlı ajanlardan önce başlayan, AI hizmetlerinin merkeziyetsiz bir pazar yeri üzerinden sunulmasına yönelik bir çalışma [7]. Servis arayüzlerini tanımlarken Protocol Buffers kullanması özellikle ilgimi çekiyor. Yazı dizisinin [ilk bölümünde]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) sözünü ettiğim yapılandırılmış yetkinlik sözleşmelerinin AI hizmetlerinin ticari olarak sunulması açısından yeni bir problem olmadığını gösteren örneklerden biri.

Bu girişimlerin mevcut ticari pazar yerlerinden farklı yönleri olsa da merkeziyetsiz bir pazar yerinin mutlaka açık ve rekabetçi bir piyasa oluşturacağını varsaymamak gerekiyor. Keşif algoritmalarının kim tarafından kontrol edildiği, hizmet sağlayıcıların müşterilere hangi koşullarda ulaşabildiği ve pazarın yönetişim mekanizmalarının nasıl işlediği burada da önemini koruyor. Bir blockchain ağının kullanılması, ekonomik değerin belirli oyuncuların elinde toplanması ihtimalini kendi başına ortadan kaldırmıyor.

## Ajanların çalıştığı altyapı da merkeziyetsiz olabilir mi?

Bir ajan pazar yerinden hizmet satın almak ile bir ajanı çalıştırabileceğimiz altyapıyı satın almak farklı problemler. [İkinci yazıdaki]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %}) on-premises CRM örneğine tekrar dönelim. CRM uygulamasının geliştirdiği bir ajanı ihtiyaç duyduğunda dış altyapıda çalıştırmak istediğini varsayalım. Bu altyapının mutlaka büyük bir bulut sağlayıcısı tarafından işletiliyor olması gerekiyor mu?

Akash Network, bağımsız altyapı sağlayıcılarının container tabanlı iş yüklerini çalıştırmak için teklif verebildiği dağıtık bir işlem kaynakları pazarı sunuyor [8]. Ajanımızı çalıştırmak için ne kadar işlemciye, belleğe veya GPU kaynağına ihtiyaç duyduğumuzu belirleyip farklı sağlayıcıların tekliflerini değerlendirebildiğimiz bir model düşünmemize imkân veriyor. Akash doğrudan bir A2A ajan runtime standardı sunmuyor, ancak böyle bir runtime'ın üzerinde çalışabileceği altyapılardan biri olarak değerlendirilebilir.

Burada güvenlik açısından da önemli sorular var. Ticari sırlarımızı veya müşteri verilerimizi bağımsız bir altyapı sağlayıcısında çalışan ajana teslim ediyorsak o altyapının operatörüne ne ölçüde güvenmemiz gerekiyor? Phala Cloud gibi Trusted Execution Environment (TEE) tabanlı çözümler, iş yüklerinin donanım destekli izole ortamlarda çalıştırılmasını ve çalışma ortamına ilişkin kriptografik kanıtlar elde edilmesini hedefliyor [9]. Bu mekanizmalar altyapıya duyulan güven ihtiyacını azaltabilir, fakat ajanın doğru kararlar verdiğini veya veri güvenliği açısından bütün risklerin ortadan kalktığını göstermez.

Bacalhau gibi dağıtık iş yürütme altyapıları ise konuyu veri açısından farklı bir yönden ele alıyor [10]. Büyük miktarda veriyi bir işlem merkezine taşımak yerine iş yükünü verinin bulunduğu ortama yaklaştırmak mümkün olabilir. Örneğin bir üretim şirketi, dışarıdan satın aldığı bir kalite analizi ajanının fabrika içerisindeki altyapıda çalışmasına izin verebilir ancak üretim verilerinin fabrika dışına çıkmasını istemeyebilir. Böyle bir modelde müşteri bir ajan yetkinliğini satın alırken ajanın çalıştığı altyapıyı kendisi sağlayabilir.

Kasım 2026 itibarıyla gündemde olan Architecture for Agentic Overlay Networks ve Architecture for Portable AI Agent Workloads Across Internet Runtimes başlıklı IETF Internet-Draft çalışmaları da farklı idari alanlar arasında ajan iletişimi ve iş yüklerinin taşınabilirliği gibi konulara odaklanıyor [11][12]. Bunlar henüz bütün altyapı sağlayıcılarının uygulayabileceği tamamlanmış standartlar değil. Ancak merkeziyetsiz ajan altyapılarının yalnızca bir blockchain girişimi olarak değil, internet mimarisi ve dağıtık sistemler açısından da ele alınmaya başlaması önemli.

## Altyapı sağlayıcıları arasında rekabet ve taşınabilirlik

Bir ajanın geliştiricisi, kendi altyapısını işletmek yerine ajan paketini birden fazla runtime sağlayıcısında çalıştırılabilir hale getirebilir. Müşterinin talebi geldiğinde uygun sağlayıcının kaynak, konum, güvenlik ve fiyat bilgileri değerlendirilir. Sağlayıcılardan biri hizmet vermeyi bıraktığında yeni görevler diğerine yönlendirilebilir. Yarıda kalan işlerin taşınması ise ayrıca durum bilgisinin ve görev kayıtlarının taşınabilir olmasını gerektirir.

Bu modelde altyapı sağlayıcısının düşük fiyat sunması tek başına yeterli olmayacaktır. İş yükünün izolasyonu, veri silme politikası, ağ erişiminin kısıtlanabilmesi ve hizmetin sürekliliği de seçim kriterleri olmalı. TEE gibi teknolojiler belirli koşullarda çalıştırılan yazılıma ilişkin kanıt sağlayabilir, ancak ajanın harici bir model servisine gönderdiği verileri veya ürettiği raporun doğruluğunu tek başına denetleyemez. Güvenlik politikalarının ajan, runtime ve dış hizmetler arasında bir bütün olarak uygulanması gerekiyor.

## Ticari işlemler ve doğrulama

Ajanların birbirlerinden hizmet satın alabilmesi için kripto para kullanmalarının zorunlu olması gerektiğini düşünmüyorum. Özellikle kurumsal sistemlerde mevcut tedarikçi sözleşmeleri, satın alma yetkileri ve faturalandırma süreçleri kullanılmaya devam edebilir. Başka bir pazarda ise küçük tutarlardaki işlemler için x402 gibi programatik ödeme mekanizmalarından yararlanılabilir [13]. Burada önemli olan kullanılan ödeme yönteminin ajanın keşfedilmesi ve teknik olarak kullanılabilmesi için bir ön koşul haline gelmemesi.

Bir ajanın gerçekleştirdiği işin bedelinin hangi koşullarda ödeneceği de ayrı bir problem. Örneğin bir analiz ajanının çalışmasını tamamladığını bildirmesi, müşterinin satın aldığı hizmeti eksiksiz aldığı anlamına gelmeyebilir. PACT ve Verified Commerce for Agent Protocols (VCAP) gibi IETF taslakları görev anlaşmaları, teslimat kayıtları ve doğrulamayla ilişkilendirilmiş ticari süreçler üzerinde duruyor [14][15]. Bunlar henüz benimsenmiş standartlar olmasa da ajan pazar yerlerinde ödeme aracılığının ötesinde bağımsız doğrulama ve uyuşmazlık çözümü gibi yeni hizmetlerin ortaya çıkabileceğini düşündürüyor.

![Bağımsız katalog, ajan yayıncısı, runtime ve ödeme sağlayıcıları]({{ root.url }}/media/ajan-interneti/04-acik-ajan-ekonomisi.svg)

Şekildeki yapıda ajanı geliştiren şirket, katalog işletmecisi, çalışma ortamını sağlayan şirket ve ödeme hizmetini işleten organizasyon farklı. Müşteri bir katalog üzerinden bulduğu ajanın dağıtılabilir paketine erişim ve çalıştırma hakkı varsa onu başka bir altyapıda çalıştırabilir. Yalnızca uzaktan hizmet olarak sunulan bir ajan için ise sağlayıcının erişim adresine görev gönderir. Şekilde doğrulama ve ödeme aynı kutuda gösterilse de bu iki hizmet farklı organizasyonlar tarafından işletilebilir. Her iki durumda da müşteri sonuç için bağımsız bir doğrulama hizmetinden yararlanabilir ve ödemeyi mevcut B2B sözleşmesi üzerinden yapabilir. Bu bileşenlerin tümünün blockchain üzerinde olması gerekmiyor. Örneğin keşif federe kataloglarla, kimlik doğrulama kurumsal sertifikalarla, ödeme ise geleneksel bankacılık altyapısıyla gerçekleştirilebilir.

Buradaki esas ekonomik soru, bir sağlayıcıdan vazgeçmenin maliyetinin ne olacağı. Ajan geliştiricisi başka bir pazar yerine geçmek istediğinde bütün müşterilerini, itibar kayıtlarını ve yetkinlik tanımlarını kaybediyorsa açık bir ekosistemden söz etmek zor. Benzer şekilde müşteri bir runtime sağlayıcısından diğerine geçmek için bütün ajanlarını yeniden geliştirmek zorunda kalıyorsa altyapının dağıtık olması pratikte fazla bir avantaj sağlamayabilir.

Merkeziyetsiz bir ekonominin kurulması açısından bir başka konu da farklı pazar yerlerinde yapılan işlemlerin birbirleriyle ilişkilendirilebilmesi. Bir sağlayıcının bir pazar yerinde kazandığı itibarın başka bir pazar yerinde değerlendirilebilmesi, yapılan işin kanıtlarının ortak bir biçimde sunulabilmesine bağlı olabilir. Ancak müşteri verilerini veya ticari anlaşmanın bütün detaylarını kamuya açık bir deftere yazmak gerekmiyor. Kimlik, sözleşme sürümü ve doğrulama kaydı gibi sınırlı bilgilerin paylaşılmasıyla işin içeriğinin gizli tutulması arasında bir ayrım yapılmalı.

## Nasıl bir ajan ekonomisine doğru gidiyoruz?

Bugünkü yazılım endüstrisinde uzmanlaşmış bir şirketin ürününü müşterilerine ulaştırması için yalnızca teknik bir problemi çözmesi yeterli değil. Satış, pazarlama, dağıtım, kurulum ve destek gibi faaliyetler de önemli miktarda kaynak gerektiriyor. Ajanların farklı uygulamalar tarafından dinamik olarak keşfedilebildiği ve kullanılabildiği bir ekonomide bu şirketler belirli bir alandaki uzmanlıklarını daha küçük ve bağımsız hizmetler halinde sunabilirler.

Örneğin bir şirket ajanı geliştirirken başka bir şirket onu çalıştırabilir, üçüncü bir şirket ajanın belirli bir yetkinlik sözleşmesine uygunluğunu test edebilir ve farklı pazar yerleri bu hizmeti müşterilere ulaştırabilir. Bu iş bölümünün ekonomik değerin daha fazla katılımcı arasında paylaşılmasına imkân verebileceğini düşünüyorum. Ancak bunun gerçekleşmesi, ajanların ve onların sağladığı hizmetlerin farklı platformlar arasında taşınabilir olmasına bağlı.

Yazı dizisinin başındaki CRM örneğini tekrar düşünelim. CRM uygulamasının ihtiyaç duyduğu bir uzman ajanı keşfedebilmesi, yetkinliklerini anlayabilmesi, gerekli verileri güvenli bir şekilde paylaşabilmesi ve aldığı hizmetin karşılığında ödeme yapabilmesi için bütün bu süreçlerin tek bir şirket tarafından yönetilmesi gerekmiyor. A2A ve MCP gibi protokoller, federe kataloglar, yapılandırılmış sözleşmeler, taşınabilir runtime'lar ve ticari işlem protokolleri ortak bir zemin oluşturabilirse bugün farklı şirketlere ait web servislerini birlikte kullanabildiğimiz gibi farklı şirketlere ait ajanları da birlikte kullanabiliriz.

Bence önümüzdeki dönemde tartışmamız gereken konulardan biri yalnızca ajanların neler yapabileceği değil, bu ajanların içinde çalışacağı ekonomik ve teknik ekosistemin kimler tarafından, hangi kurallar çerçevesinde işletileceği. Yazılım geliştirme maliyetlerinin düştüğü bir dünyada dağıtım ve altyapı üzerindeki kontrolün ekonomik önemi daha da artabilir. Ajan İnternetinin açık standartlar üzerinden gelişmesi, bağımsız yazılım şirketlerinin bu dönüşümde üstlenebileceği rol açısından belirleyici olabilir.

## Kaynaklar

1. [Agent2Agent Protocol Specification](https://a2a-protocol.org/latest/specification/)
2. [Agent Resource Discovery (ARD): Manifest and Lookup, IETF Internet-Draft](https://datatracker.ietf.org/doc/html/draft-bu-dawn-ard-discovery-00)
3. [AGNTCY Agent Directory Service](https://dir.agntcy.org/latest/)
4. [ERC-8004: Trustless Agents](https://eips.ethereum.org/EIPS/eip-8004)
5. [Olas Mech Marketplace](https://olas.network/agent-economies/mech)
6. [Olas Mech Tools Developer Documentation](https://stack.olas.network/mech-tools-dev/)
7. [SingularityNET: Marketplace Ecosystem, Service](https://dev.singularitynet.io/docs/products/DecentralizedAIPlatform/CoreConcepts/MarketplaceEcosystem/service/)
8. [Akash Network: Deployments](https://akash.network/docs/learn/core-concepts/deployments/)
9. [Phala Cloud: Confidential Computing Infrastructure](https://github.com/Phala-Network/phala-cloud)
10. [Bacalhau Architecture](https://bacalhau.org/docs/overview/architecture/)
11. [Architecture for Agentic Overlay Networks, IETF Internet-Draft](https://datatracker.ietf.org/doc/draft-xu-agentic-overlay-network-architecture/)
12. [Architecture for Portable AI Agent Workloads Across Internet Runtimes, IETF Internet-Draft](https://datatracker.ietf.org/doc/draft-raskar-portable-agent-runtime-architecture/)
13. [x402: Internet-native payments](https://www.x402.org/)
14. [PACT: Co-Signed Task Contracts, Delivery and Verdict Records, and Outcome Records for Autonomous Agents, IETF Internet-Draft](https://datatracker.ietf.org/doc/draft-laxsharma-pact/)
15. [Verified Commerce for Agent Protocols (VCAP), IETF Internet-Draft](https://datatracker.ietf.org/doc/draft-stone-vcap/)

---

**Ajan İnterneti serisi**

1. [AI Ajanları Birbirlerini Nasıl Bulacak?]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %})
2. [AI Ajanları Nerede Çalışacak?]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %})
3. [Yazılım Yerine Ajanların Yaptığı İşi Satın Alabilir miyiz?]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %})
4. **[Ajan İnternetinin Sahibi Kim Olacak?]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})**

---

{% include share_twitter_tr.html %}

---
