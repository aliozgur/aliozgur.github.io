---
layout: post
title: "Yazılım Çok İyi Noktada Ama Bir Türlü Bitmiyor"
subtitle: "Yapay zekâ ile yazılım üretmenin kolaylaştığı bir dünyada ne zaman duracağız?"
date: 2027-01-11
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - scope-creep
  - product-management
  - productivity
  - software-engineering
---

Yaklaşık altı aydır *second brain* (ikinci beyin) fikrinden yola çıkarak AI ajanları ile bir yazılım geliştiren bir dostum, geçtiğimiz günlerde yaptığımız bir görüşmede, içinde biraz da serzeniş barındıran bir cümle kurdu:

> Ali, geliştirdiğim yazılım çok iyi noktada ama bir türlü bitmiyor.

Bu cümleyi duyduğumda aklıma AI ajanları ile yazılım geliştirirken kendi yaşadıklarım ve hissettiklerim geldi. Görüşmemizden sonra da cümlenin özellikle **“bir türlü bitmiyor”** kısmı zihnimi meşgul etmeye devam etti.

{::comment}end-of-excerpt{:/comment}

Yazılım geliştirme kapasitemizin bu kadar arttığı, geçmişte haftalarımızı alabilecek geliştirmeleri birkaç gün, hatta bazı durumlarda birkaç saat içerisinde gerçekleştirebildiğimiz bir dönemde yazılımı bitirememekten bahsediyoruz. İlk bakışta oldukça çelişkili görünen bu durumun, AI destekli yazılım geliştirme biçimimizle doğrudan ilişkili olabileceğini düşünüyorum.

## Yazılım mı yetişmiyor, hedef mi sürekli değişiyor?

Bir yazılım projesinin bir türlü tamamlanamaması elbette yapay zekâ ile birlikte ortaya çıkan bir problem değil. Yıllardır değişen gereksinimler, öngörülemeyen teknik problemler, hatalı efor tahminleri ve sürekli genişleyen proje kapsamı (scope creep) nedeniyle benzer problemler yaşıyoruz.

Ancak bugün bu problemin arkasındaki koşullar biraz farklı.

Geçmişte zamanımızın ve mühendislik kapasitemizin sınırlı olması, çoğu durumda bizi bir seçim yapmaya zorluyordu. Bir özelliği geliştirmek için iki haftaya ihtiyacımız varsa ve elimizde yalnızca bir hafta varsa, o özelliğe gerçekten ihtiyacımız olup olmadığını tartışmak zorundaydık.

Bugün aynı özelliği bir AI kodlama ajanına (*coding agent*) tarif ederek bir saat içerisinde geliştirebileceğimizi düşündüğümüzde bu tartışmayı yapma ihtiyacımız da azalıyor. Üstelik başlangıçta aklımızda olmayan başka özellikleri de ajanlarla yazışırken keşfediyor ve bunları aynı geliştirme sürecine dahil edebiliyoruz.

Böylece başlangıçta tanımladığımız kapsamı çok daha kısa sürede tamamlayabilecekken, projeye yeni işleri mevcut işleri bitirdiğimizden daha hızlı ekliyor olabiliriz.

Bence burada yazılımın yetişmemesi ile yazılımı bitirememek arasında önemli bir fark var. İlkinde elimizdeki üretim kapasitesi, ulaşmak istediğimiz hedef için yeterli olmayabilir. İkincisinde ise üretim kapasitemiz arttıkça ulaşmaya çalıştığımız hedefi değiştiriyoruz.

![Yazılımın yetişmemesi ile bitmemesi arasındaki fark]({{ root.url }}/media/bir-turlu-bitmiyor/01-uzaklasan-hedef.svg)

## Yazılım geliştirmenin verdiği haz

Temmuz ayında yayımladığım [AI Goal Gradient Loop]({% post_url 2026-07-12-ai-goal-gradient-loop %}) başlıklı yazımda hızlı AI geri bildiriminin geliştiricilerde sürekli yeni mikro hedefler oluşturabileceğine ilişkin bir hipotez ortaya koymuştum [1]. Bu kez konunun, bireysel çalışma davranışlarımızın ötesine geçen ve geliştirdiğimiz ürünleri doğrudan etkileyen boyutu üzerinde durmak istiyorum.

Bir AI ajanına yeni bir özellik tarif etmek, ajan çalışırken gerçekleştirdiği işlemleri takip etmek ve kısa bir süre sonra ortaya çıkan özelliği çalışırken görmek oldukça keyifli bir deneyim. Bir sonraki fikrimizin de benzer bir hızla hayata geçirilebileceğini bilmek ise bu deneyimi tekrar yaşama isteğimizi artırabiliyor.

Kendi çalışmalarımda da bir geliştirme tamamlandığında günümü sonlandırmak yerine, çok kısa sürede gerçekleştirebileceğimi düşündüğüm bir geliştirmeye daha başlamak istediğim zamanlar oluyor.

Acaba yazılım geliştirirken ortaya çıkardığımız ürün kadar, hatta bazen ondan da fazla, üretim sürecinin kendisinden mi haz almaya başladık?

Gündelik dilde bu tür deneyimleri dopamin ve adrenalin ile açıklamaya çalışıyoruz. Kent Berridge ve Terry Robinson'ın ödül ve motivasyon üzerine yaptıkları çalışmalar, bir deneyimden aldığımız haz (*liking*) ile o deneyimi yeniden yaşama isteğimizin (*wanting*) aynı şey olmadığını ortaya koyuyor [2]. Bu araştırmalara dayanarak AI ajanları ile yazılım geliştirmenin bir bağımlılık yarattığını veya yaşadığımız deneyimin belirli bir nörokimyasal açıklaması olduğunu söylemek için elimizde yeterli veri yok.

Ancak bir ürünün gelişmesinden duyduğumuz memnuniyet ile sürekli yeni bir şey üretme isteğimizin her zaman aynı amaca hizmet etmeyebileceğini düşünüyorum.

Özellikle kendi ürünümüzü geliştirdiğimiz projelerde bu ayrımı yapmak daha da zor olabilir. Çünkü yeni bir geliştirme yapma isteğimizi, ürünü daha iyi hale getirmek için gösterdiğimiz çaba olarak gerekçelendirmek son derece kolay.

## Bize ne zaman durmamız gerektiğini kim söyleyecek?

AI ajanlarının kendilerinden istediğimiz işlerin ne zaman tamamlandığını belirleyebilmeleri ile artık yeni bir geliştirme yapmamamız gerektiğine karar verebilmeleri birbirinden oldukça farklı iki problem.

Bir ajandan geliştirdiği özelliğin kabul kriterlerini karşıladığını doğrulamasını isteyebiliriz. Hatta ajanın tanımladığımız görev tamamlandığında çalışmasını sonlandırmasını sağlayabiliriz.

Ancak aynı ajana yazılımı daha iyi hale getirmek için başka neler yapabileceğimizi sorduğumuzda, çoğu zaman bize son derece makul görünen yeni geliştirme önerileri sunacaktır.

Örneğin bir second brain uygulamasında notların tutulabilmesi, aranabilmesi ve birbirleriyle ilişkilendirilebilmesi başlangıçtaki ihtiyacı büyük ölçüde karşılıyor olabilir. Ancak bu uygulamayı nasıl geliştirebileceğimizi bir LLM ile tartışmaya başladığımızda takvim entegrasyonları, bilgi grafları (*knowledge graph*), belge versiyonlama, çeşitli kaynaklardan otomatik bilgi toplama ve kişiselleştirilmiş AI ajanları gibi pek çok yeni fikir ortaya çıkabilir.

Bu önerilerin tek tek değerlendirildiğinde mantıklı olması, hepsinin o ürünün mevcut versiyonuna dahil edilmesi gerektiği anlamına gelmiyor.

LLM'lerin kullanıcının görüşüne uyum gösterme eğilimi (*sycophancy*) de bu açıdan üzerinde durulması gereken bir konu. Sharma ve arkadaşlarının 2024 yılında ICLR'da yayımlanan *Towards Understanding Sycophancy in Language Models* başlıklı çalışmalarında, incelenen beş AI asistanının çeşitli görevlerde doğru cevaptan uzaklaşma pahasına kullanıcının görüşüyle uyumlu cevaplar verebildiği gösteriliyor [3].

Bu araştırma doğrudan AI kodlama ajanlarının gereksiz özellik önerdiğini göstermiyor. Üstelik bir modelin öneri üretmesini istediğimizde öneri üretmesi kendi başına bir problem de değil. Ancak ürünle ilgili kararlarımızı tartıştığımız sistemlerin, varsayımlarımıza yeterince itiraz etmemesi halinde, zaten geliştirmek istediğimiz özellikler için sürekli yeni gerekçeler bulabileceğimizi düşünüyorum.

Belki de ajanlarla kurduğumuz çalışma biçiminde değiştirmemiz gereken şeylerden biri onlara sorduğumuz sorular.

“Bu ürünü daha iyi hale getirmek için başka neler yapabiliriz?” sorusunun yanı sıra “Planladığımız özelliklerden hangileri olmadan da bu ürünü kullanıma sunabiliriz?” sorusunu sormaya da ihtiyacımız var.

Tabii bu soruya anlamlı bir cevap verebilmesi için ajanın ürünün gerçek kullanıcıları, çözmeye çalıştığı iş problemleri ve ürünün hedefleri hakkında bilgi sahibi olması gerekiyor.

## Kullanmayacağımız özellikler için ne kadar harcıyoruz?

Daha önce [Karanlık Fabrikalardan Yazılım Üreten Karanlık Organizasyonlara]({% post_url 2026-12-14-ai-karanlik-yazilim-fabrikalari %}) başlıklı yazımda, üretim kapasitemizin artmasının gereksiz yazılım üretimini de artırabileceğini tartışmıştım [4].

Dostumla yaptığım görüşme, yazılım dünyasında uzun zamandır gündemimizde olan bir soruyu tekrar aklıma getirdi. Acaba bugün hem yazılım geliştirenler hem de yazılım satın alan müşteriler olarak zamanımızın ve paramızın ne kadarını hiç kullanmayacağımız veya çok nadiren kullanacağımız özelliklere harcıyoruz?

Pendo'nun 2019 yılında yayımladığı *Feature Adoption Report*, bu açıdan dikkat çekici veriler içeriyor. Araştırmada 615 Pendo aboneliğine ait üç aylık anonimleştirilmiş kullanım verileri incelenmiş. İzlenen yazılım özelliklerinin yüzde 24'ünün hiç kullanılmadığı, yüzde 56'sının ise çok nadir kullanıldığı, yani toplam kullanımın yalnızca son yüzde 5'lik diliminde yer aldığı görülmüş. Başka bir ifadeyle özelliklerin yüzde 80'i ya hiç kullanılmıyor ya da çok nadir kullanılıyor. Günlük kullanım hacminin yüzde 80'ini ise özelliklerin yalnızca yüzde 12'si oluşturuyor [5].

![Pendo'nun 2019 raporuna göre yazılım özelliklerinin kullanım dağılımı]({{ root.url }}/media/bir-turlu-bitmiyor/02-ozellik-kullanimi.svg)

Bu sonuç, yazılım geliştirme bütçelerinin yüzde 80'inin boşa harcandığını göstermiyor. Özelliklerin geliştirme ve işletme maliyetleri birbirinden farklı olabileceği gibi, kullanım sıklığı da ekonomik değer için tek başına yeterli bir gösterge değil. Örneğin bir kurumsal yazılımın felaket kurtarma veya yıl sonu kapanış işlemlerini destekleyen özelliklerinin değeri, yıl içerisinde kaç kez kullanıldıklarına bakılarak değerlendirilemez. Ayrıca Pendo'nun verileri belirli bir müşteri grubunun izlenen özellikleriyle sınırlı.

Yine de bu tablonun AI kodlama ajanları yaygınlaşmadan önceki döneme ait olduğunu unutmamalıyız. Yazılım üretmenin çok daha kolaylaştığı bugün, kullanılmayan özelliklerin payının kendiliğinden azalmasını beklemek için bir neden göremiyorum.

Konunun müşteri açısından da ilginç bir boyutu var. Uzun yıllardır kurumsal yazılım alımlarında ürünlerin sahip oldukları özellikleri karşılaştırarak karar vermeye çalışıyoruz. Satın alma sürecinde bulunması önemli görülen pek çok özelliğe, yazılım kullanılmaya başlandıktan sonra belki de hiç ihtiyaç duyulmuyor.

Thompson, Hamilton ve Rust'ın 2005 yılında yayımladıkları, *feature fatigue* (özellik yorgunluğu) kavramını ele alan araştırmada tüketicilerin bir ürünü kullanmadan önce ürünün yeteneklerine, kullanmaya başladıktan sonra ise kullanım kolaylığına daha fazla önem verdikleri görülüyor [6]. Araştırma doğrudan kurumsal yazılım satın alma süreçleri üzerine yapılmamış olsa da bu davranışın yazılım dünyasında da karşılığının olduğunu düşünüyorum.

AI sayesinde bir müşteri talebini çok kısa sürede karşılayabiliyor olmamız, hem geliştirici hem de müşteri olarak o talebin gerekliliğini sorgulamaktan vazgeçmemize neden olursa bugünkü üretim kapasitemizin ekonomik avantajını kısmen kaybedebiliriz.

## Yazılımın bitmesi, yazılımın gelişiminin sona ermesi demek değil

Nisan ayında yayımladığım [Yapay Zeka Çağında Lehman'ın Evrim Kanunları]({% post_url 2026-04-17-003-lehmans-law-and-ai %}) başlıklı yazımda da bahsettiğim gibi, çevresiyle etkileşim içerisinde olan yazılımların değişen ihtiyaçlar doğrultusunda gelişmeye devam etmesi gerekiyor [7].

Dolayısıyla burada bitirmekten kastım, yazılımın bir daha değiştirilmeyecek son haline ulaşması değil.

Bir ürünün belirli bir versiyonunun, hedeflediği kullanıcı grubunun tanımlanmış bir ihtiyacını güvenli ve güvenilir bir biçimde karşılayabilecek noktaya ulaştığını kabul etmekten ve o versiyonu kullanıma sunmaktan bahsediyorum.

Basecamp'in *Shape Up* yaklaşımında geliştirme için ayrılan sürenin sabit tutulup kapsamın değişken bırakılması (fixed time, variable scope) prensibinin arkasında benzer bir düşünce var. Ryan Singer, yaklaşımı anlattığı aynı adlı kitabın *Decide When to Stop* bölümünde, yeni geliştirmeler ortaya çıktıkça bunların ürünü kullanıma sunabilmek için gerçekten gerekli olup olmadığının sorgulanmasını öneriyor [8].

AI ajanları ile geliştirdiğimiz ürünlerde de benzer bir yaklaşıma ihtiyacımız olduğunu düşünüyorum. Yalnızca her bir geliştirme görevi için değil, ürünün bir versiyonu için de tamamlanma kriterleri tanımlayabiliriz. Bu kriterlere ulaştıktan sonra yeni özelliklerin geliştirilmesi için gerekçemiz, bu özellikleri ne kadar kolay geliştirebileceğimizden ziyade mevcut versiyon kullanılırken elde ettiğimiz gözlemler olmalı.

Özellikle kişisel kullanımımız için geliştirdiğimiz yazılımlarda bunun oldukça basit bir karşılığı var. Geliştirmeye bir süre ara verip yazılımı, bize onu geliştirme fikrini veren iş için kullanabiliriz.

Bir second brain uygulamasının başarılı olup olmadığını, onu kaç farklı kaynakla entegre edebildiğimize bakarak değil, öncelikle bilgiye erişme, bilgiyi hatırlama ve kullanma biçimimizde nasıl bir değişim yarattığına bakarak anlayabiliriz.

## Sonuç

Dostumun cümlesi bana, yapay zekâ ile yazılım geliştirirken üzerinde yeterince durmadığımız bir fırsatı da kaçırıyor olabileceğimizi düşündürüyor.

Daha önce bir ürünü kullanıma sunana kadar aylarca geliştirmek ve gelecekte ihtiyaç duyulabileceğini düşündüğümüz özellikleri önceden gerçekleştirmek durumunda kalabiliyorduk. Çünkü yeni bir ihtiyacın ortaya çıkması ile o ihtiyacı karşılayacak yazılımın geliştirilmesi arasında önemli bir zaman farkı vardı.

Bugün bu zamanı, en azından belirli türdeki geliştirmeler için, oldukça kısaltabiliyoruz. Bu yeteneğimizi yalnızca ürünlerimize daha fazla özellik eklemek için değil, gelecekte ihtiyaç duymamız halinde kısa sürede geliştirebileceğimiz özellikleri şimdilik geliştirmemek için de kullanamaz mıyız?

Geçmişte yeni bir özelliği şimdiden geliştirmek için gerekçemiz, gelecekte o özelliği geliştirecek zamanımızın olmayabileceği düşüncesiydi. Bugün bu gerekçe eskisi kadar güçlü değil.

Belki de dostumun ve zaman zaman benim yaşadığım problemin çözümü, geliştirdiğimiz yazılımları bitirebilmek için daha iyi AI modellerine veya daha fazla AI kodlama ajanına sahip olmak değil, geliştirdiğimiz yazılımın belirli bir noktada yeterli olduğunu kabul edip geliştirme sürecinden bir süreliğine çıkabilmektir.

Aksi halde elimizdeki bu güçlü teknolojileri ihtiyaç duyduğumuz yazılımları bitirmek için değil, geliştirmekten bir türlü vazgeçemediğimiz yazılımlar üretmek için kullanmaya devam edeceğiz.

## Kaynaklar

1. Ali Özgür, 12 Temmuz 2026: [AI Goal Gradient Loop: Yapay Zeka Yazılım Geliştirme Davranışımızı Değiştiriyor mu?]({% post_url 2026-07-12-ai-goal-gradient-loop %})
2. Kent C. Berridge, Terry E. Robinson, *American Psychologist*, 71(8), 670–679, 2016: [*Liking, Wanting and the Incentive-Sensitization Theory of Addiction*](https://pmc.ncbi.nlm.nih.gov/articles/PMC5171207/)
3. Mrinank Sharma ve diğerleri, ICLR 2024: [*Towards Understanding Sycophancy in Language Models*](https://proceedings.iclr.cc/paper_files/paper/2024/hash/0105f7972202c1d4fb817da9f21a9663-Abstract-Conference.html)
4. Ali Özgür, 14 Aralık 2026: [Karanlık Fabrikalardan Yazılım Üreten Karanlık Organizasyonlara]({% post_url 2026-12-14-ai-karanlik-yazilim-fabrikalari %})
5. Pendo, 2019: [*The 2019 Feature Adoption Report*](https://go.pendo.io/rs/185-LQW-370/images/2019%20Feature%20Adoption%20Report%20Digital.pdf)
6. Debora Viana Thompson, Rebecca W. Hamilton, Roland T. Rust, *Journal of Marketing Research*, 42(4), 431–442, 2005: [*Feature Fatigue: When Product Capabilities Become Too Much of a Good Thing*](https://doi.org/10.1509/jmkr.2005.42.4.431)
7. Ali Özgür, 17 Nisan 2026: [Yapay Zeka Çağında Lehman'ın Evrim Kanunları]({% post_url 2026-04-17-003-lehmans-law-and-ai %})
8. Ryan Singer, Basecamp, 2019: [*Shape Up: Decide When to Stop*](https://basecamp.com/shapeup/3.5-chapter-14)

---

{% include share_twitter_tr.html %}

---
