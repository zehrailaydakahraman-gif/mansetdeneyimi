/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Scrollama, Step } from 'react-scrollama';
import { motion, AnimatePresence } from 'motion/react';
import { Newspaper, ArrowDown, ExternalLink, Activity, Trophy } from 'lucide-react';

interface NewsStep {
  id: number;
  content: React.ReactNode;
  image: string;
  link: string;
}

const HANTAVIRUS_URL = "https://www.hurriyet.com.tr/dunya/hantavirus-semptomlari-tahliye-edilen-yolcular-arasinda-yayiliyor-dso-alarma-gecti-abd-ve-fransa-hastalik-izleme-uygulamalarina-basladi-43170871";
const SPORT_URL = "https://www.hurriyet.com.tr/sporarena/ismail-kartal-surprizi-tercih-belli-oldu-43170802";
const SCAM_URL = "https://www.hurriyet.com.tr/gundem/herkesin-kullandigi-odeme-sistemini-hedef-aldilar-param-guvende-tuzagi-magdur-sayisi-artiyor-arka-planda-daha-buyuk-bir-tehdit-var-43167570";

const HANTAVIRUS_STEPS: NewsStep[] = [
  {
    id: 1,
    image: "https://bursatvcomtr.teimg.com/crop/1280x720/bursatv-com-tr/uploads/2026/05/hanta-virus-2459285.jpg",
    link: HANTAVIRUS_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-accent">01. Salgın Başlangıcı</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1548574505-5926ec00223b?q=80&w=1000&auto=format&fit=crop" 
            alt="Cruise Ship" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed italic">
          "Antarktika açıklarında seyreden MV Hondius gemisi, beklenmedik bir sağlık kriziyle karşı karşıya kaldı."
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          MV Hondius yolcu gemisinde ortaya çıkan hantavirüs salgını nedeniyle tahliye edilen yolculardan bazılarında hastalık belirtileri gözlemlendi.
        </p>
        <div className="mt-6 flex items-center gap-4 border-t border-gray-100 pt-4">
           <div className="w-12 h-12 bg-accent/10 flex items-center justify-center rounded-full">
             <Activity className="w-6 h-6 text-accent" />
           </div>
           <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Canlı İzleme Devreye Alındı</span>
        </div>
      </div>
    )
  },
  {
    id: 2,
    image: "https://kolanhastanesi.com.tr/wp-content/uploads/2026/05/Hantavirus-Nedir-1024x683.jpg",
    link: HANTAVIRUS_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-accent">02. Uluslararası Alarm</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop" 
            alt="Medical Facility" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed italic">
          "Fransa ve ABD, tahliye edilen yolcular için özel izleme ve karantina protokollerini hayata geçirdi."
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Fransa’ya götürülen bir yolcunun uçakta semptom göstermesi üzerine 5 kişi sıkı izolasyona alınırken, ABD’ye dönen 17 yolcu Omaha’daki federal karantina merkezinde gözetim altında.
        </p>
      </div>
    )
  },
  {
    id: 3,
    image: "https://media.medipol.com.tr/assets/s3fs-public/2026-05/hantavirus.jpg",
    link: HANTAVIRUS_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-accent font-bold">03. DSÖ Doğrulaması</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1000&auto=format&fit=crop" 
            alt="Laboratory" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed italic">
          "Genetik analizler, virüsün insandan insana bulaşabilen tehlikeli Andes türü olduğunu ortaya koydu."
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed">
          DSÖ, hastalığın hantavirüsün nadir bir türü olan ve insandan insana bulaşabilen Andes virüsü olduğunu resmen doğruladı.
        </p>
      </div>
    )
  }
];

const ISMAIL_KARTAL_STEPS: NewsStep[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000&auto=format&fit=crop",
    link: SPORT_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-blue-800">Seçim Yaklaşıyor</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop" 
            alt="Stadium" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed">
          Fenerbahçe'de 6-7 Haziran tarihleri arasında yapılacak seçim öncesi başkan adayları Aziz Yıldırım ve Hakan Safi çalışmalarını sürdürüyor.
        </p>
      </div>
    )
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2000&auto=format&fit=crop",
    link: SPORT_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-yellow-600">Teknik Karar</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1000&auto=format&fit=crop" 
            alt="Coach" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed">
          Adaylar arasındaki teknik direktör listesinde İsmail Kartal kararı kılındı. Sürpriz bir gelişme olarak Kartal ismi ağırlık kazandı.
        </p>
      </div>
    )
  }
];

const SCAM_STEPS: NewsStep[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2000&auto=format&fit=crop",
    link: SCAM_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-red-600">01. Güven Tuzağı</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?q=80&w=1000&auto=format&fit=crop" 
            alt="Security" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed">
          Dolandırıcılar, popüler ikinci el platformlarındaki "Param Güvende" gibi sistemlerin logolarını kullanarak kullanıcıda sahte bir security algısı oluşturuyor.
        </p>
      </div>
    )
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop",
    link: SCAM_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-red-600">02. Sahte Linkler</h3>
        <div className="mb-4 overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1000&auto=format&fit=crop" 
            alt="Smartphone" 
            className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <p className="text-gray-600 leading-relaxed">
          Alışveriş platformu dışında, WhatsApp veya SMS üzerinden gönderilen ve gerçeğinden ayırt edilemeyen "ödeme linkleri" ile kullanıcılar tuzağa çekiliyor.
        </p>
      </div>
    )
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2000&auto=format&fit=crop",
    link: SCAM_URL,
    content: (
      <div>
        <h3 className="text-xl font-bold mb-4 serif uppercase tracking-wider text-red-600">03. Görünmeyen Tehlike</h3>
        <p className="text-gray-600 leading-relaxed">
          Sadece para kaybı değil, paylaşılan kart bilgileri ve kimlik verileri arka planda çok daha büyük bir veritabanına ve dolandırıcılık ağına aktarılıyor.
        </p>
      </div>
    )
  }
];

export default function App() {
  const [currentStep1, setCurrentStep1] = useState(1);
  const [currentStep2, setCurrentStep2] = useState(1);
  const [currentStep3, setCurrentStep3] = useState(1);

  const onStepEnter1 = ({ data }: { data: number }) => setCurrentStep1(data);
  const onStepEnter2 = ({ data }: { data: number }) => setCurrentStep2(data);
  const onStepEnter3 = ({ data }: { data: number }) => setCurrentStep3(data);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Newspaper className="w-6 h-6 text-accent" />
          <span className="display text-2xl uppercase tracking-tighter">PUNTO</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-gray-400">
        </div>
      </nav>

      {/* Hero */}
      <header className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">Haftalık Derleme</span>
          <h1 className="display text-[15vw] md:text-[12vw] leading-[0.8] uppercase tracking-tighter mb-8 text-stone-900">
            MANŞET<br/>DENEYİMİ
          </h1>
          <div className="flex flex-col items-center gap-6">
            <p className="serif text-xl md:text-2xl text-gray-500 max-w-2xl italic">
              "Geleneksel haberciliği etkileşimli bir anlatıya dönüştürüyoruz. Aşağı kaydırın ve hikayenin içinde kaybolun."
            </p>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-12"
            >
              <ArrowDown className="w-5 h-5 text-gray-300" />
            </motion.div>
          </div>
        </motion.div>
      </header>

      {/* Section 1: Hantavirus */}
      <section className="relative">
        <div className="h-[60vh] bg-stone-900 overflow-hidden flex items-center justify-center relative">
          <div className="absolute inset-0 z-10 bg-black/40" />
          <div className="absolute top-12 left-12 z-20 flex items-center gap-3 text-white">
            <Activity className="w-5 h-5 text-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">DSÖ / SAĞLIK RAPORU</span>
          </div>
          <div className="relative z-20 text-center px-6">
             <h2 className="display text-5xl md:text-8xl text-white uppercase leading-none tracking-tighter mb-4">
                HANTAVİRÜS<br/>ALARMDA
             </h2>
          </div>
        </div>

        <div className="scrollama-container">
          <div className="scrollama-graphic">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep1}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <img 
                  src={HANTAVIRUS_STEPS.find(s => s.id === currentStep1)?.image} 
                  className="w-full h-full object-cover"
                  alt="graphic"
                />
                <div className="absolute inset-0 bg-black/30" />
              </motion.div>
            </AnimatePresence>
          </div>

          <Scrollama onStepEnter={onStepEnter1} offset={0}>
            {HANTAVIRUS_STEPS.map((step) => (
              <Step data={step.id} key={step.id}>
                <div className="scrollama-step">
                  <div className="scrollama-step-content rounded-none border-l-4 border-l-accent">
                    {step.content}
                    <a 
                      href={step.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-accent hover:underline group"
                    >
                      Habere Git <ExternalLink size={12} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </Step>
            ))}
          </Scrollama>
        </div>
      </section>

      {/* Section 3: Safe Payment Scam */}
      <section className="relative bg-white pt-20">
        <div className="h-[60vh] bg-red-950 overflow-hidden flex items-center justify-center relative">
          <div className="absolute inset-0 z-10 bg-black/40" />
          <div className="absolute top-12 left-12 z-20 flex items-center gap-3 text-white">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-red-400">GÜNDEM / KRİTİK UYARI</span>
          </div>
          <div className="relative z-20 text-center px-6">
             <h2 className="display text-5xl md:text-8xl text-white uppercase leading-none tracking-tighter mb-4">
                PARAM GÜVENDE<br/>TUZAKLARI
             </h2>
             <p className="serif text-white/60 italic text-lg max-w-xl mx-auto">
               "Güvenli ödeme sistemleri nasıl birer dolandırıcılık aracına dönüştürülüyor?"
             </p>
          </div>
        </div>

        <div className="scrollama-container">
          <div className="scrollama-graphic">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                key={currentStep3}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full"
              >
                <img 
                  src={SCAM_STEPS.find(s => s.id === currentStep3)?.image} 
                  className="w-full h-full object-cover grayscale"
                  alt="graphic"
                />
                <div className="absolute inset-0 bg-red-900/20 mix-blend-multiply" />
              </motion.div>
            </div>
          </div>

          <Scrollama onStepEnter={onStepEnter3} offset={0}>
            {SCAM_STEPS.map((step) => (
              <Step data={step.id} key={step.id}>
                <div className="scrollama-step">
                  <div className="scrollama-step-content rounded-none border-r-4 border-r-red-600 text-right ml-auto">
                    {step.content}
                    <a 
                      href={step.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-red-600 hover:underline group flex-row-reverse"
                    >
                      Habere Git <ExternalLink size={12} className="group-hover:-translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </Step>
            ))}
          </Scrollama>
        </div>
      </section>

      {/* Interstitial */}
      <div className="h-screen flex items-center justify-center bg-stone-100 px-6 text-center">
        <div className="max-w-3xl">
          <span className="text-[8rem] md:text-[15rem] leading-none display text-stone-200 absolute left-0 right-0 pointer-events-none select-none overflow-hidden whitespace-nowrap opacity-50 uppercase">
            SPOR ARENA SPOR ARENA
          </span>
          <div className="relative z-10">
            <h2 className="serif text-4xl md:text-6xl mb-6 text-stone-800 uppercase tracking-tighter">Fenerbahçe'de Seçim Rüzgarları</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold font-sans">Aşağıdaki haberi keşfedin</p>
          </div>
        </div>
      </div>

      {/* Section 2: Ismail Kartal */}
      <section className="relative bg-white pb-32">
         <div className="h-[60vh] bg-blue-950 overflow-hidden flex items-center justify-center relative">
          <div className="absolute inset-0 z-10 bg-black/20" />
          <div className="absolute top-12 right-12 z-20 flex items-center gap-3 text-white">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-xs font-bold uppercase tracking-widest">SPOR / TRANSFER</span>
          </div>
          <div className="relative z-20 text-center px-6">
             <h2 className="display text-5xl md:text-8xl text-white uppercase leading-none tracking-tighter mb-4">
                İSMAİL KARTAL<br/>SÜRPRİZİ
             </h2>
          </div>
        </div>

        <div className="scrollama-container">
          <div className="scrollama-graphic">
            <div className="absolute inset-0 flex items-center justify-center px-6 md:px-12">
              <div className="relative w-full max-w-4xl h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden shadow-2xl">
                 <img 
                  src={ISMAIL_KARTAL_STEPS.find(s => s.id === currentStep2)?.image} 
                  className="w-full h-full object-cover"
                  alt="graphic"
                />
                <div className="absolute bottom-10 left-10 text-white z-10 hidden md:block">
                   <h3 className="display text-4xl uppercase">Liderlik Arayışı</h3>
                </div>
              </div>
            </div>
          </div>

          <Scrollama onStepEnter={onStepEnter2} offset={0}>
            {ISMAIL_KARTAL_STEPS.map((step) => (
              <Step data={step.id} key={step.id}>
                <div className="scrollama-step">
                  <div className="scrollama-step-content rounded-none border-t-8 border-yellow-400">
                    {step.content}
                    <a 
                      href={step.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-900 hover:underline group"
                    >
                      Habere Git <ExternalLink size={12} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </Step>
            ))}
          </Scrollama>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-white py-20 px-6 border-t border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
             <div className="flex items-center gap-2 mb-6">
                <Newspaper className="w-8 h-8 text-accent" />
                <span className="display text-3xl uppercase tracking-tighter text-white">PUNTO</span>
              </div>
              <p className="serif text-xl text-stone-400 leading-relaxed">
                Haberin ruhunu, görselliğin gücüyle birleştiriyoruz. Butik bir deneyim için tasarlanmıştır.
              </p>
          </div>
          <div className="flex justify-end text-sm uppercase tracking-widest font-bold w-full md:w-auto">
            <div className="flex flex-col gap-4 h-full">
               <div className="mt-auto flex items-center gap-2 text-accent">
                 <span className="serif italic normal-case text-lg font-light text-stone-500">Kaynak:</span>
                 <a href="https://www.hurriyet.com.tr" className="flex items-center gap-1 hover:underline">
                   Hürriyet <ExternalLink size={12} />
                 </a>
               </div>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/5 text-[10vw] display text-white/5 leading-none select-none pointer-events-none">
          SCROLLYTELLING NEWS 2026
        </div>
      </footer>
    </div>
  );
}
