---
layout: post
title: "Döngüde İnsan Var, Peki Muhakeme Kimde?"
subtitle: "Human in the Loop, Human in the Lead ve yapay zekâ çağında bilişsel egemenliğin sürdürülebilirliği"
date: 2026-12-25
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - human-in-the-loop
  - cognitive-sovereignty
  - software-engineering
  - automation
---

Yazılım geliştirmek için üretken yapay zekâyı kullanmaya başladığım ilk dönemlerdeki çalışma biçimim ile bugün *coding agent*'larla çalışma biçimim arasında oldukça önemli farklar var. İlk dönemlerde AI tarafından üretilen kodu büyük ölçüde okuyup değerlendiriyor, gerekli gördüğüm değişiklikleri yapıyor ve daha sonra kendi koduma dahil ediyordum. Bugün ise işin önemli bir bölümünü uçtan uca ajanlara devrediyorum. Geleneksel anlamda *code review* yaptığım durumlar o kadar azaldı ki bazı çalışmalarımda kod inceleme aşaması neredeyse tamamen ortadan kalktı.

{::comment}end-of-excerpt{:/comment}

Zamanımın daha büyük bir bölümünü gereksinimleri netleştirmek, geliştirme işlerini planlamak, ajanları yönlendirmek, sistem davranışlarını değerlendirmek ve farklı teknik problemleri aynı anda yönetmek için kullanıyorum. Yazılım mühendislerinin rollerinde yaşanan dönüşümün, kod yazmayı bırakarak AI tarafından yazılan kodu incelemeye başlamaktan çok daha kapsamlı olduğunu düşünüyorum. Çünkü bugün kod inceleme işinin kendisini de AI sistemlerine devretmeye başladık.

Bu dönüşümle birlikte *Agentic AI* dünyasında giderek daha fazla üzerinde durduğumuz *Human in the Loop* ve *Human in the Lead* yaklaşımlarının, yeterince tartışmadığımız bir boyutu olduğunu düşünüyorum.

Erl Kodra'nın *Artificial Intelligence and the Loss of Human Sovereignty* başlıklı yazısı da bu konuda düşünmeme neden oldu [1]. Kodra, yapay zekânın insanların gerçekliği anlamlandırmak için kullandıkları dil üzerinde işlem yapabilmesinin, zaman içerisinde insanların kendi düşüncelerini ve kararlarını oluşturma kabiliyetleri üzerindeki etkisini tartışıyor. Ben bu konuyu biraz daha dar bir çerçevede, yazılım mühendisliği ve geliştirdiğimiz yapay zekâ sistemleri açısından ele almak istiyorum.

AI sistemlerini kontrol etmek için insanı sürecin içerisinde tutmaya çalışıyoruz. Peki bu kontrolü gerçekleştirmesini beklediğimiz insanın sahip olduğu yetkinliklerin de aynı süreç içerisinde değişebileceğini yeterince dikkate alıyor muyuz?

## İnsan kontrolüne ilişkin varsayımlarımız

Agentic AI sistemlerinin giderek daha fazla yetki kazanmasıyla birlikte insanın bu sistemlerle nasıl bir ilişki kurması gerektiği konusunu tartışıyoruz. Human in the Loop yaklaşımıyla insanı belirli karar ve yürütme süreçlerine dahil ediyor, insan müdahalesini gerekli gördüğümüz noktaları tanımlıyoruz. Human in the Lead yaklaşımını ise insanın süreç boyunca amaçları belirlediği, yön verdiği ve gerektiğinde ajanların faaliyetlerini değiştirdiği bir çalışma modeli olarak değerlendirebiliriz.

Şubat ayında yayımladığım, üzerinde çalıştığım [HARP (*Human Authorization & Review Protocol*)]({% post_url 2026-02-22-harp-spec-intro %}) ile ilgili yazımda, AI ajanlarının gerçekleştireceği eylemler için alınan insan onaylarının teknik açıdan güvenilir ve doğrulanabilir hale getirilmesi gerektiğini anlatmıştım [2]. Bir insanın belirli bir eylemi onaylaması ile AI ajanının gerçekten o eylemi gerçekleştirmesi arasında teknik olarak güvence altına alınması gereken bir ilişki var. Bu konuda bugün de aynı noktadayım.

Ancak bir insanın hangi işlemi onayladığını doğrulayabilmek ile onayladığı işlemi ne ölçüde anlayarak değerlendirdiğini doğrulayabilmek birbirinden oldukça farklı iki problem.

Bir AI ajanının yanlış bir karar vermesi durumunda insanın bunu fark edebileceğini, değerlendirebileceğini ve gerektiğinde müdahale edebileceğini varsayıyoruz. İnsanın süreç içerisinde daha etkin bir rol üstlendiği modellerde ise bunun ötesinde, çözülmesi gereken problemleri tanımlayabilecek ve izlenecek yolu belirleyebilecek bir bilgi birikimine ve muhakeme yeteneğine sahip olduğunu kabul ediyoruz.

Bu varsayımlar bugün büyük ölçüde geçerli olsa bile aynı çalışma biçimleriyle birkaç yıl geçirdikten sonra da geçerli olacak mı?

## Otomasyon dünyasının uzun zamandır bildiği bir problem

1983 yılında Lisanne Bainbridge tarafından yayımlanan *Ironies of Automation* başlıklı makale, endüstriyel otomasyonun insan operatörler açısından yarattığı oldukça ilginç bir çelişkiyi ele alıyor [3].

Bir endüstriyel sürecin otomasyon seviyesi yükseldiğinde operatörün sistemi manuel olarak kontrol etme ihtiyacı azalır. Otomasyonun başarılı çalıştığı ortamlarda operatörün bu kontrolü gerçekleştirmek için gerekli yetenekleri kullanmasına da daha az ihtiyaç duyulur. Ancak otomasyon sisteminin çözemediği bir problemle karşılaşıldığında, normal çalışma koşullarında sisteme müdahale etmesine gerek kalmayan operatörden süreci devralması ve sorunu çözmesi beklenir.

Bainbridge'in dikkat çektiği nokta, otomasyonun başarısının zaman içerisinde olağan dışı koşullarda ihtiyaç duyulacak insan yeteneklerini zayıflatabilme potansiyeli. Üstelik gelecekte bu sistemleri işletecek kişilerin, bugün otomasyon sistemlerini kontrol eden operatörlerin geçmişte edindikleri manuel çalışma deneyimlerine sahip olmayabileceklerini de değerlendiriyor.

![Otomasyonun ironisi: başarılı otomasyon, istisna anında ihtiyaç duyulan yetkinliği zayıflatabilir]({{ root.url }}/media/dongude-insan/01-otomasyonun-ironisi.svg)

1995 yılında Mica Endsley ve Esin Kiris tarafından gerçekleştirilen *The Out-of-the-Loop Performance Problem and Level of Control in Automation* başlıklı araştırmada konu deneysel olarak da ele alınıyor [4]. Bir navigasyon görevinin uzman sistem aracılığıyla otomatikleştirilmesini inceleyen araştırmacılar, durumsal farkındalığı (*situation awareness*) daha düşük olan katılımcıların otomasyon başarısız olduğunda daha yavaş karar verdiklerini gözlemliyorlar. Aktif olarak bilgi işleme ve karar verme faaliyetlerinden daha pasif bir konuma geçmenin bu durum üzerinde etkili olabileceğini belirtiyorlar.

Bence burada yazılım mühendisliği açısından üzerinde durmamız gereken oldukça önemli bir nokta var. Kontrol edilmesi gereken sistemin yeteneklerinin ve davranışlarının zaman içerisinde değişeceğini öngörerek sistemler tasarlıyoruz. Ancak o sistemi kontrol etmesini beklediğimiz insanın da sistemle kurduğu ilişkiye bağlı olarak zaman içerisinde değişeceğini hesaba katmamız gerekiyor.

Bu problem endüstriyel otomasyon için yeni değil. Üretken yapay zekâ ile birlikte ilginç hale gelen şey, otomatikleştirdiğimiz faaliyetlerin niteliği. Kodra'nın dil üzerinde özellikle durmasının da bu açıdan önemli olduğunu düşünüyorum. Bugün işimizi yapan sistemleri kontrol etmek için kullandığımız analizleri, açıklamaları ve değerlendirmeleri de AI sistemlerine hazırlatabiliyoruz. Dolayısıyla AI, hem kontrol edilmesi gereken faaliyetleri gerçekleştiriyor hem de insanların bu faaliyetleri değerlendirirken yararlandığı düşünsel sürecin bir parçası haline geliyor.

## Yazılım mühendislerinin çalışma biçimi nasıl değişiyor?

Geçmişte bir yazılım geliştirici olarak bir problemin çözümü için zaman zaman saatlerce kaynak kod üzerinde çalışmam, farklı çözüm yolları denemem, kodu debug etmem ve kullandığım teknolojilerin davranışlarını araştırmam gerekiyordu. Geliştirme sürecinin sonunda yalnızca çalışan bir yazılım üretmiş olmuyordum. Aynı zamanda çözmeye çalıştığım problem, kullandığım teknoloji ve geliştirdiğim sistem hakkında yeni bilgiler edinmiş oluyordum.

Code review süreçlerinde de benzer bir durum vardı. Bir başka geliştiricinin kodunu incelerken daha önce düşünmediğim bir çözüm yöntemiyle karşılaşabiliyor, kendi hatalarımı fark edebiliyor ya da bir mimari tercih üzerine ekip arkadaşlarımla tartışabiliyordum. Kod inceleme süreci bu anlamda yalnızca yazılım kalitesini güvence altına almaya yönelik bir faaliyet değildi. Kodu yazan kişinin yanı sıra kodu inceleyen kişinin de öğrenme sürecinin bir parçasıydı.

Bugün bu faaliyetlerin önemli bir bölümünü daha hızlı gerçekleştirebiliyoruz. Bir ajan problemi analiz ediyor, başka bir ajan kodu geliştiriyor, bir diğeri kodu inceleyerek değişiklik öneriyor. Testlerin hazırlanması, hataların bulunması ve teknik dokümantasyonun oluşturulması gibi işleri de ajanlara verebiliyoruz.

Yazılım geliştirme faaliyetinin eski biçimini yalnızca alışkın olduğumuz için sürdürmemiz gerektiğini düşünmüyorum. Bütün kaynak kodunu satır satır okumak yerine hangi teknik özelliklerin ve sistem davranışlarının güvence altına alınması gerektiğine yoğunlaşmak birçok durumda daha anlamlı olabilir. Bu, kritik değişikliklerde insan incelemesine artık ihtiyaç olmadığı anlamına gelmiyor. Ajanların hangi bağlamla, hangi araçlarla ve hangi sınırlar içerisinde çalışacağını tasarlamak, neyi başarılı bir sonuç olarak kabul edeceğimizi belirlemek de giderek yazılım mühendisliğinin günlük faaliyetleri arasına giriyor.

Ancak geçmişte bu faaliyetleri gerçekleştirirken edindiğimiz yetkinlikleri, yeni çalışma biçimimiz içerisinde hangi faaliyetler üzerinden geliştireceğimiz konusunda yeterince net bir fikrimiz var mı?

Daha önce [*AI Destekli Yazılım Geliştirmede Bilişsel Yük*]({% post_url 2026-04-21-cognitive-load-ai-aug-coding %}) başlıklı yazımda AI ile çalışmanın bilişsel yükü her zaman azaltmadığını, çoğu zaman farklı bir biçimde dağıttığını anlatmıştım [5]. Bugün birden fazla ajanı yönetirken veya onların ürettiği sistemlerin davranışlarını değerlendirirken eskisinden daha yoğun bir zihinsel faaliyet içerisinde de olabiliriz. Ancak daha yoğun bir zihinsel faaliyet içerisinde olmamız, müdahale etmemiz gerektiğinde ihtiyaç duyacağımız bütün mühendislik yeteneklerini kullanmaya ve geliştirmeye devam ettiğimiz anlamına gelmiyor.

Bir yandan yeni yetkinlikler kazanırken diğer yandan sahip olduğumuz bazı yetkinliklerimizi kullanma sıklığımız azalıyor. Belirli yetkinliklerin önemini kaybetmesi mesleğin dönüşümünün doğal bir sonucu olabilir. Beni düşündüren, AI sistemlerini etkin biçimde yönetebilmek için ihtiyaç duyduğumuz yetkinliklerin de bunların arasında bulunma ihtimali.

## Araştırmalar bize ne söylüyor?

2025 yılında CHI konferansında yayımlanan ve Carnegie Mellon Üniversitesi'nden Hao-Ping Lee ile Microsoft Research'ten araştırmacıların birlikte gerçekleştirdiği araştırma, üretken yapay zekâ kullanan 319 bilgi çalışanının iş hayatındaki eleştirel düşünme pratiklerini inceliyor [6]. Araştırmaya katılanların kendi deneyimleri hakkındaki beyanlarından elde edilen sonuçlar, AI'a daha fazla güven duyulması ile eleştirel düşünme çabasının azalması arasında ilişki olduğunu gösteriyor. Araştırmacılar ayrıca eleştirel düşünme faaliyetinin üretilen bilgiyi doğrulama, farklı sonuçları bir araya getirme ve süreci yönetme gibi alanlara doğru kaydığını belirtiyorlar.

Bu çalışma, AI kullanan insanların bilişsel yeteneklerini zaman içerisinde kaybettiklerini kanıtlamıyor. Ancak yapay zekâ ile birlikte düşünme biçimimizin nasıl değiştiğini anlamak açısından önemli.

Yazılım mühendisliği açısından daha doğrudan ilişkili bir çalışma ise Judy Hanwen Shen ve Alex Tamkin'in 2026 yılında yayımladığı *How AI Impacts Skill Formation* başlıklı ön baskı makalesi [7]. Araştırmacılar 52 yazılım geliştiricisinin daha önce kullanmadıkları bir asenkron Python kütüphanesini öğrenme sürecini AI desteği alan ve almayan iki grup üzerinden inceliyorlar.

Kasım 2026'da sayısal düzeltmelerle güncellenen makaleye göre AI desteği alan grubun görevlerden hemen sonra gerçekleştirilen 27 puanlık bilgi ve beceri değerlendirmesindeki ortalama sonucu diğer gruptan 4,15 puan, yani 15,4 yüzde puanı daha düşük. Görevleri tamamlama sürelerinde ise istatistiksel olarak anlamlı bir hızlanma tespit edilemiyor. Araştırmanın keşif amaçlı alt analizinde gruplar arasındaki en büyük puan farkının hata ayıklamaya yönelik sorularda ortaya çıkması özellikle dikkat çekici.

Araştırmanın benim açımdan önemli diğer bir boyutu da AI'ın kullanılma biçimiyle ilgili. Çözümü bütünüyle AI'a devretmek yerine kavramsal sorular soran, açıklama isteyen veya kendi çözümünü geliştirmeye devam eden katılımcıların öğrenme sonuçlarının daha iyi olduğu görülüyor. Bu gözlemler, belirli kullanım biçimlerinin öğrenmeyle nedensel ilişkisini tek başına göstermese de dikkate değer.

Küçük bir örneklem üzerinde ve kısa bir zaman aralığında gerçekleştirilen bu deneyden bütün yazılım mühendislerinin uzun vadede yetenek kaybı yaşayacağı sonucunu çıkarmak mümkün değil. Buna karşılık araştırma, bir işi yapabiliyor olmamız ile o işi yaparken ihtiyaç duyacağımız yetkinlikleri gerçekten kazanıyor olmamız arasında önemli bir fark bulunabileceğine işaret ediyor.

## Kontrolü gerçekleştirmesini beklediğimiz insan kim olacak?

Bugün AI ajanlarından yoğun biçimde yararlanarak yazılım geliştirebilen pek çok deneyimli yazılım mühendisi, mesleki bilgi birikimini üretken yapay zekânın bugünkü yeteneklerinin henüz mevcut olmadığı yıllarda oluşturdu. Bir kod parçasına bakmadan da sistem tasarımı hakkında değerlendirme yapabilmemiz, bir performans probleminin olası nedenlerini sezebilmemiz veya ilk bakışta makul görünen bir mimari öneriye itiraz edebilmemiz çoğu zaman yıllar içerisinde edindiğimiz deneyimin bir sonucu.

Bainbridge'in 1983 yılında endüstriyel otomasyon operatörleri için dile getirdiği endişenin yazılım mühendisliği açısından da oldukça anlamlı olduğunu düşünüyorum. Bugün faydalandığımız mesleki bilgi birikiminin bir bölümünü, artık çok daha az gerçekleştirdiğimiz faaliyetler üzerinden edindik. Bu yetkinliklerin yeni çalışma biçimlerimiz içerisinde nasıl gelişeceğini ve nasıl korunacağını açıklayabilmemiz gerekiyor.

Daha önce [*AI Çağında Junior Geliştiricileri Kaybetmemeliyiz*]({% post_url 2026-08-27-apprenti-junior-devs %}) başlıklı yazımda yeni nesil yazılım mühendislerinin yetiştirilmesi konusunu ele almıştım [8]. Bu defa üzerinde durmak istediğim konu yalnızca mesleğe yeni girenlerin öğrenme süreçleri değil. Bugün kendi alanlarında yılların tecrübesine sahip olan mühendislerin de AI destekli çalışma biçimleri içerisinde yeni teknolojiler hakkında nasıl derin bilgi edinecekleri ve mevcut yetkinliklerini nasıl güncel tutacakları önemli.

Örneğin bir mühendis olarak ajanları kullanarak daha önce pek çalışmadığım bir teknoloji üzerine bir uygulama geliştirebilirim. Birkaç hafta içerisinde bu teknolojiyle üretime hazır bir yazılım geliştirme kapasitesine erişmiş olabilirim. Ancak bu sürecin sonunda söz konusu teknoloji hakkında sahip olduğum bilgi, aynı teknolojiyi birkaç hafta boyunca bizzat araştırarak, hatalar yaparak ve bu hataların nedenlerini anlamaya çalışarak elde edeceğim bilgiyle aynı mı? Üretimde karşılaştığım olağan dışı bir durumda hangi çözümün neden işe yarayacağını kendi deneyimlerimden hareketle değerlendirebilecek miyim?

AI bu deneyimi edinmeme de yardımcı olabilir. Fakat başarılı bir yazılım geliştirmiş olmam tek başına bu deneyimi edindiğimin bir göstergesi değil.

## Human in the Lead yaklaşımı bizi bu problemden kurtarıyor mu?

Human in the Lead yaklaşımıyla insanı yalnızca AI tarafından gerçekleştirilen faaliyetleri onaylayan bir konumda bırakmayıp daha etkin bir rol üstlenmesini sağlamaya çalışıyoruz. Bence son derece değerli bir yaklaşım. Fakat burada da benzer bir soru ile karşılaşıyoruz.

Bir yazılım mühendisi olarak geliştirme işlerini ajanlara devrettikten sonra genellikle daha üst seviyedeki faaliyetlere yoğunlaşıyorum. Ancak zaman içerisinde iş gereksinimlerini analiz etmek, teknik alternatifleri belirlemek, geliştirme planlarını oluşturmak ve bu planların başarısını değerlendirmek için de AI'dan giderek daha fazla faydalanıyorum.

İnsanlar elbette hiçbir zaman kendi düşüncelerini diğer insanlardan ve bilgi kaynaklarından tamamen bağımsız olarak oluşturmadılar. Mesleki bilgi birikimimizi eğitim, deneyim, okuduğumuz kitaplar ve ekip arkadaşlarımızla yaptığımız tartışmalar sayesinde geliştiriyoruz. Yapay zekâdan yararlanmanın bu açıdan da önemli faydaları var.

Ancak bir problemi tanımlamak için AI'dan yararlandığım, çözüm yollarını AI'a oluşturtup bunlar arasından seçim yaptığım ve daha sonra seçtiğim çözümün uygunluğunu da bir AI sistemiyle değerlendirdiğim bir çalışma modelinde, sürecin hangi aşamasında kendi muhakememi geliştirdiğimi sorgulamam gerektiğini düşünüyorum.

![Bir kararın her aşamasında AI kullanıldığında muhakemenin yeri]({{ root.url }}/media/dongude-insan/02-muhakeme-nerede.svg)

Bilişsel egemenlik (*cognitive sovereignty*) kavramının yazılım mühendisliği açısından benim için anlamı burada ortaya çıkıyor. Bir yazılım sisteminin nasıl geliştirilmesi ve nasıl çalışması gerektiği konusunda kendi görüşlerimizi oluşturabilme, farklı görüşleri değerlendirebilme, gerektiğinde bize sunulan seçeneklerin dışında alternatifler üretebilme ve bu kararların sonuçlarını üstlenebilme kabiliyetimizi koruyabiliyor muyuz?

Bir kararı verme yetkisine sahip olmamız, o kararı bağımsız biçimde oluşturabilecek yetkinliğe de sahip olduğumuz anlamına gelmiyor. Bir ekipte her türlü yetkilendirme ve onay mekanizması eksiksiz çalışıyor olabilir. Buna rağmen kararların oluşturulma biçimi zaman içerisinde o kadar değişebilir ki insanın rolü, AI tarafından oluşturulan düşünce ve önerileri kabul etmek ile sınırlı hale gelebilir.

## İnsan kontrolünün sürdürülebilirliği

Bütün bu tartışmadan geleneksel yöntemlerle yazılım geliştirmeye devam etmemiz veya AI'ın ürettiği her kod satırını insanlar tarafından incelenmeden kullanmamamız gerektiği sonucunu çıkarmıyorum. Gelecekte insanın yazılım geliştirme ve işletme süreçlerindeki kontrolü bugünkünden çok daha farklı soyutlama seviyelerinde, farklı yöntemler ve araçlar üzerinden gerçekleşebilir.

Ancak Human in the Loop veya Human in the Lead yaklaşımlarını organizasyonlarımızda gerçekten hayata geçirmek istiyorsak, yalnızca AI sistemlerinin hangi eylemleri için insan onayı isteyeceğimizi belirlememiz yeterli olmayacak. O onayı verecek insanların hangi yetkinliklere sahip olmaları gerektiğini ve bu yetkinlikleri çalışma hayatları boyunca nasıl geliştirebileceklerini de düşünmemiz gerekiyor.

![Onay mekanizması ve insan muhakemesi birlikte ele alındığında insan kontrolü]({{ root.url }}/media/dongude-insan/03-onay-ve-muhakeme.svg)

Bu açıdan yazılım şirketlerinde verimlilik ile mesleki gelişim arasındaki ilişkiye yeniden bakmamız gerektiğini düşünüyorum. Bir mühendisin yeni bir teknolojiyi anlamak için zaman harcaması, ajanlardan bağımsız bir çözüm üzerinde düşünmesi veya bir sistemin davranışını kendi oluşturduğu hipotez üzerinden incelemesi, kısa vadede AI'a aynı işi yaptırmaktan daha maliyetli görünebilir. Ancak uzun vadede bu faaliyetler, geliştirdiğimiz ve kullandığımız AI sistemleri üzerinde insan kontrolünü sürdürebilmek için ihtiyaç duyduğumuz yetkinliklere yapılan bir yatırım olabilir.

Yazılım geliştirme platformlarımızı nasıl daha verimli hale getirebileceğimizi anlamak için ciddi bir zaman ve kaynak harcıyoruz. Bence bu platformların bir parçası olarak çalışan insanların, ihtiyaç duyduğumuz mühendislik yetkinliklerini koruyup geliştirebilmesine de benzer bir mühendislik problemi olarak bakmalıyız. Örneğin kritik bir mimari kararı değerlendirmesi veya olağan dışı bir sistem davranışına müdahale etmesi beklenen bir mühendisin, AI'dan yararlanıyor olsa bile kendi değerlendirmesini oluşturabilmesi için gerekli bilgiye, uygulama deneyimine ve zamana sahip olmasını sağlamak gerekiyor.

Yapay zekâ sistemlerini insan kontrolünde tutabilmek için daha gelişmiş teknik mekanizmalar, standartlar ve protokoller tasarlayacağız. Ancak bütün bu mekanizmaların içerisinde yer alacak insanın birkaç yıl sonraki bilişsel ve mesleki yetkinliklerinin ne olacağını da bugünden düşünmeye başlamamız gerekiyor.

Human in the Loop ve Human in the Lead'i henüz günlük çalışma biçimlerimize tam olarak yerleştirememişken bu yaklaşımların dayandığı insan yetkinliklerini de korumayı başarabildiğimizden emin olmalıyız. Aksi halde bir döngüde insanın bulunması ile o döngünün gerçekten insan kontrolünde olması arasındaki fark zaman içerisinde giderek açılabilir.

## Kaynaklar

1. Erl Kodra, 10 Aralık 2026: [*Artificial Intelligence and the Loss of Human Sovereignty*](https://erlkodra.substack.com/p/artificial-intelligence-and-the-loss)
2. Ali Özgür, Şubat 2026: [HARP: Human Authorization & Review Protocol]({% post_url 2026-02-22-harp-spec-intro %})
3. Lisanne Bainbridge, *Automatica*, 19(6), 775-779, 1983: [*Ironies of Automation*](https://doi.org/10.1016/0005-1098%2883%2990046-8)
4. Mica R. Endsley, Esin O. Kiris, *Human Factors*, 37(2), 381-394, 1995: [*The Out-of-the-Loop Performance Problem and Level of Control in Automation*](https://doi.org/10.1518/001872095779064555)
5. Ali Özgür, Nisan 2026: [AI Destekli Yazılım Geliştirmede Bilişsel Yük]({% post_url 2026-04-21-cognitive-load-ai-aug-coding %})
6. Hao-Ping (Hank) Lee, Advait Sarkar, Lev Tankelevitch, Ian Drosos, Sean Rintel, Richard Banks, Nicholas Wilson, *Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems*, 2025: [*The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers*](https://doi.org/10.1145/3706598.3713778)
7. Judy Hanwen Shen, Alex Tamkin, arXiv:2601.20245, v3, 23 Kasım 2026: [*How AI Impacts Skill Formation*](https://arxiv.org/abs/2601.20245v3)
8. Ali Özgür, Ağustos 2026: [AI Çağında Junior Geliştiricileri Kaybetmemeliyiz]({% post_url 2026-08-27-apprenti-junior-devs %})

---

{% include share_twitter_tr.html %}

---
