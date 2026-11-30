---
layout: post
title: "Yapay Zekâ Kriptografinin Matematiksel Temellerini Sarsabilir mi?"
subtitle: "AI destekli matematiksel keşifler, kuantum bilgisayarlar ve yazılım mühendisliğinde yeniden düşünmemiz gereken güvenlik varsayımları"
date: 2026-11-30
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - cryptography
  - security
  - post-quantum-cryptography
  - crypto-agility
  - p-vs-np
---

Son birkaç gündür yapay zekâ ve teorik bilgisayar bilimleri dünyasında oldukça ilginç bir tartışma yaşanıyor. Anthropic ve OpenAI gibi şirketlerin, modern kriptografinin temelini oluşturan bazı matematiksel problemlere ilişkin henüz kamuoyuyla paylaşmadıkları önemli algoritmik keşifler yaptıkları konuşuluyor. İddialar arasında RSA algoritmasının güvenliğini ortadan kaldırabilecek yöntemlerden kuantum bilgisayarlara karşı geliştirdiğimiz yeni nesil kriptografik algoritmalardaki zayıflıklara kadar farklı konular var.

26 Kasım 2026 tarihinde Nature'da yayımlanan bir yazı bu tartışmayı ele alıyor [1]. Teorik bilgisayar bilimleri ve kuantum hesaplama alanındaki çalışmalarıyla tanınan Scott Aaronson, birden fazla güvenilir kaynaktan edindiği bilgiler doğrultusunda AI laboratuvarlarının önemli matematiksel keşifler yaptığını düşündüğünü belirtiyor. Aaronson 27 Kasım tarihli blog yazısında da teorik kriptanaliz alanında önemli bir gelişmeye ilişkin güvenilir bulduğu ancak henüz doğrulanmamış bilgilere sahip olduğunu, söz konusu gelişmenin ise bugün kullanımda olan kriptografik sistemler açısından yakın bir tehlike oluşturmasını beklemediğini ifade ediyor [2].

{::comment}end-of-excerpt{:/comment}

Bütün bunlar yaşanırken aralarında MIT, Stanford, Cornell ve Johns Hopkins gibi üniversitelerden araştırmacıların da bulunduğu 21 uzmanın katılımıyla Cryptography Incident Review Group (CIRG) adı verilen bir çalışma grubu oluşturuldu [3]. Grubun amacı kriptografik algoritmalardaki önemli zayıflıkların nasıl açıklanacağı, etkilenen taraflarla nasıl iletişim kurulacağı ve bu gelişmeler karşısında sistemlerin dayanıklılığının nasıl sağlanacağı konusunda çalışmalar yapmak.

Henüz Anthropic veya OpenAI tarafından RSA gibi yaygın olarak kullanılan bir algoritmanın pratik anlamda kırıldığını gösteren bir araştırma yayımlanmış değil. Ancak son aylarda her iki şirketin de kamuoyuyla paylaştığı matematiksel keşiflere baktığımızda [4] [5], yaşanan tartışmanın neden bu kadar ciddiye alındığını anlamak mümkün.

Bu yazıda tartışmanın matematiksel detaylarından ziyade yazılım mühendisliği ve teknoloji dünyası açısından ne anlama gelebileceği üzerinde durmak istiyorum. Çünkü burada uzun yıllardır üzerinde çok fazla düşünmeden kabul ettiğimiz bazı mühendislik varsayımlarını yeniden değerlendirmemizi gerektirebilecek bir dönüşüm görüyorum.

## Yazılımlarımızın Güvenliği Matematiksel Varsayımlara Dayanıyor

Günlük hayatımızda kullandığımız dijital sistemlerin önemli bir bölümünün güvenliği, bazı matematiksel problemlerin mevcut hesaplama yöntemleriyle makul sürelerde çözülemeyeceği varsayımına dayanıyor.

Örneğin RSA algoritmasının temelinde iki büyük asal sayının çarpımını hesaplamanın kolay, elde edilen sayıyı tekrar asal çarpanlarına ayırmanın ise yeterince büyük sayılar söz konusu olduğunda son derece zor olması yatıyor. Eliptik eğri kriptografisinde (Elliptic Curve Cryptography, ECC) ise farklı bir matematiksel problemden, eliptik eğriler üzerindeki ayrık logaritma probleminin hesaplama zorluğundan faydalanıyoruz.

Bu problemlerin çözülmesinin matematiksel olarak imkânsız olduğunu bilmiyoruz. Bildiğimiz şey, mevcut algoritmalar ve hesaplama kaynaklarıyla belirli büyüklükteki problemlerin çözülmesinin pratik olarak mümkün olmadığı.

Aslında burada ilginç bir mühendislik tercihi yapıyoruz. Geliştirdiğimiz sistemlerin güvenliğini yalnızca bugün sahip olduğumuz teknolojik yeteneklere değil, henüz keşfetmediğimiz matematiksel yöntemlere ilişkin varsayımlara da bağlıyoruz.

Bir yazılım kütüphanesindeki güvenlik açığını gidermek için ilgili kodu değiştirebilir, test edebilir ve yeni bir sürüm yayımlayabiliriz. Ancak kullandığımız kriptografik algoritmanın dayandığı matematiksel varsayım geçerliliğini kaybederse problem artık yazılımın doğru geliştirilip geliştirilmediğiyle ilgili olmaktan çıkıyor. Yazılımımızı bütün mühendislik standartlarına uygun biçimde geliştirmiş olsak bile güvenlik açısından sorunlu bir sistemle karşı karşıya kalabiliyoruz.

![Uygulamadan matematiksel varsayıma kadar güvenlik katmanları]({{ root.url }}/media/ai-kriptografi/01-guvenlik-katmanlari.svg)

## Yapay Zekâ Artık Sadece Yazılımlardaki Güvenlik Açıklarını Bulmuyor

28 Temmuz 2026 tarihinde Anthropic tarafından yayımlanan *Discovering Cryptographic Weaknesses with Claude* başlıklı araştırma bu açıdan oldukça önemli [4].

Anthropic araştırmacıları Claude Mythos Preview kullanarak iki farklı kriptografik algoritmaya yönelik yeni saldırı yöntemleri geliştirdiklerini açıkladılar. Bunlardan ilki kuantum bilgisayarlar karşısında güvenli olması hedeflenen, kafes tabanlı HAWK isimli dijital imza algoritmasıyla ilgili. Bu saldırı algoritmanın etkin anahtar boyutunu yarıya indiriyor. İkincisi ise yaygın olarak kullandığımız AES algoritmasının işlem turu sayısı azaltılmış bir versiyonuyla, AES-128'in 10 turundan 7'sini kullanan bir sürümüyle ilgili.

Her iki sonuç da bugün üretim ortamlarında kullandığımız sistemlerin doğrudan tehlikede olduğu anlamına gelmiyor. Ancak araştırmanın bence asıl önemli tarafı, yapay zekânın kriptografik algoritmaların yazılım implementasyonlarındaki hataları bulmanın ötesine geçerek algoritmaların kendilerine ilişkin yeni matematiksel yöntemler geliştirebilmesi.

Güvenlik alanında yapay zekânın kullanımını bugüne kadar ağırlıklı olarak kaynak kod analizi, zafiyet tespiti, saldırı simülasyonları ve güvenlik operasyonlarının otomasyonu üzerinden tartıştık. Burada ise farklı bir yetenekten bahsediyoruz. Yapay zekâ, doğru implemente edilmiş bir algoritmanın neden düşündüğümüz kadar güvenli olmayabileceğini ortaya çıkaran bilimsel araştırmanın bir parçası haline geliyor.

Bu yeteneğin önümüzdeki yıllarda ne ölçüde gelişeceğini henüz bilmiyoruz. Ancak yapay zekânın matematiksel keşif kapasitesindeki artışın siber güvenlik açısından da takip edilmesi gereken bir gösterge haline geldiğini düşünüyorum.

## P = NP Tartışmasının Konuyla İlişkisi

Son günlerdeki tartışmaların önemli bir bölümü bilgisayar bilimlerinin en eski ve en önemli problemlerinden biri olan P = NP etrafında şekilleniyor.

Çok kabaca ifade etmek gerekirse P = NP problemi, çözümünün doğruluğunu etkin biçimde kontrol edebildiğimiz her problemin çözümünü de etkin biçimde bulup bulamayacağımızla ilgili. Bu soruya olumlu bir yanıt verilmesi ve yeterince verimli algoritmaların geliştirilebilmesi modern kriptografi açısından son derece önemli sonuçlar doğurabilir.

> **P ve NP'yi deneyerek anlamak:** Konuyu teknik arka planı olmayan okurlar için de anlaşılır hale getirmek amacıyla [P vs NP](https://p-vs-np.space.fast/) başlıklı bir sayfa hazırladım [6]. Sayfada bir çözümü *bulmak* ile önerilen bir çözümü *doğrulamak* arasındaki fark; şifreli kilit, sudoku, harita boyama, rota, tutar ve asal çarpanlara ayırma olmak üzere altı etkileşimli örnek üzerinden deneyimlenebiliyor. Her örnekte rastgele yeni bir problem üretiliyor. Problem büyüdükçe olası çözüm sayısının ve en kötü durumdaki arama süresinin nasıl patladığını gösteren bir kaydırıcı, P = NP ve P ≠ NP senaryolarının karşılaştırması ve kısa bir quiz de sayfada yer alıyor. Özellikle son örnek, RSA'nın dayandığı asimetriyi, yani çarpmanın kolay ama çarpanlara ayırmanın zor olmasını doğrudan gösteriyor.

Ancak kriptografinin güvenliğini tehdit edecek matematiksel keşiflerin yapılabilmesi için P = NP probleminin çözülmesi gerekmiyor. Asal çarpanlara ayırma ve ayrık logaritma problemleri NP sınıfında yer alsa da NP'nin en zor problemlerinden oluşan NP-tam (NP-complete) problemler arasında olduklarını bilmiyoruz. Bu nedenle RSA'nın güvenliğini ortadan kaldırabilecek yeterince verimli bir asal çarpanlara ayırma algoritmasının geliştirilmesi, P = NP problemi hakkında kesin bir sonuca ulaşmadan da mümkün olabilir. Benzer bir durum eliptik eğri kriptografisi ve diğer kriptografik yöntemler için de geçerli.

Diğer taraftan P ile NP'nin birbirine eşit olmadığının kanıtlanması da bugün kullandığımız kriptografik algoritmaların güvenli olduğunu garanti etmiyor. Aaronson'un da hatırlattığı gibi P ≠ NP güvenli kriptografi için gerekli, ancak yeterli bir koşul değil [2]. P ≠ NP, bazı problemlerin en kötü durumda zor olduğunu söyler. Kriptografi ise rastgele üretilmiş anahtarlar için problemlerin neredeyse her zaman zor olmasına ihtiyaç duyar.

![P, NP, NP-tam problemler ve kriptografik problemlerin konumu]({{ root.url }}/media/ai-kriptografi/02-p-np-haritasi.svg)

26 Ekim 2026 tarihinde OpenAI, modellerinin teorik bilgisayar bilimlerinde uzun süredir kabul gören Exponential Time Hypothesis (ETH) olarak adlandırılan varsayımı çürüten bir sonuç ürettiğini ve bu sonucun Lean ile formal olarak doğrulandığını açıkladı [5]. ETH, kabaca 3-SAT gibi NP-tam problemlerin üstel süreden belirgin biçimde daha hızlı çözülemeyeceğini öne süren ve karmaşıklık teorisindeki pek çok sonucun dayandığı bir varsayımdı.

ETH'nin çürütülmesi doğrudan RSA'nın kırıldığı veya P = NP probleminin çözüldüğü anlamına gelmiyor. Ancak yapay zekânın yalnızca bilinen algoritmaları daha iyi uygulayan bir araç olmaktan çıkıp hesaplama karmaşıklığına ilişkin yıllardır geçerli kabul edilen varsayımların yeniden değerlendirilmesini sağlayabilecek bir araştırma aracı haline gelmesi oldukça önemli bir gelişme.

## Kuantum Bilgisayarlara Hazırlanırken Yapay Zekâ ile Karşılaşmak

Kriptografi dünyasında son yıllarda gündemin önemli bir bölümünü kuantum bilgisayarlar oluşturuyordu. Yeterli kapasiteye sahip kuantum bilgisayarların gelecekte RSA ve eliptik eğri tabanlı kriptografik algoritmaların güvenliğini tehdit edebileceğini uzun zamandır biliyoruz.

Bu nedenle Post-Quantum Cryptography (PQC) olarak adlandırılan, kuantum bilgisayarlarla gerçekleştirilebilecek saldırılara karşı da güvenli olması hedeflenen algoritmalar geliştiriliyor ve mevcut sistemlerin bu algoritmalara geçişi planlanıyor.

NIST tarafından standartlaştırılan ML-KEM [7] ve ML-DSA [8] gibi algoritmaların dayandığı matematiksel problemler geleneksel açık anahtarlı kriptografide kullandıklarımızdan farklı. Bu algoritmaların önemli bir bölümünde kafes tabanlı kriptografi (lattice-based cryptography) olarak adlandırılan matematiksel yapılardan faydalanılıyor. Temmuz ayında yayımlanan HAWK sonucunun da kafes tabanlı bir algoritmayla ilgili olduğunu hatırlatmakta fayda var.

Kasım ayındaki tartışmanın özellikle dikkat çekici taraflarından biri de burada ortaya çıkıyor. 16 ve 17 Kasım tarihlerinde MIT'de gerçekleştirilen, kafes tabanlı kriptografi odaklı bir çalıştayın programında başlangıçta Anthropic'in sonuçlarının değerlendirilmesine ilişkin bir oturum yer alıyordu. Söz konusu sonuçların detayları kamuoyuyla paylaşılmış değil ve çalıştay programından hareketle herhangi bir algoritmanın güvenliğini kaybettiği sonucuna varmak mümkün değil.

Ancak gelecekte karşılaşmayı beklediğimiz kuantum bilgisayar tehdidine karşı geliştirdiğimiz matematiksel yöntemlerin, henüz yeterli kapasitede kuantum bilgisayarlar ortaya çıkmadan önce AI destekli araştırmalar sonucunda yeniden değerlendirilmek zorunda kalınması ilginç bir olasılık.

Üstelik kuantum bilgisayarlarla ilgili riskleri değerlendirirken donanım kapasitesi, hata düzeltme yöntemleri ve teknolojinin olgunlaşması gibi nispeten gözlemlenebilir parametreleri takip edebiliyoruz. Matematiksel bir keşfin ne zaman yapılabileceğini öngörmek ise çok daha zor.

![Klasik kriptanaliz, kuantum bilgisayarlar ve AI destekli keşiflerin farklı algoritmalar üzerindeki etkisi]({{ root.url }}/media/ai-kriptografi/03-tehdit-matrisi.svg)

27 Kasım tarihinde Financial Times'da yayımlanan bir haberde İngiltere Merkez Bankası Başkanı Andrew Bailey'nin henüz kullanıma sunulmamış yapay zekâ modellerinin kriptografik sistemler üzerindeki potansiyel etkilerine ilişkin kaygıları aktarılıyor [9]. Finans kuruluşlarından yalnızca kuantum bilgisayarlardan kaynaklanabilecek risklere değil, gelişmiş yapay zekâ modellerinin oluşturabileceği kriptografik risklere karşı da hazırlık yapmaları isteniyor.

## Yazılım Mühendisliği Açısından Kriptografik Çeviklik

Yazılım mimarisi açısından bütün bu gelişmelerin kriptografik çeviklik (crypto-agility) olarak adlandırılan kavramı daha önemli hale getireceğini düşünüyorum.

Kriptografik çeviklik, bir sistemin kullandığı kriptografik algoritmaları, protokolleri, anahtarları ve ilgili bileşenleri sistemin tamamını yeniden geliştirmek zorunda kalmadan değiştirebilme kabiliyeti olarak tanımlanabilir.

Aslında yazılım mühendisliğinde benzer bir yaklaşımı pek çok farklı alanda uyguluyoruz. Veritabanı bağımlılıklarını, mesajlaşma altyapısını, depolama servislerini veya harici sistemlerle entegrasyonlarımızı yönetilebilir hale getirmek için çeşitli soyutlama mekanizmalarından faydalanıyoruz. Ancak kriptografik algoritmaları çoğu zaman uzun yıllar boyunca değişmeyecek altyapı bileşenleri olarak ele alıyoruz.

Bu yaklaşımın özellikle uzun yaşam döngüsüne sahip yazılımlar açısından yeniden değerlendirilmesi gerektiğini düşünüyorum. Bir bankacılık uygulamasının, endüstriyel otomasyon sisteminin veya fiziksel bir cihazın yazılımının kullanılacağı süre, o yazılımın ilk geliştirildiği tarihte tercih edilen kriptografik algoritmanın güvenli kabul edileceği süreden daha uzun olabilir.

![Uygulamaların kullanım süresi ile kriptografik varsayımların geçerlilik süresi]({{ root.url }}/media/ai-kriptografi/05-yasam-dongusu.svg)

Kriptografik çevikliği bir mimari gereksinim olarak ele aldığımızda aşağıdaki konular önem kazanıyor:

- Yazılımın hangi kriptografik algoritmaları, protokolleri ve kütüphaneleri nerede kullandığının belirlenmesi.
- Uygulama kodunun belirli bir kriptografik algoritmaya olan doğrudan bağımlılığının azaltılması.
- Anahtarların ve sertifikaların güvenli biçimde yenilenebilmesi.
- Kriptografik algoritma geçişlerinin mevcut veriler ve diğer sistemlerle uyumluluk açısından planlanması.
- Kullanımdan kaldırılan algoritmaların sistem genelinde gerçekten devre dışı bırakıldığının doğrulanması.
- Olağan dışı bir kriptografik zafiyet durumunda uygulanabilecek geçiş planlarının hazırlanması ve test edilmesi.

Buradaki amaç her uygulama için yeni bir kriptografi framework'ü geliştirmek veya algoritma seçimini kontrolsüz biçimde konfigüre edilebilir hale getirmek değil. Standartlara uygun, güvenilir implementasyonlardan faydalanırken değişikliklerin yönetilebilir, denetlenebilir ve test edilebilir olmasını sağlamak.

![Kriptografik çeviklik için soyutlama katmanı, envanter ve geçiş döngüsü]({{ root.url }}/media/ai-kriptografi/04-kriptografik-ceviklik.svg)

Son yıllarda yazılımlarımızın hangi bileşenlerden oluştuğunu belirlemek için Software Bill of Materials (SBOM) kullanımını giderek yaygınlaştırıyoruz. Benzer şekilde Cryptographic Bill of Materials (CBOM) olarak adlandırılan kriptografik bileşen envanterinin de özellikle kurumsal yazılımlar ve kritik altyapılar açısından yaygınlaşacağını düşünüyorum [10].

Bir algoritmanın güvenliğini kaybettiği açıklandığında organizasyonun ilk işi o algoritmayı hangi sistemlerinde kullandığını araştırmak olmamalı. Bu bilgi, yazılım yaşam döngüsü boyunca üretilen ve güncel tutulan mühendislik bilgisinin bir parçası olmalı.

## Endüstriyel Sistemler Açısından Durum Biraz Daha Karmaşık

Kurumsal web uygulamalarında bir kriptografi kütüphanesini güncellemek veya bir sertifikayı değiştirmek, gerekli mimari ve operasyonel altyapı mevcutsa nispeten yönetilebilir bir süreç.

Ancak üretim teknolojileri, endüstriyel otomasyon ve IoT sistemleri söz konusu olduğunda durum farklılaşıyor. Bu sistemlerde on, on beş, hatta yirmi yıl boyunca kullanımda kalması beklenen donanımlar ve yazılımlar bulunabiliyor. Bazı cihazların uzaktan güncellenmesi mümkün değilken bazılarında kullanılan işlemci ve bellek kapasitesi yeni nesil kriptografik algoritmaların kullanılmasını zorlaştırabiliyor.

Üstelik bu sistemlerde güvenlik yalnızca verilerin gizliliğiyle ilgili değil. Bir cihazın kimliğinin doğrulanması, firmware güncellemelerinin güvenilirliği, üretim hattındaki ekipmanlara gönderilen komutların yetkili bir sistemden gelip gelmediğinin belirlenmesi gibi fiziksel sonuçları olabilecek konular da kriptografik mekanizmalara bağlı.

Dolayısıyla bir endüstriyel sistemin yaşam döngüsünü planlarken yalnızca donanımın ekonomik ömrünü veya yazılımın bakım süresini değil, kullanılan güvenlik mekanizmalarının değiştirilebilirliğini de dikkate almamız gerekiyor.

Kuantum bilgisayarların yanı sıra AI destekli matematiksel keşiflerin de kriptografik risk oluşturabileceği bir dünyada bu sistemlerin güvenlik güncellemelerini hangi zaman aralıklarında gerçekleştirebileceğimiz önemli bir mimari ve operasyonel kriter haline gelebilir.

## Yapay Zekâ Bir Taraftan da Yeni Güven Mekanizmaları Oluşturuyor

Konunun yalnızca güvenlik tehditleri üzerinden değerlendirilmemesi gerektiğini düşünüyorum. Yapay zekâ araştırmaları bir taraftan mevcut kriptografik varsayımları sorgularken diğer taraftan yeni kriptografik yöntemlerin geliştirilmesine ve uygulanmasına da katkıda bulunuyor.

Anthropic'in 2 Kasım 2026 tarihinde yayımladığı *Progress on Provable Inference for Large Language Models* başlıklı araştırma bunun ilginç bir örneği [11].

Araştırmada FlashProve adı verilen bir sistem aracılığıyla, bir yapay zekâ modelinden aldığımız cevabın gerçekten belirtilen model tarafından üretildiğinin kriptografik olarak doğrulanabilmesine yönelik çalışmalar ele alınıyor. Sıfır bilgi ispatları (zero-knowledge proofs) olarak adlandırılan yöntemlerden faydalanılan bu yaklaşım, modelin ağırlıklarını açıklamak zorunda kalmadan modelin gerçekleştirdiği hesaplamaya ilişkin doğrulanabilir kanıtlar üretilmesini hedefliyor.

Bugün bir AI sağlayıcısının API'sini kullanırken bize sunulan model kimliğine büyük ölçüde güveniyoruz. Bir servis sağlayıcısının maliyet optimizasyonu amacıyla arka planda farklı bir model kullanıp kullanmadığını yalnızca üretilen cevaplara bakarak kesin biçimde belirlememiz mümkün değil.

Özellikle AI ajanlarının farklı organizasyonlar arasında iletişim kurduğu, birbirlerine görev devrettiği ve ürettikleri sonuçları diğer sistemlere aktardığı mimarilerde doğrulanabilir model çalıştırma mekanizmalarının önemli hale gelebileceğini düşünüyorum. Bu tür mimarileri [Ajan İnterneti]({% post_url 2026-11-24-ajan-interneti-part-1-a2a-kesif-ve-sozlesmeler %}) serisinde ayrıntılı olarak ele almıştım.

Bu tür mekanizmalar üretilen cevabın doğru olduğunu garanti etmiyor. Ancak cevabın hangi model tarafından ve tanımlanan hangi hesaplama koşulları altında üretildiğine ilişkin güven mekanizmaları oluşturulmasını sağlayabilir.

Bir tarafta AI modellerinin kriptografik algoritmalara yönelik yeni matematiksel saldırılar geliştirebildiği, diğer tarafta ise AI sistemlerine güvenebilmek için daha fazla kriptografik doğrulama mekanizmasına ihtiyaç duyduğumuz ilginç bir dönemden geçiyoruz.

## Güvenlik Varsayımlarının da Bir Yaşam Döngüsü Var

Daha önce yapay zekânın yazılım geliştirme süreçlerine etkisini ele aldığım [Frankenstein Yazılımlar]({% post_url 2026-10-03-ai-frankenstein-software %}) ve [Yazılımın Kalıcı Olması Gerekiyor mu?]({% post_url 2026-10-20-ai-disposable-software %}) yazılarında, bu teknolojinin yalnızca kod üretme biçimimizi değil, mühendislik açısından neyi değerli gördüğümüzü de değiştirdiğini tartışmıştım.

Kriptografi alanındaki gelişmeler de benzer bir dönüşüme işaret ediyor olabilir. Bugüne kadar güvenli kabul ettiğimiz bazı matematiksel varsayımların geçerlilik süresi ile geliştirdiğimiz yazılımların yaşam döngüsü arasındaki ilişkiyi yeterince sorgulamamış olabiliriz.

Bence burada yapay zekânın mevcut kriptografik algoritmaları ne zaman kırabileceğini tahmin etmeye çalışmaktan daha anlamlı bir mühendislik sorusu var: Yazılımlarımızın dayandığı bir güvenlik varsayımı geçerliliğini kaybettiğinde sistemlerimizi ne kadar hızlı, güvenli ve düşük maliyetle dönüştürebileceğiz?

Henüz son günlerde konuşulan matematiksel keşiflerin gerçek kapsamını bilmiyoruz. Bunların mevcut kriptografik sistemler açısından ne ölçüde önemli olduğunu değerlendirebilmek için araştırmaların yayımlanması ve bağımsız uzmanlar tarafından incelenmesi gerekiyor.

Ancak yapay zekânın bilimsel keşif süreçlerindeki rolü düşünüldüğünde, kriptografik algoritmaların da diğer yazılım bileşenleri gibi yönetilmesi gereken bir yaşam döngüsüne sahip olduğunu kabul etmek için söz konusu iddiaların doğrulanmasını beklememiz gerekmiyor.

## Kaynaklar

1. Nature, 26 Kasım 2026: [Has AI just cracked Internet encryption? Rumoured 'bombshell' stuns scientists](https://www.nature.com/articles/d41586-026-03875-6)
2. Scott Aaronson, Shtetl-Optimized, 27 Kasım 2026: [Every call](https://scottaaronson.blog/?p=10387)
3. [Cryptography Incident Review Group (CIRG)](https://cirg.org/)
4. Anthropic, 28 Temmuz 2026: [Discovering Cryptographic Weaknesses with Claude](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)
5. OpenAI, 26 Ekim 2026: [Working with Academic Communities to Build Scientific Understanding](https://openai.com/index/building-scientific-understanding-with-academic-communities/)
6. Ali Özgür, Kasım 2026: [P vs NP: Is P = NP, or P ≠ NP? (etkileşimli rehber)](https://p-vs-np.space.fast/)
7. NIST, FIPS 203: [Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)](https://csrc.nist.gov/pubs/fips/203/final)
8. NIST, FIPS 204: [Module-Lattice-Based Digital Signature Standard (ML-DSA)](https://csrc.nist.gov/pubs/fips/204/final)
9. Financial Times, 27 Kasım 2026: [Andrew Bailey says unreleased AI models have raised encryption concerns](https://www.ft.com/content/450920b9-82b8-4a66-960b-5740aa7f94ae)
10. CycloneDX: [Cryptography Bill of Materials (CBOM)](https://cyclonedx.org/capabilities/cbom/)
11. Anthropic, 2 Kasım 2026: [Progress on Provable Inference for Large Language Models](https://www.anthropic.com/research/provable-inference)

*Not: Bu yazı 30 Kasım 2026 tarihi itibarıyla kamuoyuyla paylaşılmış bilgiler ve araştırmalar esas alınarak hazırlanmıştır.*

---

{% include share_twitter_tr.html %}

---
