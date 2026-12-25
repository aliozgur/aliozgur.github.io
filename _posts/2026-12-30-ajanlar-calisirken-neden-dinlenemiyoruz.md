---
layout: post
title: "Ajanlar Çalışırken Biz Neden Dinlenemiyoruz?"
subtitle: "Zeigarnik etkisi, tamamlanmamış işlerin psikolojisi ve yapay zekâ çağında çalışma alışkanlıklarımız"
date: 2026-12-30
author: "Ali Özgür"
excerpt_separator: "{::comment}end-of-excerpt{:/comment}"
published: true
tags:
  - ai
  - ai-agents
  - psychology
  - productivity
  - work-life-balance
  - software-engineering
---

Akşam bilgisayarınızı kapatmadan önce bir *coding agent*'a ertesi gün üzerinde çalışmayı planladığınız bir geliştirme işini verdiğinizi düşünün. Ajanın işi gerçekleştirmesi için sizin bilgisayar başında olmanız gerekmiyor. Ancak bir süre sonra telefonunuzdan ajanın çalışmasını kontrol ediyor, ürettiği sonuçlara bakıyor, belki birkaç ek talimat veriyorsunuz. Yatmadan önce son bir kez daha kontrol etmek istiyorsunuz. Sabah uyandığınızda ise henüz çalışma gününüz başlamadan ajanın gece boyunca neler yaptığını merak ediyorsunuz.

{::comment}end-of-excerpt{:/comment}

Aslında gün içerisinde yazılım geliştirmek için harcadığınız aktif çalışma süresi birkaç yıl öncesine göre azalmış bile olabilir. Ancak yazılım geliştirme faaliyetlerinin gününüzün ne kadar büyük bir bölümüne yayıldığına baktığınızda farklı bir tabloyla karşılaşabilirsiniz.

Daha önce [Jevons Paradoksu ve AI Destekli Kodlama]({% post_url 2026-04-26-jevons-paradox-in-ai-coding %}) [1], [AI Destekli Yazılım Geliştirmede Bilişsel Yük]({% post_url 2026-04-21-cognitive-load-ai-aug-coding %}) [2] ve [AI Goal Gradient Loop]({% post_url 2026-07-12-ai-goal-gradient-loop %}) [3] başlıklı yazılarımda yapay zekânın yazılım üretiminin ekonomisi, geliştiricilerin bilişsel yükü ve çalışma davranışları üzerindeki etkilerini farklı açılardan ele almıştım.

Bu yazıda ise konunun biraz daha farklı bir boyutunu tartışmak istiyorum. Yapay zekâ ajanlarına iş devredebilme yeteneğimiz, devrettiğimiz işlerden zihinsel olarak uzaklaşabilme yeteneğimizden daha hızlı gelişiyor olabilir mi?

Bu sorunun cevabını ararken yaklaşık yüz yıl önce gerçekleştirilen bazı psikoloji araştırmalarına kadar gitmemiz gerekiyor.

## Zeigarnik ve Ovsiankina Etkileri

1920'li yıllarda psikolog Bluma Zeigarnik, tamamlanmış ve tamamlanmamış işlerin insan hafızası üzerindeki etkilerini araştırıyordu. Araştırmanın çıkış noktası olarak sıklıkla aktarılan gözlem, restoranlarda çalışan garsonların henüz hesabı ödenmemiş siparişleri, hesabı ödenmiş siparişlere kıyasla daha iyi hatırlamalarıydı.

Zeigarnik, 1927 yılında yayımladığı çalışmasında deney katılımcılarına çeşitli görevler verdi. Bu görevlerin bir bölümünün tamamlanmasına izin verirken bir bölümünü yarıda kesti. Deney sonrasında katılımcıların tamamlayamadıkları görevleri daha iyi hatırlama eğiliminde olduklarını gözlemledi [4].

Daha sonra Zeigarnik etkisi (*Zeigarnik Effect*) olarak adlandırılan bu olgu, tamamlanmamış işlerin neden zihnimizde daha fazla yer tutabileceğini açıklamak için kullanılan psikolojik kavramlardan biri haline geldi.

Zeigarnik ile aynı dönemde çalışan psikolog Maria Ovsiankina ise konunun farklı bir boyutuyla ilgileniyordu. İnsanların yarıda kesilen işleri hatırlamalarından ziyade, fırsat bulduklarında bu işlere geri dönme eğilimlerini araştırdı. Bugün Ovsiankina etkisi (*Ovsiankina Effect*) olarak adlandırdığımız bu olgu, yapay zekâ ajanlarıyla çalışma alışkanlıklarımızı anlamlandırmak açısından belki de daha ilginç.

Romain Ghibellini ve Beat Meier tarafından Temmuz 2025'te yayımlanan bir meta-analiz, bu iki kavram arasındaki ayrımın önemini ortaya koyuyor. Araştırmacılar geçmiş deneysel çalışmaları değerlendirdiklerinde tamamlanmamış görevlerin daha iyi hatırlandığına ilişkin genel ve güvenilir bir avantaj tespit edemiyorlar. Buna karşılık insanların yarım kalan görevlere geri dönme eğilimlerinin daha tutarlı bir bulgu olduğunu belirtiyorlar [5].

Ovsiankina etkisini inceleyen 21 yayının birleştirilmiş sonuçlarına göre deney koşullarında yarıda kesilen görevlere geri dönme oranı yaklaşık yüzde 67. Zeigarnik etkisi ise kişinin göreve ne kadar önem verdiği, motivasyonu ve deney koşulları gibi değişkenlere daha fazla bağlı görünüyor.

![Zeigarnik etkisi, Ovsiankina etkisi ve mesai dışında işi düşünme]({{ root.url }}/media/ajanlar-ve-dinlenme/01-uc-farkli-kavram.svg)

Dolayısıyla bu etkilerin herkeste aynı şekilde ortaya çıkmasını beklememek gerekiyor. Bir geliştirici akşam ajana verdiği işi ertesi sabaha kadar hiç düşünmeyebilirken bir başka geliştirici gece boyunca birkaç kez ajanın çalışmasını kontrol etme ihtiyacı hissedebilir.

Burada dikkat edilmesi gereken bir konu da söz konusu deneylerin yapay zekâ ajanlarıyla ilgili olmaması. Bu araştırmaların sonuçları, bugün gözlemlediğimiz davranışları anlamlandırmak için kullanılabilir ancak bu davranışların nedenlerini doğrudan kanıtlamıyor.

## Bir İşi Devretmek ile O İşten Zihinsel Olarak Uzaklaşmak

Yazılım geliştirme dünyasında iş devretmek veya bir işin sonucunu asenkron olarak beklemek yeni bir kavram değil. Yıllardır ekip arkadaşlarımıza görevler veriyor, CI/CD pipeline'ları çalıştırıyor, uzun süren testlerin ve deployment işlemlerinin sonuçlanmasını bekliyoruz.

Ancak coding agent'larla çalışırken devrettiğimiz işin niteliği ve işin ilerleyişiyle kurduğumuz ilişki farklılaşabiliyor. Bir ajana yeni bir modül geliştirmesi için görev verdiğimizde yalnızca belirli bir işlemin tamamlanmasını beklemiyoruz. Ajanın problemi nasıl yorumlayacağını, hangi çözümü geliştireceğini ve karşılaştığı problemleri nasıl ele alacağını da merak ediyoruz.

Üstelik sürecin herhangi bir aşamasında müdahale etme imkânımız var. Ajanın aldığı bir kararı değiştirebilir, yeni gereksinimler ekleyebilir veya başlangıçta planlamadığımız başka geliştirme işlerini de sürece dahil edebiliriz.

Bu durum, devrettiğimiz işle olan ilişkimizi tamamen sonlandırmamızı zorlaştırabilir. İşi gerçekleştiren taraf biz olmasak da işin ilerleyişini zihinsel olarak takip etmeye devam edebiliriz.

Bir başka ilginç konu ise ajanların tamamladığı işlerin bizim açımızdan her zaman tamamlanmış olmaması. Ajan kendi görevini başarıyla sonuçlandırmış olabilir ancak bizim henüz incelemediğimiz, değerlendirmediğimiz veya kabul etmediğimiz bir çıktı söz konusuysa o iş bizim açımızdan hâlâ devam ediyor demektir.

![Ajanın görevi tamamlandığında insan için devam eden iş]({{ root.url }}/media/ajanlar-ve-dinlenme/02-devretmek-ve-uzaklasmak.svg)

Bir işi operasyonel olarak devretmek ile o işten bilişsel olarak uzaklaşmak arasındaki farkın, agentic AI ile çalışma alışkanlıklarımızı anlamlandırmak açısından önemli olduğunu düşünüyorum.

## Psikolojik Uzaklaşma

İş ve organizasyon psikolojisinde psikolojik uzaklaşma (*psychological detachment*) olarak adlandırılan bir kavram var. Bu kavram, kişinin çalışma saatleri dışında yalnızca fiziksel olarak iş ortamından ayrılmasını değil, zihinsel olarak da işle ilgili faaliyetlerden uzaklaşabilmesini ifade ediyor.

Ocak 2026'da Johannes Wendsche, Oliver Weigelt ve Christine Syrek tarafından yayımlanan bir meta-analiz, tamamlanmamış işlerle mesai saatleri dışındaki işle ilgili düşünceler arasındaki ilişkiyi inceliyor [6].

Araştırmanın sonuçlarına göre tamamlanmamış işler ile mesai dışında işle ilgili düşüncelerin devam etmesi arasında pozitif bir ilişki var. Bu ilişki özellikle kişinin işle ilgili konuları olumsuz duygular eşliğinde tekrar tekrar düşünmesi (*affective rumination*) durumunda daha belirgin hale geliyor. Araştırmacılar bu durumun çalışanların dinlenme ve toparlanma süreçlerini olumsuz etkileyebileceğini belirtiyorlar.

Burada klasik Zeigarnik etkisinden biraz farklı bir konudan bahsediyoruz. Tamamlanmamış işleri daha iyi hatırlamak ile bu işlerin mesai saatleri dışında zihnimizi meşgul etmesi aynı şey değil. Dolayısıyla 2025 yılında yayımlanan meta-analizin Zeigarnik etkisinin evrensel geçerliliğini sorgulaması, tamamlanmamış işlerin dinlenme süreçlerimiz üzerindeki etkilerini ortadan kaldırmıyor.

Elbette mesai dışında işle ilgili düşünmek her zaman olumsuz bir durum değil. Yazılım geliştiricilerin yürüyüş yaparken, araba kullanırken veya kahve içerken teknik problemlere çözüm bulmaları oldukça tanıdık bir deneyim. Özellikle yaptığı işi seven insanlar açısından bu tür zihinsel faaliyetler keyifli ve tatmin edici de olabilir.

Bence burada önemli olan, kişinin ne zaman işle ilgileneceğine ve ne zaman işten uzaklaşacağına kendisinin karar verebilmesi. Akşam aklımıza gelen bir fikri değerlendirmek istememiz ile devam eden bir işten zihinsel olarak uzaklaşamadığımız için sürekli olarak o işe geri dönmemiz arasında önemli bir fark var.

## Çalışma Süresi ve Çalışmanın Zamana Yayılımı

Yapay zekânın üretkenliğimiz üzerindeki etkilerini değerlendirirken genellikle bir işi gerçekleştirmek için harcadığımız süreyi ölçüyoruz. Ancak bu ölçümün çalışma alışkanlıklarımızdaki dönüşümü anlamak için tek başına yeterli olmadığını düşünüyorum.

İki farklı çalışma biçimini ele alalım. İlkinde bir yazılım geliştirici sabah 09.00'da çalışmaya başlıyor ve akşam 17.00'de çalışma gününü tamamlıyor. İkincisinde ise bir geliştirici gün boyunca çeşitli ajanlara görevler veriyor, ajanların çıktılarını değerlendiriyor ve gerektiğinde müdahale ediyor.

İkinci geliştiricinin aktif olarak harcadığı toplam çalışma süresi ilk geliştiriciden daha az olabilir. Ancak ilk etkileşimi sabah 07.00'de, son etkileşimi ise gece 23.00'te gerçekleşiyorsa çalışma faaliyetlerinin zamana yayılımı çok daha farklı bir tablo ortaya koyuyor.

| | Geleneksel çalışma | Ajanlarla çalışma |
|---|---:|---:|
| İlk çalışma faaliyeti | 09.00 | 07.00 |
| Son çalışma faaliyeti | 17.00 | 23.00 |
| Aktif çalışma süresi | 8 saat | 5 saat |
| Çalışmanın zamana yayılımı | 8 saat | 16 saat |

Bu tamamen varsayımsal örnekte ikinci geliştirici aynı miktarda işi gerçekleştirmek için yüzde 37,5 daha az zaman harcıyor. Buna karşılık işle ilgili faaliyetlerinin gün içerisine yayılımı iki katına çıkıyor.

![Aktif çalışma süresi ve çalışmanın zamana yayılımı]({{ root.url }}/media/ajanlar-ve-dinlenme/03-zamana-yayilim.svg)

Bu tablo ikinci geliştiricinin 16 saat boyunca çalıştığı veya mutlaka daha fazla yorulduğu anlamına gelmiyor. Ajanlar çalışırken spor yapmış, ailesiyle zaman geçirmiş veya başka faaliyetlerde bulunmuş olabilir. Ancak bu faaliyetler sırasında ne ölçüde işten uzaklaşabildiği, aktif çalışma süresinden bağımsız olarak değerlendirilmesi gereken bir konu.

Geleneksel çalışma biçimlerinde mesainin sona ermesi, işin de en azından bizim açımızdan durması anlamına gelebiliyordu. Ajanlarla çalışırken ise bu doğal sınır ortadan kalkabiliyor. İşler devam ettiği sürece yeni bir sonuç, yeni bir soru veya yeni bir karar ihtiyacı ortaya çıkabilir.

Dolayısıyla çalışma süremizin azalması ile hayatımızda işe ayırdığımız zaman diliminin daralması aynı şey olmayabilir.

## Yapay Zekâ Çalışma Alışkanlıklarımızı Nasıl Değiştiriyor?

Şubat 2026'da Harvard Business Review'da yayımlanan *AI Doesn't Reduce Work, It Intensifies It* başlıklı yazı, bu konuyla ilgili oldukça ilginç bulgular içeriyor.

UC Berkeley araştırmacıları Aruna Ranganathan ve Xingqi Maggie Ye, yaklaşık 200 çalışanı olan bir teknoloji şirketinde sekiz ay boyunca yapay zekâ kullanımının çalışma alışkanlıkları üzerindeki etkilerini incelemişler [7].

Araştırmacılar çalışanların yapay zekâ kullanmaya başladıktan sonra daha geniş bir görev alanında faaliyet gösterdiklerini, paralel olarak daha fazla iş yürüttüklerini ve çalışma faaliyetlerini günün daha geniş bir bölümüne yaydıklarını gözlemlemişler.

Bence araştırmanın özellikle üzerinde durulması gereken tarafı, bu davranışların ortaya çıkması için organizasyonun çalışanlardan daha fazla iş yapmalarını istemesinin gerekmemesi. Çalışanlar kendi inisiyatifleriyle çalışma kapsamlarını genişletebiliyor, öğle tatilinde veya akşam akıllarına gelen fikirleri yapay zekâ araçlarıyla değerlendirmeye başlayabiliyorlar.

Daha önce Jevons Paradoksu ile ilgili yazımda verimlilik artışının neden toplam iş yükünü azaltmak yerine artırabileceğini ele almıştım. Burada ise aynı mekanizmanın bireysel çalışma alışkanlıklarımız açısından farklı bir sonucuyla ilgileniyorum.

Daha fazla işi başlatabilmemiz, aynı zamanda daha fazla sayıda devam eden işle yaşamamız anlamına gelebilir. Özellikle bu işleri gerçekleştiren ajanlara günün herhangi bir saatinde erişebiliyorsak çalışma faaliyetlerimizi belirli zaman dilimleriyle sınırlamak da zorlaşabilir.

Berkeley araştırmasının tek bir organizasyonda gerçekleştirilmiş nitel bir saha araştırması olduğunu unutmamak gerekiyor. Bulgular yapay zekâ kullanan bütün çalışanlara genellenemez. Ancak araştırmada tarif edilen çalışma alışkanlıklarının coding agent kullanan pek çok yazılım geliştiriciye tanıdık geleceğini düşünüyorum.

## Üretken Olmanın Verdiği Tatmin

Yapay zekâ ile yazılım geliştirirken yaşadığımız bu dönüşümün yalnızca iş yükü veya sorumluluk üzerinden açıklanabileceğini düşünmüyorum. Özellikle yazılım geliştirmeyi seven insanlar açısından meselenin bir de entelektüel tatmin boyutu var.

Yıllardır gerçekleştirmek istediğiniz ancak zaman veya kaynak yetersizliği nedeniyle ertelediğiniz bir fikrin birkaç saat içerisinde çalışan bir yazılıma dönüşmesini izlemek oldukça keyifli bir deneyim. Üstelik bir ajana verdiğimiz görevin sonucunu her zaman önceden bilmiyoruz. Ajan bazen beklentimizin altında bir çözüm üretiyor, bazen de bizi gerçekten şaşırtan bir sonuç ortaya çıkarıyor.

Bu belirsizliğin davranış psikolojisindeki değişken pekiştirme (*variable reinforcement*) mekanizmalarıyla bazı benzerlikleri olabileceğini düşünüyorum. Ancak yapay zekâ ajanlarıyla etkileşimlerin bu mekanizma üzerinden bağımlılık benzeri davranışlar oluşturduğunu söyleyebilmek için doğrudan araştırmalara ihtiyacımız var.

Burada sosyal medya kullanımından farklı olarak dikkatimi çeken bir konu var. Yapay zekâ ile yazılım geliştirirken harcadığımız zamanı kendimize gerekçelendirmek oldukça kolay. Gece yarısı telefonumuza bakmamızın nedeni bir sosyal medya gönderisini okumak değil, geliştirdiğimiz ürünün yeni bir özelliğinin tamamlanıp tamamlanmadığını görmek olabilir.

Gerçek bir değer üretiyor olmamız ve bu faaliyetten keyif almamız, çalışma alışkanlıklarımızın sürdürülebilir olup olmadığı sorusunu ortadan kaldırmıyor. Hatta yaptığımız işten keyif alıyor olmamız bu sınırları fark etmemizi daha da zorlaştırabilir.

Özellikle kendi ürünlerini geliştiren, girişimcilikle ilgilenen veya yazılım geliştirmeyi aynı zamanda bir hobi olarak gören insanlar açısından mesai kavramı zaten oldukça esnek. Yapay zekâ ajanlarının bu esnekliği nasıl etkilediği de ayrıca araştırılması gereken bir konu.

## Ajanların Çalışma Zamanı ile İnsanların Çalışma Zamanını Ayırmak

Agentic AI dünyasında *harness engineering* kapsamında ajanların hangi araçlara erişebileceğini, ne kadar kaynak tüketebileceğini, hangi koşullarda insan müdahalesine ihtiyaç duyacağını ve ürettikleri sonuçların nasıl doğrulanacağını tasarlıyoruz.

Bence bu tasarımın bir parçası da insanın hangi koşullarda sürece dahil olmasına gerek olmadığını belirlemek olmalı.

Örneğin bir ajanın gece boyunca gerçekleştireceği bir geliştirme işi sırasında karşılaştığı her problemi bize bildirmesi veya aldığı her karar için onay istemesi gerekmeyebilir. Belirli koşullarda çalışmasını durdurabilir, mevcut durumunu kayıt altına alabilir ve bizim ertesi gün vereceğimiz kararı bekleyebilir.

Bu yaklaşım, ajanın mümkün olan her an üretim yapmasını sağlamak açısından optimal olmayabilir. Ancak insan ve ajanın birlikte oluşturduğu çalışma sisteminin sürdürülebilirliği açısından daha doğru bir tercih olabilir.

Yazılım mühendisliğinde yıllardır kullandığımız bazı pratikleri bu açıdan yeniden değerlendirebiliriz.

### Devam Eden İş Sayısını Sınırlamak

Kanban'daki *Work in Progress* (WIP) limitlerinin birden fazla ajanla çalışan bireyler açısından da anlamlı olduğunu düşünüyorum. Ancak burada sınırlandırılması gereken şey yalnızca çalışan ajan sayısı değil, henüz insan değerlendirmesi veya kararı bekleyen işlerin sayısı.

On farklı ajanın birbirinden bağımsız olarak çalışabiliyor olması, bizim aynı anda on farklı işle ilgilenmemizi gerektirmemeli. Özellikle gün sonunda henüz değerlendirilmemiş işlerin birikmesi, zihinsel olarak çalışma gününü sonlandırmamızı zorlaştırabilir.

### Asenkron Değerlendirme

Ajanların ürettiği sonuçları anında değerlendirmek yerine bu değerlendirmeleri belirli zaman dilimlerinde gerçekleştirebiliriz. Ajanın bir işi tamamlaması ile bizim o işi incelemeye başlamamız arasında zorunlu bir zaman bağımlılığı olmamalı.

Benzer şekilde bildirim mekanizmalarını da yeniden düşünmemiz gerekiyor. Bir production sisteminde ortaya çıkan kritik bir problem ile yeni geliştirilen bir özelliğin testlerinin tamamlanması aynı öncelikte bir bildirim üretmemeli. Mesai saatleri dışında hangi durumlarda insan müdahalesine gerçekten ihtiyaç duyulduğunu açıkça tanımlayabilmeliyiz.

### Tamamlanmamış İşlerle Çalışma Gününü Sonlandırmak

E. J. Masicampo ve Roy Baumeister tarafından 2011 yılında yayımlanan bir araştırma, tamamlanmamış hedefler için somut planlar oluşturmanın bu hedeflerin diğer bilişsel faaliyetler üzerindeki etkilerini azaltabileceğini gösteriyor [8].

Bu bulgunun agentic AI ile çalışma biçimimiz açısından pratik bir karşılığı olabilir. Gün sonunda bütün işleri tamamlamaya çalışmak yerine devam eden işlerin mevcut durumunu, hangi koşullarda insan müdahalesine ihtiyaç duyulduğunu ve ertesi gün hangi adımlarla devam edileceğini kayıt altına alabiliriz.

Bir işin henüz tamamlanmamış olması, o işle ilgili belirsizlikleri zihnimizde taşımaya devam etmemizi gerektirmeyebilir. Güvenilir bir iş takip sistemi ve somut bir devam planı bu konuda yardımcı olabilir.

## Üretkenlik Araştırmalarında Neleri Ölçmeliyiz?

Yapay zekânın yazılım geliştirme süreçleri üzerindeki etkilerini ölçmek için gerçekleştirilen araştırmalarda genellikle görev tamamlama süresi, üretilen kod miktarı, kod kalitesi ve geliştiricilerin harcadıkları aktif çalışma süresi gibi metrikler kullanılıyor.

Ancak agentic AI ile birlikte çalışma biçimimiz değişiyorsa ölçtüğümüz metrikleri de gözden geçirmemiz gerektiğini düşünüyorum.

Özellikle aşağıdaki konularda yapılacak araştırmaların değerli olabileceği kanaatindeyim:

- Bir geliştiricinin aktif çalışma süresi ile çalışma faaliyetlerinin gün içerisine yayılımı arasındaki fark.
- Mesai saatleri dışında ajanlarla gerçekleştirilen etkileşimlerin sıklığı ve bu etkileşimlerin nedenleri.
- Gün sonunda insan değerlendirmesi bekleyen iş sayısı ile kişinin işten zihinsel olarak uzaklaşabilmesi arasındaki ilişki.
- Ajanların bildirim ve insan müdahalesi politikalarının geliştiricilerin dinlenme süreçleri üzerindeki etkileri.
- İşe duyulan ilgi, mesleki deneyim, motivasyon ve bireysel farklılıkların bu davranışlar üzerindeki etkileri.

Bu metriklerin çalışanların mesai dışındaki faaliyetlerini izlemek için değil, kullandığımız araçların ve tasarladığımız çalışma sistemlerinin insan üzerindeki etkilerini anlamak için kullanılması gerektiğini de özellikle belirtmek isterim.

Bugün elimizde tamamlanmamış işlerin mesai dışındaki zihinsel faaliyetlerle ilişkisine, insanların yarım kalan işlere geri dönme eğilimlerine ve yapay zekânın çalışma yoğunluğunu artırabileceğine ilişkin araştırmalar var. Ancak coding agent kullanımının Zeigarnik veya Ovsiankina etkisini doğrudan güçlendirdiğini söyleyebilmek için henüz yeterli bilimsel dayanağımız yok.

Bu yazıda kurduğum ilişkileri de doğrulanmış bir psikoloji teorisi olarak değil, mevcut bilimsel bulgulardan hareketle agentic AI ile çalışma alışkanlıklarımızı anlamlandırmaya yönelik hipotezler olarak değerlendirmek gerekiyor.

## Sonuç

Yapay zekâ ile yazılım geliştirmeyi oldukça heyecan verici buluyorum. Daha önce zaman veya kaynak yetersizliği nedeniyle gerçekleştiremediğimiz fikirleri hayata geçirebilmek, farklı teknolojileri deneyebilmek ve küçük ekiplerle kapsamlı ürünler geliştirebilmek önemli kazanımlar.

Ancak bu kazanımları değerlendirirken yalnızca ne kadar yazılım üretebildiğimize veya bir işi ne kadar kısa sürede gerçekleştirebildiğimize bakmanın yeterli olmadığını düşünüyorum. Çalışma faaliyetlerinin hayatımızın ne kadar büyük bir bölümüne yayıldığı ve bu faaliyetlerden ne ölçüde uzaklaşabildiğimiz de en az üretkenlik kadar önemli.

Geçmişte otomasyonun önemli amaçlarından biri insanın sürekli olarak bir makinenin başında bulunması gerekliliğini ortadan kaldırmaktı. Yazılım geliştirme faaliyetlerini giderek daha otonom hale getirebildiğimiz bir dönemde kendimizi sürekli olarak yapay zekâ ajanlarının başında buluyorsak otomasyonla neyi başarmak istediğimizi yeniden düşünmemizde fayda var.

Belki de agentic AI ile çalışma biçimimizin olgunluğunu değerlendirirken ajanlarımızın biz olmadan ne kadar uzun süre çalışabildiğinin yanında, onlar çalışmaya devam ederken bizim ne kadar rahat bir şekilde işimizden uzaklaşabildiğimize de bakmamız gerekiyor.

## Kaynaklar

1. Ali Özgür, Nisan 2026: [Jevons Paradoksu ve AI Destekli Kodlama]({% post_url 2026-04-26-jevons-paradox-in-ai-coding %})
2. Ali Özgür, Nisan 2026: [AI Destekli Yazılım Geliştirmede Bilişsel Yük]({% post_url 2026-04-21-cognitive-load-ai-aug-coding %})
3. Ali Özgür, Temmuz 2026: [AI Goal Gradient Loop: Yapay Zeka Yazılım Geliştirme Davranışımızı Değiştiriyor mu?]({% post_url 2026-07-12-ai-goal-gradient-loop %})
4. Bluma Zeigarnik, *Psychologische Forschung*, 9, 1-85, 1927: [*Das Behalten erledigter und unerledigter Handlungen*](https://doi.org/10.1007/BF02409755)
5. Romain Ghibellini, Beat Meier, *Humanities and Social Sciences Communications*, 12, 962, 2025: [*Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects*](https://doi.org/10.1057/s41599-025-05000-w)
6. Johannes Wendsche, Oliver Weigelt, Christine J. Syrek, *Anxiety, Stress, & Coping*, 39(4), 385-407, 2026: [*Unfinished work tasks and work-related thoughts during off-job time: meta-analysis of the Zeigarnik effect in a work-recovery context*](https://doi.org/10.1080/10615806.2026.2616302)
7. Aruna Ranganathan, Xingqi Maggie Ye, *Harvard Business Review*, 9 Şubat 2026: [*AI Doesn't Reduce Work, It Intensifies It*](https://hbr.org/2026/02/ai-doesnt-reduce-work-it-intensifies-it)
8. E. J. Masicampo, Roy F. Baumeister, *Journal of Personality and Social Psychology*, 101(4), 667-683, 2011: [*Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals*](https://doi.org/10.1037/a0024192)

---

{% include share_twitter_tr.html %}

---
