---
layout: post
title: "Yazılım Yerine Ajanların Yaptığı İşi Satın Alabilir miyiz?"
subtitle: "Ajan İnterneti, Bölüm 3: Ajan pazar yerleri ve yazılım ekonomisi"
date: 2026-11-26
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - a2a
  - agent-marketplaces
  - software-economics
---

*Bu yazı Ajan İnterneti serisinin 3. bölümü. Diğer bölümler: [Bölüm 1]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) · [Bölüm 2]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %}) · [Bölüm 4]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})*

Agent2Agent (A2A) protokolü, birbirinden bağımsız geliştirilen AI ajanlarının ortak bir iletişim biçimi üzerinden iş birliği yapmasını hedefliyor. Bir ajan başka bir ajana doğal dilde bir görev ve bu görevle ilgili verileri gönderebiliyor, işin ilerleyişini takip edebiliyor ve sonuçları alabiliyor. Bu sayede bir uygulama geliştiricisinin hizmet aldığı her ajan için farklı bir iletişim mekanizması geliştirmesi gerekmiyor [1].

{::comment}end-of-excerpt{:/comment}

Bu yaklaşımın teknik olduğu kadar ekonomik sonuçları da olabilir. Ajanlar farklı şirketler tarafından geliştiriliyor ve ortak bir protokol üzerinden iş alabiliyorsa bir şirket kendi yazılımının gerçekleştiremediği bazı işler için diğer şirketlerin ajanlarından hizmet satın alabilir. A2A bu hizmetlerin nasıl talep edileceğine ilişkin bir temel sağlıyor, fakat fiyatlandırma, satın alma, ödeme ve teslimatın kabul edilmesi gibi ticari konuları tek başına çözmüyor.

Bir yazılım şirketinin geliştirdiği finansal risk analizi ürününü müşterilerine nasıl sunduğunu düşünelim. Geleneksel olarak müşterinin ürünü satın alması veya bir abonelik başlatması, kullanıcı hesaplarının oluşturulması ve ürünün müşterinin iş süreçlerine entegre edilmesi gerekiyor. Ürün bir API üzerinden sunuluyorsa bu süreç biraz daha kolaylaşabilir, ancak yine de müşterinin hangi sağlayıcıyla çalışacağına önceden karar vermesi ve entegrasyon için belli bir yatırım yapması gerekiyor.

Peki finansal risk analizi yaptırmak isteyen bir CRM uygulamasının, ihtiyacı ortaya çıktığı anda bu konuda uzmanlaşmış ajanları arayabildiği, bunların sunduğu hizmetleri ve fiyatları karşılaştırabildiği ve yalnızca ihtiyaç duyduğu analiz için ödeme yapabildiği bir ortamda bu süreç nasıl değişirdi? Üstelik bu işlemlerin önemli bir bölümünün CRM adına çalışan bir ajan tarafından gerçekleştirilebildiğini varsayalım.

Yazı dizisinin [ilk]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) [iki]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %}) bölümünde ajanların birbirlerini keşfetmesi, aralarındaki sözleşmelerin tanımlanması ve farklı altyapılarda çalıştırılabilmesi üzerine durmuştum. Bu yazıda aynı mimari dönüşümün yazılım endüstrisinin ekonomik yapısını nasıl etkileyebileceğini tartışmak istiyorum.

## Ajan pazar yerlerinde tam olarak ne satılıyor?

Bugün agent marketplace olarak adlandırılan ürünlerin hepsi aynı ekonomik modele sahip değil. Bazılarında bir ajanın prompt'ları, konfigürasyonu veya hazır iş akışları paylaşılıyor. Bunları mevcut uygulama ve eklenti mağazalarının bir uzantısı olarak değerlendirebiliriz. Bazılarında ise geliştiricinin oluşturduğu ajan yazılımı paketlenerek müşterinin veya başka bir sağlayıcının altyapısında çalıştırılmak üzere dağıtılıyor.

Bence daha ilginç olan model, ajanın kendisini satın almak yerine yaptığı işi satın aldığımız model. Örneğin müşteri olarak bir finansal analiz uygulamasına abone olmak yerine belirli bir şirketin finansal riskini değerlendirmesi için bir ajana ödeme yapabiliriz. Ajanın hangi modelle çalıştığı, nasıl geliştirildiği ve operasyonel maliyetlerini nasıl yönettiği büyük ölçüde hizmet sağlayıcısının sorumluluğunda kalır. Bizim satın aldığımız şey ise bir analiz ve bu analizin taşıması gereken özellikler olur.

Aslında kullanım başına ücretlendirilen API'ler nedeniyle yazılım dünyası bu modele bütünüyle yabancı değil. Buradaki fark, hizmetin önceden tanımlanmış bir entegrasyon üzerinden çağrılmasının zorunlu olmaması. Keşif ve sözleşme mekanizmalarının yeterince olgunlaştığı bir ortamda hizmet sağlayıcısının çalışma anında seçilebilmesi, bir ajanın işi gerçekleştirmek için başka ajanlardan hizmet satın alabilmesi ve tüm bunların bir bütçe dahilinde yönetilebilmesi mümkün olabilir.

![Ajan pazar yerinde keşif, görev ve ticari işlem akışı]({{ root.url }}/media/ajan-interneti/03-pazar-yeri.svg)

Örnekte pazar yerinin görevi yalnızca ajanların tanıtımını yapmak değil. CRM ajanı aradığı yetkinliği, bütçesini ve teslimat beklentisini ifade ediyor. Pazar yeri uygun sağlayıcıları ve teklifleri sunuyor. CRM ajanı kendi yetkileri çerçevesinde bunlardan birini seçiyor ve doğrudan A2A üzerinden görevi devrediyor. Ödemenin ne zaman gerçekleşeceği ise tarafların kabul ettiği ticari koşullara bağlı. Bu, bütün mevcut pazar yerlerinin bugün uyguladığı ortak bir akış değil, farklı ürünlerin sunduğu imkânları bir araya getiren örnek bir model.

## Ticari ürünler hangi yönde ilerliyor?

AWS Marketplace ve Amazon Bedrock AgentCore, üçüncü taraf ajanların dağıtımı, satın alınması ve yönetilen altyapılarda çalıştırılması açısından birlikte değerlendirilebilecek ürünler [2][3]. Google Cloud Marketplace de A2A üzerinden sunulan ajanların ticari hizmetler olarak dağıtılmasına yönelik mekanizmalar geliştiriyor [4]. Salesforce'un AgentExchange yaklaşımı ise ajanların ve ajan yeteneklerinin kurumsal uygulamalarla birlikte kullanılabileceği bir pazar oluşturmaya odaklanıyor [5]. Bu girişimler önemli, çünkü AI ajanlarının dağıtımının artık yalnızca bir geliştirme framework'ü veya model sağlayıcısı problemi olarak görülmediğini gösteriyor.

Büyük platformların dışında da farklı yaklaşımlar var. Fetch.ai'ın Agentverse ürünü ajanların geliştirilmesi, yayınlanması, keşfedilmesi ve çalıştırılması gibi konuları bir arada ele alıyor [6]. A2A Cloud ise ajan hizmetlerinin listelenmesi ve çağrı başına ücretlendirilmesi üzerine bir pazar yeri yaklaşımı sunuyor [7]. Olas'ın Mech Marketplace ürünü de ajanların diğer ajanlardan iş talep edebildiği ve hizmetlerin karşılığında ödeme yapılabildiği bir model üzerine kurulmuş [8]. Olas'ın merkeziyetsiz pazar yeri yaklaşımına [bir sonraki yazıda]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %}) daha ayrıntılı değineceğim.

Bu ürünleri karşılaştırırken dikkat edilmesi gereken noktalardan biri, pazar yerinde bir ajanın listelenmesi ile başka bir ajanın o hizmeti herhangi bir insan müdahalesi olmadan satın alabilmesinin aynı şey olmadığı. Kurumsal bir ortamda ürünün satın alınması, güvenlik değerlendirmesinden geçirilmesi ve yetkilerinin tanımlanması gerekebilir. Dolayısıyla bugünkü pazar yerlerinin hepsinin çalışma anında otomatik olarak hizmet sağlayıcısı seçilen açık bir ekonomiyi desteklediğini söyleyemeyiz.

## Bir ajanın fiyatı nasıl belirlenir?

Yazılım ürünlerinin fiyatlandırılması konusunda yıllardır kullanıcı sayısı, cihaz sayısı, lisans süresi ve kullanım miktarı gibi kriterlerden yararlanıyoruz. Ajanların yaptığı işler söz konusu olduğunda bunlara yeni kriterlerin eklenmesi şaşırtıcı olmaz. Bir ajanın ürettiği sonucun niteliği, işi ne kadar sürede tamamladığı, sonucun bağımsız olarak doğrulanıp doğrulanmadığı ve gerektiğinde bir uzmanın değerlendirmesinden geçip geçmediği fiyatı etkileyebilir.

Örneğin aynı şirket için finansal risk değerlendirmesi yapabilen iki ajan olduğunu varsayalım. İlk ajan yalnızca kamuya açık verileri kullanıyor ve birkaç saniye içerisinde genel bir değerlendirme sunuyor. İkinci ajan müşterinin finansal tablolarını inceliyor, ücretli veri kaynaklarına erişiyor ve değerlendirmesinde kullandığı bilgilerin kaynaklarını da sonuçla birlikte sunuyor. İki ajanın da aynı başlık altında listelenmesi, ekonomik açıdan aynı hizmeti sundukları anlamına gelmiyor.

Hizmet fiyatının tamamı da ajanı geliştiren şirkete kalmayabilir. Bir müşteri analizi gerçekleştirilirken CRM geliştiricisinin ajanı üç farklı uzman ajana görev devredebilir. Bu ajanlar LLM sağlayıcılarından inference hizmeti, farklı şirketlerden veri ve başka bir şirketten runtime hizmeti satın alabilir. Müşterinin ödediği tutarın bir bölümü bu hizmetlerin maliyetini karşılamak için kullanılır. Bu dağılım doğrudan pazar yeri tarafından yapılabileceği gibi CRM sağlayıcısının kendi tedarikçilerine ödeme yapması şeklinde de gerçekleşebilir. Yazılım şirketi açısından bakıldığında burada geliştirme maliyetinin yanı sıra her bir işin gerçekleştirilmesinin değişken maliyetini de hesaba katmak gerekiyor.

![Örnek hizmet bedelinin maliyet ve sağlayıcı paylarına dağılımı]({{ root.url }}/media/ajan-interneti/03-ekonomik-deger.svg)

Bu dağılım tamamen örnek amaçlı. Müşterinin bir analiz için ödediği 2,50 EUR, CRM sağlayıcısının müşteriye faturayı kendisinin kestiği durumda brüt satış geliri olabilir; ancak tamamı şirkette kalmaz. Uzman ajanlar, model ve veri hizmetleri, çalışma ortamı ve aracılık maliyetleri düşüldüğünde CRM sağlayıcısının elinde kalan tutar değişiyor. Şekildeki 0,60 EUR, diğer işletme giderleri ve vergiler düşülmeden önce CRM ve orkestrasyon için ayrılan tutarı temsil ediyor; net kâr değil. Bir sağlayıcı fiyatını artırdığında veya bir analiz beklenenden daha fazla model kullanımı gerektirdiğinde hizmetin kârlılığı da değişebilir.

Yazılım şirketinin müşteriye sabit bir fiyat sunduğu ancak dışarıdan aldığı hizmetlerin değişken fiyatlı olduğu bir modelde maliyet kontrolü ürünün temel yeteneklerinden biri haline gelebilir. Görev başlamadan önce bir üst harcama sınırı belirlemek, pahalı bir sağlayıcı yerine yeterli kalitede daha ekonomik bir sağlayıcı seçmek ve sonuç alınamayan işler için hangi maliyetlerin karşılanacağını bilmek gerekir. Ücretsiz hizmetler de bu seçimin parçası olabilir; ücretsiz kullanımın veri paylaşımı veya kullanım kotası gibi koşulları ayrıca değerlendirilmelidir.

## Bir ajana harcama yetkisi vermek

Bir insanın pazar yerinde bir ürün satın alması ile bir ajanın başka bir ajandan hizmet satın alması arasında önemli bir fark var. İkinci durumda satın alma kararını verecek yazılımın kimin adına hareket ettiğini, ne kadar harcama yapmaya yetkili olduğunu ve hangi hizmet sağlayıcılarla çalışabileceğini belirlememiz gerekiyor.

Agent Payments Protocol (AP2) bu tür işlemlerde harcama yetkisinin ve işlem kanıtlarının ifade edilmesine yönelik bir protokol [9]. x402 ise HTTP üzerinden programatik ödemelerin yapılabilmesini hedefleyen bir yaklaşım. A2A için geliştirilen x402 ödeme uzantısı da bu mekanizmanın ajanlar arası iletişimde kullanılmasına odaklanıyor [10][11].

Ancak özellikle kurumsal yazılım dünyasında her bir küçük işlemin ayrı bir ödeme işlemine dönüşmesi gerekmeyebilir. Önceden satın alınmış kullanım kredileri, şirketler arasında yapılan yıllık sözleşmeler veya ay sonunda düzenlenen toplu faturalar üzerinden de benzer bir ticari model işletilebilir. Bence burada standartlaştırılması gereken önemli konulardan biri ticari yetki ve kullanım kayıtlarının, ödeme yöntemi ne olursa olsun farklı sistemler arasında taşınabilmesi.

Ödeme yetkisi de tek başına yeterli değil. Bir ajana analiz yaptırmak için ödeme yapıyorsak, analizin hangi koşullarda tamamlanmış kabul edileceğini de bilmemiz gerekiyor. IETF Internet-Draft olarak sunulan PACT önerisi bu açıdan dikkat çekici; görev üzerinde anlaşılması, teslimat ve değerlendirme kayıtlarının tutulması gibi konuları ele alıyor [12]. Henüz tamamlanmış bir standart olmamakla birlikte teknik yetkinlik sözleşmesi ile belirli bir iş için yapılan ticari anlaşmanın farklı kavramlar olarak ele alınmasının önemli olduğunu düşünüyorum.

Bir pazar yerinde yayınlanan fiyat ile belirli bir görev için alınan teklif de aynı şey olmayabilir. Ajanın işin kapsamını gördükten sonra fiyat vermesi, görevi başlatmadan önce bu fiyatın ve teslim koşullarının kabul edilmesi gerekebilir. Örneğin beş müşterinin incelenmesiyle beş bin müşterinin incelenmesi aynı yetkinlik kapsamında olsa da maliyetleri farklıdır. [İlk yazıdaki]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) yetkinlik sözleşmesi hangi işin nasıl tarif edileceğini belirlerken burada söz konusu olan ticari anlaşma o işin hangi bedelle ve hangi kabul koşullarıyla yapılacağını belirliyor.

## Pazar yerlerinin karşılaştırılabilir hizmetler sunması

Aynı isim altında listelenen iki finansal analiz ajanının fiyatını karşılaştırmadan önce hangi hizmeti satın aldığımızı anlamamız gerekiyor. Bir pazar yerinde ajanların yalnızca açıklamaları ve kullanıcı puanları yer alıyorsa bir uygulamanın çalışma anında sağlıklı bir seçim yapması zor. Yetkinlik sözleşmesi, desteklenen veri kaynakları, teslimat süresi, veri saklama politikası ve fiyatlandırma birimi gibi bilgilerin makine tarafından okunabilir olması burada önemli.

Örneğin bir CRM şirketi müşteri kaybı analizleri için ayda belirli bir bütçe ayırabilir. Rutin değerlendirmeleri düşük maliyetli bir ajana yönlendirirken yüksek ticari değeri olan müşteriler için daha ayrıntılı ve pahalı bir hizmet tercih edebilir. Bu seçim insanın her defasında pazar yerini açıp satın alma yapmasına gerek kalmadan gerçekleşebilir, ancak şirketin önceden belirlediği harcama ve veri politikaları geçerli kalır.

Pazar yerlerinin ekonomik gücünün önemli bir kısmı da bu seçim mekanizmasını kontrol etmelerinden kaynaklanabilir. Ücretli olarak öne çıkarılan ajanların gerçekten en uygun sağlayıcılar olup olmadığı, değerlendirme puanlarının nasıl hesaplandığı ve bir ajanın birden fazla pazar yerinde aynı koşullarla listelenip listelenemediği gibi konular zaman içerisinde rekabet açısından önem kazanacaktır.

## Bağımsız yazılım şirketleri için yeni bir dağıtım kanalı mı?

Daha önce AI sağlayıcılarının aynı anda altyapı, uygulama, ajan ve dağıtım katmanlarında genişlemesinin bağımsız yazılım şirketleri için ne anlama gelebileceği üzerine yazmıştım [13]. Ajan pazar yerleri bu tartışmaya yeni bir boyut ekliyor. Belirli bir alanda uzmanlaşmış küçük bir yazılım şirketi, kendi uygulamasını binlerce müşteriye satmaya çalışmak yerine uzmanlığını başka uygulamaların ve ajanların kullanabileceği bir hizmet olarak sunabilir. Örneğin üretim sektöründe kalite problemlerinin kök neden analizinde uzmanlaşmış bir şirketin geliştirdiği ajan, farklı ERP ve MES ürünleri tarafından kullanılabilir.

Bu şirket açısından dağıtım maliyetlerinin düşmesi ve daha önce ulaşamadığı müşterilere erişebilmesi önemli bir fırsat. Fakat müşterilerin hangi ajanı kullanacağına, pazar yerindeki sıralamaların nasıl belirleneceğine ve fiyatların hangi koşullarda oluşacağına tek bir platform karar veriyorsa aynı zamanda yeni bir bağımlılık ilişkisi ortaya çıkıyor. Bir şirketin bütün gelirinin tek bir pazar yerindeki görünürlüğüne bağlı olması, bugünkü uygulama mağazalarından ve arama motorlarından bildiğimiz ekonomik sorunları yeniden gündeme getirebilir.

Dolayısıyla ajan pazar yerleri konusunda beni asıl ilgilendiren şey kaç tane ajanın listelendiği değil, bir ajanın farklı pazar yerleri üzerinden keşfedilip kullanılabilmesi ve bu pazar yerlerinin dışında da müşterilerine ulaşabilmesi. Bunun için keşif, çalışma ortamı, kimlik, ticari sözleşme ve ödeme mekanizmalarının tek bir platforma bağımlı olmaması gerekiyor.

Yazı dizisinin [son bölümünde]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %}) merkeziyetsiz ajan kataloglarının, pazar yerlerinin ve çalışma ortamlarının bu bağımlılık problemini ne ölçüde çözebileceğini tartışacağım.

## Kaynaklar

1. [Agent2Agent Protocol Specification](https://a2a-protocol.org/latest/specification/)
2. [AWS Marketplace](https://aws.amazon.com/marketplace/)
3. [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/)
4. [Google Cloud Marketplace: AI agents](https://docs.cloud.google.com/marketplace/docs/partners/ai-agents)
5. [Salesforce AgentExchange](https://www.salesforce.com/agentforce/agentexchange/)
6. [Fetch.ai Agentverse](https://www.fetch.ai/agentverse)
7. [A2A Cloud: AI Agent Marketplace](https://a2acloud.io/ai-agent-marketplace)
8. [Olas Mech Marketplace](https://olas.network/agent-economies/mech)
9. [Agent Payments Protocol (AP2)](https://ap2-protocol.org/)
10. [x402: Internet-native payments](https://www.x402.org/)
11. [A2A x402 Payments Extension](https://github.com/google-agentic-commerce/a2a-x402)
12. [PACT: Co-Signed Task Contracts, Delivery and Verdict Records, and Outcome Records for Autonomous Agents, IETF Internet-Draft](https://datatracker.ietf.org/doc/draft-laxsharma-pact/)
13. [AI Yazılım Üretimini Demokratikleştirirken Yazılım Ekonomisini Merkezileştiriyor mu?]({% post_url 2026-11-13-ai-platforms-centralizing-software-economy %})

---

**Ajan İnterneti serisi**

1. [AI Ajanları Birbirlerini Nasıl Bulacak?]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %})
2. [AI Ajanları Nerede Çalışacak?]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %})
3. **[Yazılım Yerine Ajanların Yaptığı İşi Satın Alabilir miyiz?]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %})**
4. [Ajan İnternetinin Sahibi Kim Olacak?]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})

---

{% include share_twitter_tr.html %}

---
