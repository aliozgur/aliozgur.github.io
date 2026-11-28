---
layout: post
title: "AI Ajanları Nerede Çalışacak?"
subtitle: "Ajan İnterneti, Bölüm 2: Dağıtık altyapılar ve ajan runtime'ları"
date: 2026-11-25
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - a2a
  - agent-runtime
  - distributed-systems
  - software-architecture
---

*Bu yazı Ajan İnterneti serisinin 2. bölümü. Diğer bölümler: [Bölüm 1]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) · [Bölüm 3]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %}) · [Bölüm 4]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})*

Agent2Agent (A2A), farklı ekipler tarafından farklı teknolojilerle geliştirilmiş AI ajanlarının birbirlerine görev devredebilmesi için geliştirilen bir iletişim protokolü. Bir ajan diğerine bir iş tarif edebiliyor, ek bilgi ve dosya gönderebiliyor, uzun süren işlerin durumunu takip edebiliyor ve sonuçları alabiliyor. A2A'nın ortaya çıkış gerekçesi, bu etkileşimlerin her ajan çifti için yeniden geliştirilmiş entegrasyonlara veya ortak bir geliştirme framework'üne bağlı olmaması [1].

{::comment}end-of-excerpt{:/comment}

Ancak bir ajanın A2A üzerinden erişilebilir olması ile o ajanın bir altyapıda nasıl oluşturulduğu farklı konular. A2A bize çalışır durumdaki ajanla nasıl konuşacağımızı tarif ediyor. Ajanın nerede çalıştırılacağı, kaç örneğinin oluşturulacağı, ihtiyaç duyduğu kaynakların nasıl sağlanacağı ve işi bittiğinde nasıl sonlandırılacağı ise A2A'nın kapsamı dışında kalan altyapı problemleri.

Yazılım geliştirirken kullandığımız bileşenlerin nerede çalışacağı sorusuna son yirmi yılda farklı cevaplar verdik. Bir dönem bir uygulamayı çalıştırmak için fiziksel sunucular satın almamız gerekiyordu. Sanal makinelerle birlikte altyapıyı daha esnek kullanmaya başladık, container teknolojileriyle uygulamaların dağıtımını kolaylaştırdık ve serverless mimarilerle bazı işler için sürekli çalışan bir sunucuya ihtiyaç duymamaya başladık. AI ajanlarıyla birlikte bu dönüşümün devam edebileceğini düşünüyorum.

[Önceki yazıda]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) ajanların birbirlerini nasıl keşfedebileceğini, birbirlerine nasıl iş devredebileceğini ve aralarındaki sözleşmelerin nasıl tanımlanabileceğini tartışmıştım. Bu yazıda ise başka bir varsayımı sorgulamak istiyorum. Bir AI ajanını kullanabilmek için o ajanın önceden kurulmuş ve sürekli çalışan bir servise sahip olması gerekiyor mu? Yoksa ihtiyaç duyulduğunda bir ajanı oluşturup uygun bir altyapıda çalıştırabilir, iş tamamlandığında da kullandığı kaynakları serbest bırakabilir miyiz?

## Ajanı servis olarak kullanmak ile ajanı çalıştırmak

Kendi sunucularında (on-premises) çalışan bir CRM ürünü geliştirdiğimizi varsayalım. Ürüne müşterilerin satın alma davranışlarını inceleyen, satış fırsatlarını değerlendiren ve müşteri kaybı riski konusunda öneriler üreten bir AI yeteneği eklemek istiyoruz. Bunun için erişilebilir bir hizmet olarak başka bir şirket tarafından sunulan bir ajana A2A üzerinden görev devredebiliriz. Bu durumda ajanın yazılımı, çalıştığı altyapı ve operasyonel yönetimi hizmeti sunan şirketin sorumluluğunda kalır.

Ancak CRM geliştiricisi olarak bu iş için kendi ajanımızı geliştirmiş de olabiliriz. Her müşterimizin sunucusuna bu ajanı, gerekli kütüphaneleri ve çalışma ortamını kurmak yerine, ihtiyaç ortaya çıktığında ajanı uzaktaki bir altyapıda çalıştırmayı tercih edebiliriz. Bu ikinci senaryoda dışarıdan satın aldığımız şey doğrudan analiz hizmeti değil, kendi ajanımızı çalıştırabileceğimiz bir runtime hizmeti. İlk senaryoda da sağlayıcı ajanını ihtiyaç halinde oluşturuyor olabilir; hizmeti tüketen taraf açısından bu bir uygulama detayıdır.

Ajanın hangi altyapıda çalışacağını da uygulamayı geliştirirken belirlemek zorunda olmayabiliriz. Müşterinin veri güvenliği gereksinimleri, maliyet sınırları veya kullanılacak modelin ihtiyaçları doğrultusunda bir iş için bulut altyapısını, başka bir iş için müşterinin kendi altyapısını seçebiliriz. Bu iki senaryoyu birbirinden ayırmak önemli, çünkü A2A bir ajana iş devretmemizi sağlayan iletişim protokolü olsa da ajanın nasıl oluşturulacağını veya hangi altyapıda çalıştırılacağını tanımlayan bir runtime yönetim protokolü değil.

![Ajan hizmeti kullanımı ve dinamik ajan oluşturma]({{ root.url }}/media/ajan-interneti/02-servis-ve-runtime.svg)

Şekilde iki yolun aynı CRM uygulamasında birlikte kullanılabileceği görülüyor. Örneğin CRM uygulaması müşteri verilerini yorumlamak için kendi ajanının geçici bir örneğini bir runtime sağlayıcısında oluşturabilirken, finansal risk gibi uzmanlık gerektiren bir işi doğrudan harici bir ajan hizmetine devredebilir. Kendi ajanımız için işlemci ve bellek kullanımını, harici ajan için ise hizmet bedelini ve teslim edilen sonucu takip ederiz. Bu iki farklı maliyet ve sorumluluk modelinin altyapıda birbirinden ayrılması gerekir.

## Bugün bu yönde neler yapılıyor?

Amazon Bedrock AgentCore Runtime, farklı framework'lerle geliştirilmiş ajanların yönetilen bir altyapıda çalıştırılması, oturumların izole edilmesi ve ölçeklendirilmesi gibi ihtiyaçlara yönelik bir ürün [2]. Ajanın kendi A2A arayüzünü sunabilmesi de mümkün. Bu tür yönetilen runtime'lar, her yazılım şirketinin ajanlar için ayrı bir operasyon altyapısı kurması gerekliliğini azaltabilir.

Kubernetes dünyasında ise Agent Sandbox projesi ajanların ve benzeri iş yüklerinin izole çalışma ortamlarında dinamik olarak çalıştırılabilmesine odaklanıyor [3]. Önceden hazırlanmış çalışma ortamlarının kullanılması, gerektiğinde yeni ortamlar oluşturulması ve bunların yaşam döngüsünün yönetilmesi gibi kavramlar burada önem kazanıyor. Dapr Agents ve Dapr Workflow gibi çalışmalar da ajanların uzun süren görevlerinin, durum bilgilerinin ve dağıtık iş akışlarının yönetilmesi açısından incelenmeye değer [4].

Aynı alanda dikkatimi çeken bir başka açık kaynak proje de Agent Substrate [5]. Kubernetes üzerinde çalışan bu runtime, ajanların zamanlarının büyük bölümünü model, araç veya insan yanıtı beklerken geçirdiği gözleminden yola çıkıyor. Boşta kalan ajanların bellek ve dosya sistemi durumunu anlık görüntü (snapshot) olarak saklayıp kaynaklarını serbest bırakıyor, yeni bir istek geldiğinde ajanı hazır bekleyen bir worker havuzunda kaldığı yerden devam ettiriyor. Her ajana kısa ömürlü bir kriptografik kimlik verilmesi ve API anahtarlarının ajanın izole ortamına hiç girmeden giden isteklere dışarıda eklenmesi de bu yazıda tartıştığım güvenlik gereksinimleriyle örtüşüyor. Substrate bir ajan geliştirme framework'ü değil; farklı framework'lerle geliştirilmiş ajanları OCI imajları üzerinden çalıştırabilen bir altyapı katmanı.

Bunların yanı sıra Kasım 2026'da yayımlanan Architecture for Portable AI Agent Workloads Across Internet Runtimes başlıklı IETF Internet-Draft dikkatimi çekti [6]. Ajanların tanımlanması, paketlenmesi ve farklı çalışma ortamlarında yürütülmesi problemlerini ayrı ayrı ele alan bu çalışma, henüz tamamlanmış bir runtime standardı değil. Ancak ajanların farklı sağlayıcıların altyapıları arasında taşınabilmesi konusunun bir standardizasyon problemi olarak gündeme gelmesi bence önemli.

## Taşınabilir bir ajan tanımı nasıl olmalı?

Container teknolojilerinin yazılım dünyasına sağladığı önemli avantajlardan biri uygulama geliştiricisinin, uygulamanın çalışacağı makinenin her detayını bilmek zorunda kalmamasıydı. Open Container Initiative (OCI) kapsamında geliştirilen standartlar da paketleme ve çalıştırma konularında ortak bir zemin oluşturdu [7]. Ajanlar için de benzer bir soyutlamaya ihtiyacımız olabilir, fakat yalnızca container imajının taşınabilir olması yeterli değil.

Bir ajan, çalışabilmek için belirli özelliklere sahip bir LLM'e, bazı MCP sunucularına, müşterinin verilerine erişim yetkisine ve geçici dosyalarını saklayabileceği bir alana ihtiyaç duyabilir. Bunların hangilerinin ajan paketiyle birlikte geleceği, hangilerinin runtime tarafından sağlanacağı ve hangilerinin görevi başlatan uygulama tarafından yapılandırılacağı da bir şekilde tanımlanmalı. Üstelik ajanın ne kadar süre çalışabileceği, ne kadar harcama yapabileceği ve hangi sistemlerle iletişim kurabileceği gibi kısıtlar da bu tanımın parçası olmalı.

Bence burada üç ayrı keşif probleminden söz etmek gerekiyor. İlkinde görev kabul edebilen bir ajan hizmetini bulmak istiyoruz; hizmetin arkasında sürekli çalışan bir örnek bulunması şart değil. İkincisinde ihtiyaç duyduğumuz ajan yazılımının hangi sağlayıcılar tarafından geliştirildiğini ve hangi paketlerin kullanılabilir olduğunu öğrenmek istiyoruz. Üçüncüsünde ise bu paketi çalıştırabilecek uygun runtime sağlayıcısını arıyoruz. Bunların hepsi aynı katalogda yer alabilir, ancak aynı tür kaynaklar değiller.

## Runtime seçimi de bir keşif problemi

Bir ajan paketinin farklı ortamlarda çalıştırılabildiğini varsayalım. Müşterilerden biri verilerinin Avrupa Birliği sınırları içerisinde işlenmesini istiyor, diğeri ise belirli bir model sağlayıcısına erişimin yasak olduğu bir ağda faaliyet gösteriyor. Üçüncü müşteri açısından en önemli kriter işin birkaç dakika içerisinde tamamlanması. Aynı ajan yazılımının bu üç müşteride farklı altyapılarda çalıştırılması gerekebilir.

Runtime sağlayıcılarının destekledikleri kaynakları, izolasyon özelliklerini, bölgeleri, erişilebilir model hizmetlerini ve fiyatlarını ortak bir tanım üzerinden yayımlayabildiği bir yapı bu seçimi kolaylaştırabilir. CRM uygulaması bir sağlayıcının özel API'sine göre yazılmak yerine ajan paketini, veri politikasını ve maliyet sınırını belirtebilir. Uygun ortam seçildikten sonra ajan örneği için geçici bir kimlik oluşturulur ve A2A iletişim adresi uygulamaya bildirilir. Bu henüz genel kabul görmüş bir runtime API'si değil, mevcut altyapı çalışmalarından hareketle düşündüğüm bir kullanım modeli.

Taşınabilirliğin bir başka boyutu da durum bilgisinin yönetilmesi. Bir container imajını başka bir sağlayıcıda çalıştırabilmek, yarıda kalan bir ajan görevinin orada devam edeceği anlamına gelmiyor. İşin geçmişi, ara çıktılar, yetkiler ve dış sistemlerde yapılan işlemlerin kayıtları da uygun biçimde saklanmalı. Özellikle uzun süren görevlerde çalışma ortamının yaşam döngüsü ile görevin yaşam döngüsünü birbirinden ayırmak gerekebilir.

## Dağıtık görevlerin yönetimi

Bir ajanın çalıştırılması problemini çözmek de tek başına yeterli değil. CRM uygulamasının bir müşteri değerlendirmesini, işi koordine eden bir orkestrasyon ajanına verdiğini düşünelim. Orkestrasyon ajanı müşteri kaybı riskini incelemek için bir ajana, sektörle ilgili araştırma yapmak için ikinci bir ajana görev devrediyor; doğrulanan sonuçlar ise raporlama adımında birleştirilip CRM uygulamasına dönüyor. Bu işler farklı altyapılarda yürütülebilir, farklı sürelerde tamamlanabilir ve bazıları başarısız olabilir. Bir noktada bütün sonuçların toplanması, doğrulanması ve CRM uygulamasına iletilmesi gerekiyor.

Dağıtık sistemler açısından baktığımızda burada da oldukça tanıdık problemler var. Görev durumlarının kalıcı olarak saklanması, bağlantı kesildiğinde işin devam edebilmesi, zaman aşımı, iptal, tekrar deneme ve sonuçların hangi göreve ait olduğunun belirlenmesi gibi konuları yıllardır tartışıyoruz. Ancak ajanların kendi kararlarıyla başka işler başlatabildiği sistemlerde bu problemlerin etkisi artabilir. Örneğin başarısız olduğu düşünülen bir işlemin tekrar çalıştırılması, işlem bir e-posta gönderme veya ödeme yapma eylemi içeriyorsa istenmeyen sonuçlar doğurabilir. Ajanın görevi tekrar çalıştırabilmesi ile aynı yan etkiyi tekrar yaratmasının birbirinden ayrılması gerekiyor.

AGNTCY'nin SLIM projesi güvenli dağıtık mesajlaşmaya, agentgateway ise A2A, MCP ve model trafiğinin yönlendirilmesi ve yönetilmesine yönelik çalışmalar yürütüyor [8][9]. Bunlar ajan geliştirme framework'lerinin yerine geçmekten ziyade ajanların birbirleriyle ve dış dünyayla iletişim kuracağı altyapının bileşenleri olarak değerlendirilebilir.

![Dağıtık görevlerin yürütülmesi ve sonuçların toplanması]({{ root.url }}/media/ajan-interneti/02-dagitik-gorev.svg)

Örnekteki müşteri kaybı riski analizini yapan ajanın iki dakika içinde, sektör araştırması ajanının ise on dakika içinde sonuç ürettiğini varsayalım. CRM uygulamasının bu süre boyunca açık bir bağlantı tutması gerekmez. Görev kimliği üzerinden durum sorgulayabilir; karşı taraf destekliyorsa bildirim veya akış mekanizmalarından da yararlanabilir. Orkestrasyon ajanının bulunduğu runtime kapanırsa kalıcı görev kayıtlarından hangi işlerin tamamlandığı anlaşılabilmeli. A2A görev durumlarını ifade etmek için ortak bir yapı sağlıyor; bu kayıtların güvenilir biçimde saklanması, yeniden yürütme ve kaynak yönetimi ise runtime ve orkestrasyon katmanının sorumluluğu.

Burada ortak bir görev kimliğinin bulunması bütün altyapı sağlayıcılarının aynı görev kaydını otomatik olarak paylaşacağı anlamına gelmiyor. Orkestrasyon ajanının kendi görevleri ile harici sağlayıcılara devrettiği görevleri ilişkilendirmesi, sonuçları saklaması ve gerektiğinde yeniden erişebilmesi gerekiyor. Bir sağlayıcıdan cevap alınamadığında işi bir başkasına devretmek de ilk sağlayıcının işlemi gerçekleştirmediğinden emin olunmasını veya işlemin tekrar edilmesinin güvenli olmasını gerektiriyor.

## Kurumsal yazılımlar açısından ne değişebilir?

On-premises ürün geliştiren bir yazılım şirketi için AI yetenekleri sunmanın önündeki engellerden biri müşterinin altyapısının her yeni gereksinimi karşılayamaması. Dinamik bir ajan runtime'ı ile bazı işlerin dış altyapıda gerçekleştirilmesi mümkün olabilir. Ancak bu durum müşterinin bütün verilerinin dışarıya aktarılması gerektiği anlamına gelmemeli. Ajanın ihtiyaç duyduğu verilere kısa ömürlü kimlik bilgileri ve dar kapsamlı yetkilerle, müşterinin kontrol ettiği bir veri erişim servisi üzerinden ulaşması, hangi verilerin dışarı çıkabileceğinin denetlenmesi ve gerekirse ajanın doğrudan verinin bulunduğu ortamda çalıştırılması gibi seçeneklere ihtiyacımız var.

Geçmişte altyapı soyutlamaları geliştirdiğimiz yazılımların nerede çalışacağı konusunda bize önemli bir esneklik kazandırdı. Ajanlar için de benzer bir dönüşüm yaşanabilir. Bunun için farklı ajan framework'leriyle geliştirilen yazılımların ortak çalışma ortamlarında kullanılabilmesi kadar, bu ortamların birbirleriyle rekabet edebilmesi ve müşterilerin altyapı sağlayıcılarını değiştirebilmesi de önemli. Aksi halde bir ajanı kendi altyapımızda çalıştırma zorunluluğundan kurtulurken başka bir platforma bağımlı hale gelebiliriz.

[Bir sonraki yazıda]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %}) bu mimarinin ekonomik boyutuna odaklanacağım. Ajanların ayrı ayrı keşfedilebildiği ve çalıştırılabildiği bir ortamda yazılım şirketlerinin müşterilerine tam olarak ne satacağı ve ajan pazar yerlerinin bu ekonomide nasıl bir rol oynayabileceği üzerinde duracağım.

## Kaynaklar

1. [Agent2Agent Protocol Specification](https://a2a-protocol.org/latest/specification/)
2. [Amazon Bedrock AgentCore Runtime: Deploy A2A agents](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html)
3. [Kubernetes Agent Sandbox](https://agent-sandbox.sigs.k8s.io/)
4. [Dapr Agents Documentation](https://docs.dapr.io/developing-ai/dapr-agents/)
5. [Agent Substrate](https://github.com/agent-substrate/substrate)
6. [Architecture for Portable AI Agent Workloads Across Internet Runtimes, IETF Internet-Draft](https://datatracker.ietf.org/doc/draft-raskar-portable-agent-runtime-architecture/)
7. [Open Container Initiative](https://opencontainers.org/)
8. [AGNTCY SLIM: Secure Low-Latency Interactive Messaging](https://github.com/agntcy/slim)
9. [agentgateway](https://agentgateway.dev/)

---

**Ajan İnterneti serisi**

1. [AI Ajanları Birbirlerini Nasıl Bulacak?]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %})
2. **[AI Ajanları Nerede Çalışacak?]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %})**
3. [Yazılım Yerine Ajanların Yaptığı İşi Satın Alabilir miyiz?]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %})
4. [Agent Substrate](https://github.com/agent-substrate/substrate)
5. [Ajan İnternetinin Sahibi Kim Olacak?]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})

---

{% include share_twitter_tr.html %}

---
