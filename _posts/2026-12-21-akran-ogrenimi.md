---
layout: post
title: "Yazılım Mesleğinde Akran Öğrenimi"
subtitle: "Birlikte öğrenmek, birlikte gelişmek"
date: 2026-12-21
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - peer-learning
  - career
  - junior-developers
  - mentoring
  - software-engineering
  - ai
---

Yazılım dünyasında eğitimden ve mesleki gelişimden bahsettiğimizde genellikle hangi programlama dillerinin öğrenilmesi gerektiğini, hangi eğitimlerin alınmasının faydalı olacağını, hangi kitapların okunacağını veya ne tür projeler geliştirilmesi gerektiğini konuşuyoruz. Üniversite öğrencilerinin ve sektöre yeni giren yazılım geliştiricilerin önemli bir kısmı da kendileri için bu sorulara cevap arıyor. Ancak bütün bu tartışmaların içinde yeterince konuşmadığımızı düşündüğüm bir konu var: Bu öğrenme sürecini kimlerle birlikte yürütüyoruz?

{::comment}end-of-excerpt{:/comment}

Daha önce [*AI Çağında Junior Geliştiricileri Kaybetmemeliyiz*]({% post_url 2026-08-27-apprenti-junior-devs %}) başlıklı yazımda deneyimli yazılım geliştiricilerin mesleğe yeni başlayanların yetişmesindeki rolünü ve mentörlüğün önemini ele almıştım [1]. Bu yazıda ise mesleki gelişimin daha farklı bir boyutundan, benzer bir öğrenme sürecinden geçen insanların birbirlerinin gelişimine nasıl katkı sağlayabileceklerinden, yani akran öğreniminden (*peer learning*) bahsetmek istiyorum.

## Akranlarımızdan ne öğrenebiliriz?

Akran öğrenimini, benzer eğitim veya mesleki deneyim seviyelerindeki insanların bilgi ve deneyimlerini paylaşarak birbirlerinden öğrenmeleri olarak tanımlayabiliriz. Burada herkesin aynı teknik bilgi seviyesinde olması gerekmiyor. Üniversitede aynı sınıfta okuduğunuz bir arkadaşınız algoritmalar konusunda sizden daha ileride olabilirken siz de veritabanları konusunda ondan daha fazla deneyime sahip olabilirsiniz. Birlikte çalışmaya başladığınız bir geliştirici daha önce hiç kullanmadığınız bir versiyon kontrol sistemiyle çalışmış, siz ise onun henüz karşılaşmadığı bir problemi çözmüş olabilirsiniz.

Bir arkadaşınızla aynı programlama problemini birbirinizden bağımsız olarak çözdüğünüzü düşünün. İkinizin yazdığı kod da doğru sonucu üretiyor olabilir. Ancak çözümleri karşılaştırmaya başladığınızda arkadaşınızın problemi sizden farklı şekilde ele aldığını, farklı bir veri yapısı kullandığını veya sizin hiç düşünmediğiniz bir uç durumu dikkate aldığını görebilirsiniz. Kendi çözümünüzü ona anlatırken de bazı tercihlerinizi neden yaptığınızı ilk defa sorgulamaya başlayabilirsiniz.

Yazılım mesleğinde zamanla geliştirdiğimiz önemli yetkinliklerden biri de bir problemi birden fazla açıdan değerlendirebilmek. Bunun için yalnızca farklı teknolojilerle çalışmak değil, farklı insanların aynı problemler hakkında nasıl düşündüklerini gözlemlemek de gerekiyor.

Akran öğreniminin eğitim alanındaki karşılığı yeni bir konu değil. 2009 yılında Smith ve arkadaşlarının genetik eğitimi üzerine yayımladığı bir araştırma, başlangıçta doğru cevabı kimsenin bilmediği öğrenci gruplarında bile akranlar arasındaki tartışmanın kavramsal anlayışı geliştirebildiğini gösteriyor [2]. 2011 yılında Porter ve arkadaşları tarafından bilgisayar mimarisi ve hesaplama teorisi derslerinde yapılan benzer bir çalışma da öğrencilerin tartışma sonrasında aynı kavramı ölçen yeni soruları bireysel olarak çözmede ilerleme kaydedebildiklerini ortaya koyuyor [3].

Bu sonuçların bana göre ilginç tarafı, birlikte öğrenebilmek için gruptaki bir kişinin her zaman doğru cevabı biliyor olmasının gerekmemesi. Elbette akran öğrenimi, bir eğitmenin veya deneyimli bir mentörün sağlayabileceği katkının yerini tutmuyor. Ancak deneyimli birinin size ayırabileceği zamanın sınırlı olduğu durumlarda da öğrenme sürecinizi devam ettirebilmenizi sağlıyor.

![Mentör, AI asistanı ve akranların öğrenme sürecine katkıları]({{ root.url }}/media/akran-ogrenimi/01-ogrenme-cevresi.svg)

## Bir konuyu başkasına anlatırken öğrenmek

Bir programlama diliyle birkaç uygulama geliştirmiş olmanız, o dilin bazı temel özelliklerini gerçekten anladığınız anlamına gelmeyebilir. Örneğin async/await kullanarak çalışan bir uygulama yazabilirsiniz. Ancak bir arkadaşınız size bu yapının nasıl çalıştığını, bir işlemin hangi koşullarda başka bir thread üzerinde yürütüldüğünü veya neden her asenkron işlemin paralel bir işlem olmadığını sorduğunda konuyla ilgili bilginizin sandığınız kadar derin olmadığını fark edebilirsiniz.

Bir konuyu öğrenmeye yeni başlamış bir arkadaşınızın soruları bu anlamda son derece değerli. Çünkü konuyla ilgili belirli bir deneyime ulaştığınızda artık kendinize sormadığınız bazı temel soruları o size soruyor. Daha önce çalıştığını bildiğiniz ancak neden çalıştığını hiç araştırmadığınız bir yapıyı açıklamak için dokümantasyona dönmeniz, küçük deneyler yapmanız veya mevcut bilginizi gözden geçirmeniz gerekebiliyor.

Dolayısıyla akran öğreniminde fayda yalnızca soru soran veya kendisine bir şey anlatılan kişiye ait değil. Bildiklerini anlamlı bir bütün halinde ifade etmeye çalışan kişi de önemli bir öğrenme sürecinden geçiyor. Bir konuyu paylaşmak için o konunun uzmanı olmayı beklememek gerektiğini düşünüyorum. Bilmediğimiz kısımları açıkça ifade etmek ve gerektiğinde birlikte araştırmak da bu sürecin bir parçası.

![Bir konuyu anlatırken öğrenme döngüsü]({{ root.url }}/media/akran-ogrenimi/02-anlatarak-ogrenme-dongusu.svg)

## Yapay zekâ çağında neden başka insanlarla öğrenelim?

Bugün bir yazılım öğrencisinin veya junior geliştiricinin ihtiyaç duyduğu teknik bilgiye erişebilme imkânları, benim mesleğe başladığım yıllarla karşılaştırılamayacak kadar geniş. Bir AI asistanı ile günün herhangi bir saatinde bir algoritmayı tartışabilir, yazdığımız kodu inceletebilir, anlamadığımız bir kavramın farklı örneklerle açıklanmasını sağlayabiliriz.

Ancak yazılım geliştirme mesleğini öğrenmek, yalnızca teknik sorularımıza cevap bulmaktan ibaret değil. Bir teknik tercihi başka bir insana anlatabilmek, bir eleştiriyi değerlendirebilmek, kendi fikrimizden vazgeçebilmek, bir arkadaşımızın yaklaşımındaki problemi kırıcı olmadan ifade edebilmek ve farklı görüşlere sahip olduğumuz halde ortak bir çözüm üretebilmek de mesleğin önemli parçaları.

İki öğrencinin aynı AI aracını kullanarak benzer uygulamalar geliştirmesi ile bu iki öğrencinin geliştirdikleri uygulamaları birbirlerine anlatmaları, kullanılan teknolojileri ve alınan kararları tartışmaları arasında öğrenme açısından önemli bir fark olduğunu düşünüyorum.

AI araçlarını bu sürecin dışında tutmak gibi bir önerim yok. Aksine, birlikte çalışan iki veya üç kişi anlamadıkları konuları araştırmak, alternatif çözümler üretmek ve kendi varsayımlarını test etmek için AI'dan da faydalanabilir. Ancak birlikte geçirilen zamanın tamamını AI'ın ürettiği cevabı okumaya veya kodu çalıştırmaya ayırdıklarında, birbirlerinden öğrenebilecekleri pek çok şeyi gözden kaçırabilirler.

## Birlikte öğrenmek için ne yapabiliriz?

Üniversitede okuyan veya mesleğe yeni adım atan biriyseniz, akran öğrenimi için büyük bir öğrenci topluluğuna, resmi bir programa ya da şirketiniz tarafından organize edilmiş bir etkinliğe ihtiyacınız olduğunu düşünmüyorum. Düzenli olarak bir araya gelebileceğiniz iki veya üç arkadaşınızın olması iyi bir başlangıç.

Haftanın bir günü bir algoritma problemi seçebilir, herkesin kendi çözümünü oluşturmasının ardından bir araya gelerek çözümleri inceleyebilirsiniz. Küçük bir yazılım projesi geliştirip birbirinizin pull request'lerine code review yapabilirsiniz. Bir teknik kitabı veya makaleyi okuyup tartışabilir, her hafta farklı bir arkadaşınızın öğrendiği bir teknolojiyi diğerlerine anlatmasını sağlayabilirsiniz.

Birlikte proje geliştirirken herkesin zaten iyi bildiği işi üstlenmesi de öğrenme açısından her zaman doğru bir tercih olmayabilir. Projenin başından sonuna kadar aynı kişinin frontend, bir diğerinin backend, üçüncüsünün veritabanı ile ilgilenmesi işin daha hızlı tamamlanmasını sağlayabilir. Ancak amacınız öğrenmekse, sorumlulukları zaman zaman değiştirmeniz ve birbirinizin çalıştığı alanları anlamaya çalışmanız çok daha faydalı olabilir.

![Üç kişilik bir akran grubunda sorumlulukların döndürülmesi]({{ root.url }}/media/akran-ogrenimi/03-rol-rotasyonu.svg)

Tartışmalarınızda emin olmadığınız konuları not alıp resmi dokümantasyon, küçük testler veya daha deneyimli bir geliştiricinin görüşüyle doğrulamanız da önemli. Bir grubun aynı görüşte birleşmesi, ulaştığı sonucun doğru olduğunu garanti etmiyor. Akran öğreniminin değerini artıran şeylerden biri de varsayımlarımızı birlikte sorgulayabilmek ve gerektiğinde yanlış öğrendiklerimizi düzeltebilmek.

## Akranlarımız rakibimiz mi, yol arkadaşımız mı?

Özellikle üniversitenin son yıllarında ve ilk işini arama sürecinde öğrencilerin kendilerini çevrelerindeki diğer öğrencilerle karşılaştırmaları oldukça anlaşılır. Aynı staj programlarına başvuruyor, aynı iş ilanlarını inceliyor ve benzer kariyer hedefleri oluşturuyorlar. Ancak bu rekabet algısı bazen bildiklerimizi ve keşfettiklerimizi paylaşmamızın önüne geçebiliyor.

Yazılım mesleğine uzun vadeli baktığımızda bugün birlikte ders çalıştığımız, ilk projelerimizi geliştirdiğimiz veya aynı ekipte çalıştığımız insanların yıllar sonra farklı uzmanlık alanlarında önemli deneyimler edinmiş meslektaşlarımız olabileceğini unutmamak gerekiyor. Birbirimizin gelişimine katkı sağlamak, kendi gelişimimizden vazgeçmek anlamına gelmiyor. Tam tersine, yıllar boyunca danışabileceğimiz, fikirlerimizi tartışabileceğimiz ve gerektiğinde birlikte çalışabileceğimiz mesleki ilişkilerin temelleri de bu dönemlerde atılıyor.

Bugün yazılım alanında eğitim almakta olan veya sektöre yeni giren arkadaşlara önerim, kendileri için bir öğrenme planı hazırlarken bu planın sosyal boyutunu da düşünmeleri. Hangi dili öğreneceğiniz, hangi teknolojilere yatırım yapacağınız ve hangi projeleri geliştireceğiniz elbette önemli. Ancak bu yolculuk boyunca kimlerle birlikte düşüneceğiniz, kimlere bildiklerinizi anlatacağınız ve kimlerin sorularıyla kendi bilginizi yeniden değerlendireceğiniz de mesleki gelişiminizin önemli bir parçası olacak.

## Kaynaklar

1. Ali Özgür, Ağustos 2026: [AI Çağında Junior Geliştiricileri Kaybetmemeliyiz]({% post_url 2026-08-27-apprenti-junior-devs %})
2. Michelle K. Smith, William B. Wood, Wendy K. Adams, Carl Wieman, Jennifer K. Knight, Nancy Guild, Tin Tin Su, *Science*, 323(5910), 122-124, 2009: [*Why Peer Discussion Improves Student Performance on In-Class Concept Questions*](https://doi.org/10.1126/science.1165919)
3. Leo Porter, Cynthia Bailey Lee, Beth Simon, Daniel Zingaro, *ICER '11: Proceedings of the Seventh International Workshop on Computing Education Research*, 45-52, 2011: [*Peer Instruction: Do Students Really Learn from Peer Discussion in Computing?*](https://doi.org/10.1145/2016911.2016923)

---

{% include share_twitter_tr.html %}

---
