---
layout: post
title: "AI Ajanları Birbirlerini Nasıl Bulacak?"
subtitle: "Ajan İnterneti, Bölüm 1: A2A, keşif ve yetkinlik sözleşmeleri"
date: 2026-11-24
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - a2a
  - mcp
  - agent-discovery
  - software-architecture
---

*Bu yazı Ajan İnterneti serisinin 1. bölümü. Diğer bölümler: [Bölüm 2]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %}) · [Bölüm 3]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %}) · [Bölüm 4]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})*

Farklı ekiplerin geliştirdiği AI ajanlarını aynı uygulama içerisinde kullanmak istediğimizde, bu ajanların birbirleriyle nasıl iletişim kuracağı konusunda ortak bir zemine ihtiyaç duyuyoruz. Google tarafından başlatılan Agent2Agent (A2A) protokolü bu ihtiyaçtan hareket ediyor. Bir ajanın diğerine görev devredebilmesi, iş devam ederken ek bilgi alışverişinde bulunabilmesi, görevin durumunu takip edebilmesi ve sonuçları alabilmesi için ortak bir iletişim biçimi tanımlıyor [1]. Böylece ajanları geliştiren ekiplerin aynı framework'ü, programlama dilini veya modeli kullanması gerekmiyor.

{::comment}end-of-excerpt{:/comment}

A2A'nın çözmeye çalıştığı problem bir ajanın nasıl geliştirileceği değil, bağımsız geliştirilen ajanların nasıl birlikte çalışabileceği. Ancak iletişim kurabiliyor olmak, bir ajanın diğerini nasıl bulacağını, hangi işi yapabileceğini veya gönderilen verilerin hangi yapıda olması gerektiğini tek başına belirlemiyor. Bu yazıda protokolün sunduğu imkânlardan hareketle özellikle bu üç konu üzerinde durmak istiyorum.

Bir CRM uygulamasının müşterilerinin satın alma davranışlarını analiz etmek için bir AI ajanı kullandığını düşünelim. Ajan, müşterilerin geçmiş siparişlerini inceleyebiliyor ve satış ekibine öneriler sunabiliyor. Ancak müşterilerden birinin finansal durumunu değerlendirmesi gerektiğinde bu konuda uzmanlaşmış başka bir ajanın yardımına ihtiyaç duyuyor. CRM geliştiricisinin bu ikinci ajanı önceden tanımlamadığını, hatta böyle bir ajanın hangi şirket tarafından geliştirildiğini bilmediğini varsayalım. İlk ajan, ihtiyacını karşılayabilecek diğer ajanları nasıl bulacak, bunlardan hangisiyle çalışacağına nasıl karar verecek ve karşı taraftan ne bekleyebileceğini nasıl bilecek?

Yazılım mühendisliği açısından baktığımızda bu soruların önemli bir bölümü aslında yeni değil. Dağıtık sistemler ve servis odaklı mimariler üzerine çalışırken yıllardır servis keşfi (service discovery), arayüzler, sözleşmeler, kimlik doğrulama ve yetkilendirme gibi kavramlarla uğraşıyoruz. AI ajanlarıyla birlikte değişen şey, bu mekanizmaların muhatabının yalnızca önceden tanımlanmış işlemleri gerçekleştiren yazılım servisleri olmaması. Artık kendisine verilen işi nasıl gerçekleştireceğine belli ölçülerde kendisi karar verebilen, ihtiyaç duyduğu bilgiyi talep edebilen ve başka ajanlara iş devredebilen yazılım bileşenlerinden de bahsediyoruz.

## A2A ve MCP farklı problemleri çözüyor

A2A ile karşı tarafa bir iş devrederken, o işin nasıl gerçekleştirileceğine ilişkin kararların önemli bir bölümünü karşı taraftaki ajana bırakıyoruz. Burada klasik bir servis çağrısından farklı olarak, işi tamamlamak için ek bilgi istenmesi veya birden fazla aşamada sonuç üretilmesi de iletişimin doğal bir parçası olabiliyor.

Model Context Protocol (MCP) ise daha çok bir AI uygulamasının veya ajanın kullanabileceği araçlara, kaynaklara ve verilere standart bir şekilde erişmesini sağlıyor [2]. Örneğin finansal analiz yapan bir ajan, bir şirketin finansal verilerine ulaşmak için MCP kullanabilir. Ancak bu analizi başka bir ajandan talep eden tarafın, finansal analiz ajanının içeride hangi araçları kullandığını bilmesi gerekmemeli.

MCP ile bir ajanın dışarıya araç olarak sunulması da mümkün. Dolayısıyla iki protokol arasında kesin bir teknik sınır olduğunu söylemek doğru olmaz. Benim burada önemsediğim ayrım mimari bir ayrım. Bir ajana iş devrederken onun gerçekleştireceği işin sonucuyla ilgilenmek, o işi gerçekleştirmek için kullandığı araçları ve yöntemleri ise mümkün olduğunca kendi uygulama detayları olarak bırakmak istiyorum.

![A2A ile görev devri ve MCP ile araç erişimi]({{ root.url }}/media/ajan-interneti/01-a2a-mcp.svg)

Şekildeki örnekte CRM ajanı, finansal analiz ajanının hangi veri kaynaklarına eriştiğini veya raporu hangi araçla hazırladığını bilmeden iş devrediyor. Bu ayrımın önemli bir sonucu var. Finansal analiz ajanı veri sağlayıcısını veya modelini değiştirdiğinde CRM uygulamasının entegrasyonunun da değişmesi gerekmemeli. Elbette sonuçların anlamı ve karşılıklı sözleşme değişmediği sürece bu beklenti geçerli.

## Ajanların birbirini bulması

A2A kapsamında Agent Card olarak adlandırılan, ajanın kimliği, erişim adresleri, desteklediği iletişim yöntemleri ve yetkinlikleri hakkında bilgi içeren bir tanım bulunuyor. Bir ajanın hangi tür işleri yapabileceği, bu tanım içerisindeki skill bilgileriyle ifade edilebiliyor. Fakat başka bir ajanın adresini bilmediğimiz durumda bu tanımı nereden bulacağımız ayrı bir problem. A2A, merkezi veya dağıtık ajan kataloglarının kullanılmasına imkân tanıyor, ancak kendi başına ortak bir katalog sorgulama protokolü tanımlamıyor [1].

Binlerce ajanın bulunduğu bir ortamda her ajanın Agent Card'ını ve bütün skill tanımlarını bir LLM'in context'ine ekleyip modelden bir seçim yapmasını istemek pek rasyonel görünmüyor. Hem maliyet hem de performans açısından, aradığımız yetkinliği önce bir ajan kataloğunda (agent registry) sorgulayabilmemiz, uygun adayların sıralanmış bir listesini alabilmemiz ve yalnızca seçtiğimiz adayların detaylarına ulaşabilmemiz gerekiyor.

Bu konuda dikkatimi çeken çalışmalardan biri Agent Resource Discovery (ARD). Ekim 2026'da yayımlanan IETF Internet-Draft, ajan ve diğer yazılım kaynaklarının kataloglanması, yapılandırılmış ve semantik sorgularla aranması ve bağımsız kataloglar arasında keşif yapılması için bir yaklaşım öneriyor [3]. Burada A2A ajanlarının yanı sıra MCP sunucuları gibi farklı kaynaklar da aynı keşif altyapısının konusu olabiliyor. AGNTCY projesinin Agent Directory Service ve Open Agent Schema Framework (OASF) çalışmaları da ajanların yetkinliklerinin ortak bir terminolojiyle ifade edilmesi ve dağıtık kataloglar üzerinden bulunması açısından önemli [4][5].

Bu sistemlerin döndürdüğü semantik uygunluk puanının nasıl yorumlanacağına özellikle dikkat etmek gerekiyor. Bir ajanın finansal risk analizi talebimiz için 100 üzerinden 95 uygunluk puanı alması, o ajanın işini %95 olasılıkla doğru yapacağı anlamına gelmiyor. Ajanın gerçekten ilgili işi yapabilmesi, benzer görevlerdeki başarısı, maliyeti, erişilebilirliği ve güvenilirliği birbirinden farklı kriterler. Bunların bir bölümü keşif sırasında, bir bölümü ise keşfedilen adayların değerlendirilmesi sırasında kullanılabilir.

![Katalog üzerinden yetkinlik sorgusu ve ajan seçimi]({{ root.url }}/media/ajan-interneti/01-ajan-kesfi.svg)

Bu keşif sürecini biraz daha somutlaştıralım. CRM ajanı, Türkiye'de faaliyet gösteren bir şirket hakkında güncel ve kaynakları belirtilmiş bir risk değerlendirmesi istiyor. Kataloğun önce ülke kapsamı, erişim politikası ve çıktı dili gibi kesin koşulları uyguladığını, sonra kalan adayları semantik uygunluğa göre sıraladığını düşünelim. Ajan X en uygun aday olarak döndüğünde CRM ajanı önce onun ilgili yetkinliğinin detaylarını inceleyebilir. A2A Agent Card içindeki diğer skill bilgileri de birlikte gelebilir; yalnızca ilgili sözleşmenin ayrıca yüklenebilmesi ise katalog ve sözleşme altyapısının sağlayabileceği bir optimizasyon. Ajan X'in sözleşmesi gerekli finansal verilerin CRM'de mevcut olmadığını gösterirse ikinci adaya geçebilir. Böylece katalog bütün ajanlarla canlı görüşme yapmak zorunda kalmadan bir indeks üzerinden çalışabilir.

Burada katalog tarafından üretilen sıralamanın nasıl oluşturulduğu da önem kazanıyor. Ajanın kendi açıklamasına, bağımsız değerlendirmelere ve geçmiş işlerin sonuçlarına aynı ağırlığı vermek istemeyebiliriz. Ayrıca bir şirket kendi katalog sorgularında yalnızca onaylı sağlayıcıları görmek isteyebilir. Bu nedenle keşif ile nihai seçim kararının birbirinden ayrılması ve sıralamanın gerekçelerinin mümkün olduğunca açıklanabilir olması gerektiğini düşünüyorum.

## Bir yetkinliğin sözleşmesi olabilir mi?

Ajanların birbirlerini keşfetmesi problemini çözsek bile karşımızda daha temel bir problem var. Finansal risk analizi yapan bir ajan bulduğumuzda bu ajana hangi bilgileri göndermemiz gerekiyor? Şirketin vergi numarası yeterli mi, yoksa son üç yıllık finansal tablolarını da göndermeli miyiz? Analiz sonucunda bir rapor mu, sayısal bir risk puanı mı, yoksa her ikisini birden mi alacağız?

Geleneksel yazılım servislerinde bu tür soruların önemli bir bölümünü arayüzler ve API sözleşmeleriyle çözüyoruz. OpenAPI, WSDL veya Protocol Buffers gibi teknolojilerle bir işlemin kabul ettiği parametreleri, parametrelerin tiplerini ve döndürülen veri yapısını tanımlayabiliyoruz. A2A ise görev ve mesaj alışverişi için ortak bir yapı sunmasına rağmen her skill için bu düzeyde standartlaştırılmış bir girdi ve çıktı sözleşmesi tanımlamıyor.

Bence ajanların doğal dili anlayabiliyor olması, yapılandırılmış arayüzlere olan ihtiyacımızı ortadan kaldırmıyor. Bir ajana doğal dille ne yapmak istediğimizi anlatabilir, aynı zamanda analizde kullanılacak verileri, zorunlu alanları, tarih aralıklarını ve sonuçtan beklentilerimizi yapılandırılmış bir şekilde iletebiliriz. Hatta özellikle başka yazılım bileşenlerinin işleyeceği sonuçlar söz konusu olduğunda bu yaklaşım daha güvenilir olabilir.

A2A projesinin GitHub deposunda Ağustos 2026'da açılan Schema Contract Extension önerisi tam olarak bu eksikliğe odaklanıyor [6]. Agent Network Protocol (ANP) ise doğal dil tabanlı arayüzlerin yanı sıra yapılandırılmış arayüzleri de ele alan alternatif bir yaklaşım sunuyor [7]. Bunları bugün için yaygın kabul görmüş bir A2A sözleşme standardı olarak değerlendirmek doğru olmaz, ancak bu konuda bir ihtiyaç olduğu ve farklı çözüm önerilerinin geliştirildiği açık.

Sözleşme kavramını yalnızca veri yapılarıyla da sınırlamamak gerekiyor. İki ayrı ajan aynı formatta risk puanı döndürebilir, fakat bu puanları farklı yöntemlerle hesaplıyor olabilir. Bir ajanın döndürdüğü 80 puan yüksek risk anlamına gelirken diğerinde düşük risk anlamına geliyorsa veri yapılarının aynı olmasının bize pek faydası yok. Dolayısıyla sözleşmenin işin anlamını, kullanılan birimleri, varsayımları, varsa yan etkileri ve sonucun nasıl değerlendirileceğini de kapsaması gerektiğini düşünüyorum.

## Aynı işi yapan iki ajan birbirinin yerine kullanılabilir mi?

Bir üretim uygulamasının OEE hesaplamak için iki farklı ajan bulduğunu düşünelim. Her iki ajan da aynı tarih aralığını ve üretim hattı bilgisini kabul edip sayısal bir sonuç döndürebilir. Fakat planlı duruşların nasıl ele alındığı, kalite oranının hangi üretim kayıtlarına dayandığı veya performans hesabında hangi çevrim süresinin kullanıldığı farklıysa sonuçları doğrudan karşılaştırmak doğru olmaz. Girdi ve çıktıların veri tiplerini tanımlamak gerekli, fakat aynı işin aynı anlamda gerçekleştirildiğini göstermek için yeterli değil.

Bu nedenle yetkinlik sözleşmesinin yalnızca bir veri şeması olarak görülmemesi gerektiğini düşünüyorum. Zorunlu ve isteğe bağlı alanlar, tarih ve sayısal değer sınırları, ölçü birimleri, hata durumları ve iş kuralları da sözleşmenin konusu olmalı. İşi yapan ajan değiştiğinde aynı örnek girdilerle yapılan testler, sonuçların iş kurallarıyla uyumunu değerlendirebilir. Doğal dilde yapılan değerlendirmeler için de kaynak gösterme, eksik veriyi belirtme veya belirli bir formatta çıktı üretme gibi kabul kriterleri tanımlanabilir.

Bir başka konu sürüm yönetimi. CRM uygulaması belirli bir sözleşme sürümünü desteklerken ajan yeni bir sürüme geçmiş olabilir. Yeni sürümün eski istemcilerle uyumlu olup olmadığı, hangi sürümlerin hâlen desteklendiği ve bir sözleşmenin hangi bağımsız ajanlar tarafından uygulandığı keşif sırasında anlaşılabilmeli. Bu yaklaşım A2A'nın doğal dilde görev devretme esnekliğini ortadan kaldırmaz. Aksine, doğal dil ile ifade edilen amacın etrafına yazılımın denetleyebileceği bir sınır çizer.

Bir yetkinliğin farklı ajanlarda aynı kimlik ve sürümle tanımlanabilmesi de önemli. Örneğin bir sektör birliği OEE hesaplamasına ilişkin ortak bir sözleşme yayımlayabilir ve farklı yazılım şirketleri bu sözleşmeyi uygulayan ajanlar geliştirebilir. Katalog önce bu sözleşmeyi desteklediğini beyan eden sağlayıcıları bulur, ardından uygulamanın koşullarına göre adayları sıralar. Böyle bir ortak kimlik ve uygunluk testi mekanizması bugün A2A'nın zorunlu bir parçası değil. Ayrıca sözleşmeye uygunluk, özellikle yorum gerektiren işlerde sonuçların birebir aynı olacağı anlamına gelmez.

## Güven ve yetkilendirme

Ajanların birbirlerini bulması ve ortak bir sözleşme üzerinden anlaşması, birbirlerine otomatik olarak güvenmeleri gerektiği anlamına gelmiyor. A2A mevcut kimlik doğrulama ve yetkilendirme mekanizmalarından yararlanabiliyor; ancak ajanın kimliğinin doğrulanması ile onun adına çalıştığı kullanıcının belirli bir işlemi gerçekleştirmeye yetkili olması farklı problemler [1]. CRM ajanının bir finansal analiz ajanıyla iletişim kurabiliyor olması, CRM'deki bütün müşteri verilerini o ajana gönderebileceği anlamına gelmemeli. Agent Card, desteklenen kimlik doğrulama yöntemlerini ve gerekli güvenlik koşullarını ilan edebilir. Örneğin CRM ajanı bir kimlik sağlayıcısından yalnızca risk analizi için geçerli bir OAuth erişim belirteci alabilir. Karşı tarafın bu belirteci doğrulaması ve kullanıcının ilgili müşteri verilerini paylaşmaya yetkili olup olmadığını denetlemesi gerekir. İş devredildikçe yetkilerin nasıl sınırlandırılacağı ve hangi verilerin organizasyon dışına çıkabileceği de mimarinin parçası olmalı.

Bütün bunları birlikte düşündüğümüzde A2A'yı ajan tabanlı yazılımlar için önemli bir iletişim altyapısı olarak görüyorum. Fakat bir ajanın diğerinin yerine kullanılabildiği, yeni yetkinliklerin çalışma anında keşfedilebildiği bir mimari için iletişim protokolünün yanı sıra keşif, sözleşme ve güven mekanizmalarına da ihtiyacımız var. Bu mekanizmalar olgunlaştığında yazılım geliştirirken bir yetkinliğin hangi ajan tarafından gerçekleştirileceğine uygulamayı geliştirdiğimiz sırada karar vermek zorunda kalmayabiliriz.

[Bir sonraki yazıda]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %}) bu düşünceyi biraz daha ileri götürüp ajanların sürekli çalışan servisler olmak zorunda olup olmadığını ve ihtiyaç duyulduğunda farklı altyapılarda çalıştırılabilmelerinin yazılım mimarilerini nasıl değiştirebileceğini ele alacağım.

## Kaynaklar

1. [Agent2Agent Protocol Specification](https://a2a-protocol.org/latest/specification/)
2. [Model Context Protocol Specification](https://modelcontextprotocol.io/specification/latest)
3. [Agent Resource Discovery (ARD): Manifest and Lookup, IETF Internet-Draft](https://datatracker.ietf.org/doc/html/draft-bu-dawn-ard-discovery-00)
4. [AGNTCY Agent Directory Service](https://dir.agntcy.org/latest/)
5. [Open Agent Schema Framework (OASF)](https://github.com/agntcy/oasf)
6. [Schema Contract Extension for A2A payloads, A2A Issue #2180](https://github.com/a2aproject/A2A/issues/2180)
7. [Agent Network Protocol (ANP)](https://agent-network-protocol.com/)

---

**Ajan İnterneti serisi**

1. **[AI Ajanları Birbirlerini Nasıl Bulacak?]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %})**
2. [AI Ajanları Nerede Çalışacak?]({% post_url 2026-11-25-ajan-interneti-part-2-ajan-altyapilari-ve-runtime %})
3. [Yazılım Yerine Ajanların Yaptığı İşi Satın Alabilir miyiz?]({% post_url 2026-11-26-ajan-interneti-part-3-ajan-pazar-yerleri-ve-ekonomi %})
4. [Ajan İnternetinin Sahibi Kim Olacak?]({% post_url 2026-11-27-ajan-interneti-part-4-merkeziyetsiz-ajan-ekosistemleri %})

---

{% include share_twitter_tr.html %}

---
