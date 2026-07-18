import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  TrendingUp,
  Sparkles,
  Heart,
  Zap,
  Target,
  Calendar,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  CreditCard,
  Lock,
  Clock,
  ArrowRight,
  Share2,
  Gift,
  Star,
  Users
} from 'lucide-react';

// Image paths from our generated assets
const ASSETS = {
  bundle: '/src/assets/images/novo_hero_bundle_v2.png',
  bonus1: '/src/assets/images/bonus_tdah_novo.png',
  bonus2: '/src/assets/images/bonus_rotina_novo.png',
  bonus3: '/src/assets/images/bonus_emocoes_novo.png',
  guaranteeSeal: '/src/assets/images/selo_garantia_transparente.png',
  slide1: '/src/assets/images/71363feebeb95101_carousel_7.png',
  slide2: '/src/assets/images/848c3e87f897fe0a_carousel_6.png',
  slide3: '/src/assets/images/ce2d4a8192e199da_carousel_5.png',
  slide4: '/src/assets/images/f6fc360a23dad483_carousel_3.png',
  slide5: '/src/assets/images/a36a52bb539a5ce1_carousel_2.png',
  slide6: '/src/assets/images/077a8e138cf08351_carousel_1.png',
  socialProof: '/src/assets/images/novo_social_proof.png',
};

// Social proof notifications list
const FLOATING_NOTIFICATIONS = [
  { type: 'count', count: 22 },
  { type: 'purchase', name: 'Mariana Silva', city: 'Rio de Janeiro', state: 'RJ', time: 'há 1 minuto' },
  { type: 'count', count: 35 },
  { type: 'purchase', name: 'Juliana Costa', city: 'São Paulo', state: 'SP', time: 'há 2 minutos' },
  { type: 'count', count: 41 },
  { type: 'purchase', name: 'Patrícia Melo', city: 'Belo Horizonte', state: 'MG', time: 'há 3 minutos' },
  { type: 'count', count: 28 },
  { type: 'purchase', name: 'Camila Rocha', city: 'Porto Alegre', state: 'RS', time: 'há 4 minutos' },
  { type: 'count', count: 37 },
  { type: 'purchase', name: 'Beatriz Lima', city: 'Curitiba', state: 'PR', time: 'há 5 minutos' },
  { type: 'count', count: 44 },
  { type: 'purchase', name: 'Renata Souza', city: 'Salvador', state: 'BA', time: 'há 6 minutos' },
  { type: 'count', count: 31 },
  { type: 'purchase', name: 'Fernanda Gomes', city: 'Florianópolis', state: 'SC', time: 'há 7 minutos' },
  { type: 'count', count: 48 },
  { type: 'purchase', name: 'Larissa Alves', city: 'Fortaleza', state: 'CE', time: 'há 8 minutos' },
  { type: 'count', count: 25 },
  { type: 'purchase', name: 'Aline Ribeiro', city: 'Goiânia', state: 'GO', time: 'há 9 minutos' },
  { type: 'count', count: 39 },
  { type: 'purchase', name: 'Gabriela Martins', city: 'Recife', state: 'PE', time: 'há 10 minutos' },
  { type: 'count', count: 42 },
  { type: 'purchase', name: 'Cláudia Pereira', city: 'Campinas', state: 'SP', time: 'há 11 minutos' },
  { type: 'count', count: 29 },
  { type: 'purchase', name: 'Letícia Vasconcelos', city: 'Vitória', state: 'ES', time: 'há 12 minutos' },
  { type: 'count', count: 36 },
  { type: 'purchase', name: 'Amanda Santos', city: 'Niterói', state: 'RJ', time: 'há 13 minutos' },
  { type: 'count', count: 45 },
  { type: 'purchase', name: 'Tatiane Barbosa', city: 'Manaus', state: 'AM', time: 'há 14 minutos' },
  { type: 'count', count: 33 },
  { type: 'purchase', name: 'Bruna Lima', city: 'Brasília', state: 'DF', time: 'há 15 minutos' },
];

export default function App() {
  const [showExitModal, setShowExitModal] = useState(false);

  // Exit intent detection
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 50) {
        const shown = sessionStorage.getItem('exit_modal_shown');
        if (!shown) {
          setShowExitModal(true);
          sessionStorage.setItem('exit_modal_shown', 'true');
        }
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // 1. Countdown Timer (saves to localStorage to persist across refreshes)
  const [timerExpired, setTimerExpired] = useState<boolean>(() => {
    const saved = localStorage.getItem('atividades_timer_expires');
    if (saved) {
      const expiresAt = parseInt(saved, 10);
      return Date.now() >= expiresAt;
    }
    return false;
  });

  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const saved = localStorage.getItem('atividades_timer_expires');
    const now = Date.now();
    if (saved) {
      const expiresAt = parseInt(saved, 10);
      if (expiresAt > now) {
        return Math.floor((expiresAt - now) / 1000);
      }
      return 0;
    }
    // Set 13 minutes and 43 seconds as shown in the original image
    const duration = 13 * 60 + 43;
    localStorage.setItem('atividades_timer_expires', (now + duration * 1000).toString());
    return duration;
  });

  useEffect(() => {
    if (timerExpired) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimerExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerExpired]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 2. Interactive Worksheet Slider
  const slides = [
    { img: ASSETS.slide1 },
    { img: ASSETS.slide2 },
    { img: ASSETS.slide3 },
    { img: ASSETS.slide4 },
    { img: ASSETS.slide5 },
    { img: ASSETS.slide6 },
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // 3. Social proof floating toast rotation
  const [notificationIndex, setNotificationIndex] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show toast initially after 4s
    const initTimeout = setTimeout(() => {
      setShowNotification(true);
    }, 4000);

    // Rotate notification every 12 seconds (show 5s, hide 7s)
    const rotationInterval = setInterval(() => {
      setShowNotification(false);
      setTimeout(() => {
        setNotificationIndex((prev) => (prev + 1) % FLOATING_NOTIFICATIONS.length);
        setShowNotification(true);
      }, 1000); // 1s delay to change content while hidden
    }, 12000);

    return () => {
      clearTimeout(initTimeout);
      clearInterval(rotationInterval);
    };
  }, []);

  // 4. FAQ Accordion States
  const [faqStates, setFaqStates] = useState<Record<number, boolean>>({
    0: false,
    1: false,
    2: false,
    3: false,
  });

  const toggleFaq = (index: number) => {
    setFaqStates((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // 5. Scroll function for CTA buttons
  const scrollToOffer = () => {
    const offerSection = document.getElementById('oferta');
    if (offerSection) {
      offerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Testimonials Social Interactivity simulation
  const [likes, setLikes] = useState<Record<number, number>>({
    0: 125,
    1: 89,
    2: 154,
    3: 210,
  });
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const handleLike = (id: number) => {
    if (liked[id]) {
      setLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setLiked(prev => ({ ...prev, [id]: true }));
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 antialiased selection:bg-violet-200">

      {/* Dynamic Urgency Header */}
      <AnimatePresence mode="wait">
        {timerExpired ? (
          <motion.div
            key="expired"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 w-full bg-emerald-600 px-4 py-2.5 text-center text-sm font-bold text-white shadow-md"
          >
            <div className="mx-auto flex max-w-4xl items-center justify-center gap-2 text-xs sm:text-sm">
              <span className="animate-bounce">🎉</span>
              <span className="animate-pulse">APROVEITE: AINDA DÁ TEMPO!</span>
              <span className="animate-bounce">🎉</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 w-full bg-violet-600 px-4 py-2.5 text-center text-sm font-bold text-white shadow-md"
          >
            <div className="mx-auto flex max-w-4xl items-center justify-center gap-2 text-xs sm:text-sm">
              <span className="animate-pulse">🔥</span>
              <span>APROVEITE: A OFERTA TERMINA EM:</span>
              <span className="rounded bg-black/30 px-2 py-0.5 font-mono font-extrabold tracking-widest text-yellow-300">
                {formatTime(timeLeft)}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-sky-50/20 to-white pt-12 pb-20 sm:pt-16 sm:pb-24">
        {/* Subtle background circles */}
        <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-sky-200/20 blur-3xl" />
        <div className="absolute top-1/2 -right-12 h-80 w-80 rounded-full bg-purple-200/20 blur-3xl" />

        <div className="mx-auto max-w-5xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl md:text-5xl md:leading-tight">
              Essas <span className="relative inline-block text-[#0ea5e9]">
                atividades
                <span className="absolute bottom-1 left-0 h-2 w-full rounded bg-[#0ea5e9]/10 -z-10" />
              </span> aumentam em <span className="text-slate-900">10 vezes</span> a concentração de uma criança
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 sm:text-lg">
              Criadas para aumentar em até 10x a concentração e o equilíbrio emocional de crianças com dificuldade de aprendizagem.
            </p>
          </motion.div>

          {/* Main Mockup Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative mx-auto mt-10 max-w-lg px-4 sm:mt-12"
          >
            <div className="absolute inset-0 -m-4 rounded-3xl bg-gradient-to-tr from-sky-400/10 to-violet-500/10 blur-2xl" />

            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{
                delay: 0.9,
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative drop-shadow-2xl"
            >
              <img
                src={ASSETS.bundle}
                alt="Combo Atividades Cerebrais Mockup"
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-3xl"
              />
            </motion.div>

          </motion.div>

          {/* Main CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-12 flex flex-col items-center justify-center"
          >
            <button
              onClick={scrollToOffer}
              className="group relative flex w-full max-w-md items-center justify-center gap-3 overflow-hidden rounded-full bg-violet-600 px-8 py-5 text-center font-display text-base font-bold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-600/40 active:translate-y-0"
              id="main_cta_btn"
            >
              {/* Pulsing button glow */}
              <span className="absolute inset-0 h-full w-full bg-gradient-to-r from-violet-400 to-indigo-500 opacity-0 transition-opacity duration-300 group-hover:opacity-20" />
              <span>SIM! QUERO TRANSFORMAR A VIDA DO MEU FILHO</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p className="mt-3.5 text-xs font-medium text-slate-500 flex items-center gap-1">
              <Check className="h-4.5 w-4.5 text-emerald-500" />
              <span>Acesso imediato após a confirmação</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why choose this Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3.5xl">
              Por que escolher as Atividades Cerebrais?
            </h2>
            <div className="mx-auto mt-3.5 h-1 w-16 rounded bg-sky-500" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-center transition-all duration-300 hover:border-violet-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                <Brain className="h-6 w-6 stroke-[2.25]" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                Concentração Extrema
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                São mais de 100 atividades lúdicas criadas por especialistas para estimular a neuroplasticidade, focando em atenção, memória e controle inibitório.
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-center transition-all duration-300 hover:border-violet-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                <TrendingUp className="h-6 w-6 stroke-[2.25]" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                Desempenho Escolar
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Melhora visível na organização, foco a longo prazo e facilidade na conclusão de tarefas e deveres de casa escolares.
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-center transition-all duration-300 hover:border-violet-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 col-span-1 sm:col-span-2 lg:col-span-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-amber-600">
                <Sparkles className="h-6 w-6 stroke-[2.25]" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                Equilíbrio Emocional
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Ajuda essencial no controle da impulsividade e no gerenciamento das frustrações e crises emocionais diárias de forma lúdica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Section: Worksheet Carousel & Fundamental Reasons */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">

            {/* Left Column: Carousel */}
            <div className="flex flex-col justify-center">
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                O que você vai receber
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                O Combo de Atividades Cerebral é um recurso completo, contendo mais de 100 atividades lúdicas e desafiadoras, desenhadas especificamente para crianças dos 3 aos 14 anos. Este material foi criado para transformar o desenvolvimento cognitivo numa aventura divertida.
              </p>

              {/* Worksheet Carousel */}
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-slate-100">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide}
                      src={slides[currentSlide].img}
                      alt={`Atividade Cerebral ${currentSlide + 1}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/65 p-2 text-white transition-all hover:bg-black/80"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/65 p-2 text-white transition-all hover:bg-black/80"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Indicator bullets */}
                <div className="pt-3 pb-1 flex justify-center gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-5 bg-violet-600' : 'w-2 bg-slate-300'
                        }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Fundamental Reasons */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Por que estas atividades são fundamentais?
                </h2>
                <span className="text-2xl">🧠</span>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Entenda a ciência por trás da transformação do seu filho.
              </p>

              <div className="mt-8 space-y-6">
                {/* Reason 1 */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <Zap className="h-5 w-5 stroke-[2.25]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">Neuroplasticidade</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      O cérebro da criança é como uma esponja. Estimulamos as áreas certas para criar novos caminhos neurais de foco e cognição.
                    </p>
                  </div>
                </div>

                {/* Reason 2 */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                    <Sparkles className="h-5 w-5 stroke-[2.25]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">Regulação de Dopamina</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Atividades lúdicas de gamificação liberam micro-doses de dopamina, o combustível saudável e natural que mantém a criança concentrada e calma.
                    </p>
                  </div>
                </div>

                {/* Reason 3 */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Calendar className="h-5 w-5 stroke-[2.25]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">Estrutura e Rotina</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Transformamos o cansaço e o caos mental em clareza estruturada, reduzindo drasticamente as crises de ansiedade infantil e agressividade.
                    </p>
                  </div>
                </div>

                {/* Reason 4 */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                    <Target className="h-5 w-5 stroke-[2.25]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">Foco Progressivo</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Treinamos de forma amigável o cérebro do seu filho para permanecer em tarefas por períodos de tempo cada vez maiores e de forma natural.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <span className="rounded-full bg-violet-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-violet-700">
              Presentes Especiais
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3.5xl">
              Presentes Exclusivos para Você 🎁
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500">
              Ao garantir o pacote hoje, você leva 3 bônus incríveis sem custo adicional!
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Bonus 1 */}
            <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl">
              <span className="absolute top-6 left-6 z-10 rounded-full bg-violet-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                BÔNUS 01
              </span>
              <div className="overflow-hidden rounded-xl bg-slate-50">
                <img
                  src={ASSETS.bonus1}
                  alt="Bônus TDAH tablet mockup"
                  referrerPolicy="no-referrer"
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-slate-900">
                Atividades Pedagógicas para TDAH
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 flex-grow">
                Material focado em reforço escolar lúdico e intuitivo para acelerar a alfabetização e fixação de conteúdo escolar do seu pequeno.
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                <span className="text-xs text-slate-400 line-through">De R$ 47,00</span>
                <span className="ml-2 text-sm font-extrabold text-violet-600">| Grátis Hoje</span>
              </div>
            </div>

            {/* Bonus 2 */}
            <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl">
              <span className="absolute top-6 left-6 z-10 rounded-full bg-violet-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                BÔNUS 02
              </span>
              <div className="overflow-hidden rounded-xl bg-slate-50">
                <img
                  src={ASSETS.bonus2}
                  alt="Bônus quadro de rotina phone mockup"
                  referrerPolicy="no-referrer"
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-slate-900">
                Quadro de Rotina
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 flex-grow">
                Organize o dia-a-dia do seu filho de forma 100% visual para acalmar os ânimos, criar hábitos saudáveis e reduzir conflitos diários.
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                <span className="text-xs text-slate-400 line-through">De R$ 27,00</span>
                <span className="ml-2 text-sm font-extrabold text-violet-600">| Grátis Hoje</span>
              </div>
            </div>

            {/* Bonus 3 */}
            <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl col-span-1 sm:col-span-2 lg:col-span-1">
              <span className="absolute top-6 left-6 z-10 rounded-full bg-violet-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                BÔNUS 03
              </span>
              <div className="overflow-hidden rounded-xl bg-slate-50">
                <img
                  src={ASSETS.bonus3}
                  alt="Bônus jogo das emoções mockup"
                  referrerPolicy="no-referrer"
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-slate-900">
                Jogo Exploradores de Emoções
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 flex-grow">
                Ajude seu filho a aprender a identificar, nomear e expressar de maneira saudável sentimentos difíceis como raiva, frustração e medo.
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                <span className="text-xs text-slate-400 line-through">De R$ 37,00</span>
                <span className="ml-2 text-sm font-extrabold text-violet-600">| Grátis Hoje</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (O que os Pais Estão Dizendo) */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3.5xl">
              O que os Pais Estão Dizendo
            </h2>
            <div className="mx-auto mt-3.5 h-1 w-16 rounded bg-[#0ea5e9]" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {/* Testimonial 1 */}
            <div className="flex flex-col rounded-2xl border border-slate-200/60 bg-white p-5 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0ea5e9] font-bold text-white">
                    M
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-black text-slate-900 flex items-center gap-1">
                      <span>Maria S.</span>
                      <span className="text-sky-500 text-[10px]">✔</span>
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">Mãe do Pedro</p>
                  </div>
                </div>
                {/* Horizontal dots placeholder representing post dropdown */}
                <div className="text-slate-300 text-sm font-bold">•••</div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-600 flex-grow">
                "Meu filho tinha muita dificuldade em terminar a lição de casa. Com apenas 15 minutos dessas atividades por dia, ele agora consegue se concentrar muito melhor! Recomendo demais."
              </p>
              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <div className="flex items-center justify-between text-slate-400">
                  <button
                    onClick={() => handleLike(0)}
                    className="flex items-center gap-1 transition-colors hover:text-rose-500"
                  >
                    <Heart className={`h-4 w-4 ${liked[0] ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <Share2 className="h-4 w-4 transition-colors hover:text-slate-600 cursor-pointer" />
                </div>
                <p className="mt-2 text-[9px] font-semibold text-slate-500">
                  Curtido por <span className="text-slate-800">{likes[0]} pessoas</span>
                </p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="flex flex-col rounded-2xl border border-slate-200/60 bg-white p-5 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 font-bold text-white">
                    R
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-black text-slate-900 flex items-center gap-1">
                      <span>Ricardo S.</span>
                      <span className="text-sky-500 text-[10px]">✔</span>
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">Pai da Alice</p>
                  </div>
                </div>
                <div className="text-slate-300 text-sm font-bold">•••</div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-600 flex-grow">
                "Impressionante como as atividades são simples e poderosas. Recomendado por profissionais e agora por mim também. Vale cada centavo! O foco dela mudou da água pro vinho."
              </p>
              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <div className="flex items-center justify-between text-slate-400">
                  <button
                    onClick={() => handleLike(1)}
                    className="flex items-center gap-1 transition-colors hover:text-rose-500"
                  >
                    <Heart className={`h-4 w-4 ${liked[1] ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <Share2 className="h-4 w-4 transition-colors hover:text-slate-600 cursor-pointer" />
                </div>
                <p className="mt-2 text-[9px] font-semibold text-slate-500">
                  Curtido por <span className="text-slate-800">{likes[1]} pessoas</span>
                </p>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="flex flex-col rounded-2xl border border-slate-200/60 bg-white p-5 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500 font-bold text-white">
                    A
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-black text-slate-900 flex items-center gap-1">
                      <span>Ana O.</span>
                      <span className="text-sky-500 text-[10px]">✔</span>
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">Mãe do Lucas</p>
                  </div>
                </div>
                <div className="text-slate-300 text-sm font-bold">•••</div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-600 flex-grow">
                "As atividades são super fáceis de aplicar e meu filho adora. Notei que ele está muito mais calmo e participativo nas tarefas escolares! Melhor investimento que fiz este ano."
              </p>
              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <div className="flex items-center justify-between text-slate-400">
                  <button
                    onClick={() => handleLike(2)}
                    className="flex items-center gap-1 transition-colors hover:text-rose-500"
                  >
                    <Heart className={`h-4 w-4 ${liked[2] ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <Share2 className="h-4 w-4 transition-colors hover:text-slate-600 cursor-pointer" />
                </div>
                <p className="mt-2 text-[9px] font-semibold text-slate-500">
                  Curtido por <span className="text-slate-800">{likes[2]} pessoas</span>
                </p>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="flex flex-col rounded-2xl border border-slate-200/60 bg-white p-5 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-bold text-white">
                    E
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-black text-slate-900 flex items-center gap-1">
                      <span>Elaine S.</span>
                      <span className="text-sky-500 text-[10px]">✔</span>
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">Psicopedagoga</p>
                  </div>
                </div>
                <div className="text-slate-300 text-sm font-bold">•••</div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-600 flex-grow">
                "Como profissional da área, vejo diariamente a dificuldade dos pais. Este combo é um divisor de águas, pois utiliza métodos lúdicos que engajam a criança de forma terapêutica. Aplico com meus alunos e os resultados são incríveis!"
              </p>
              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <div className="flex items-center justify-between text-slate-400">
                  <button
                    onClick={() => handleLike(3)}
                    className="flex items-center gap-1 transition-colors hover:text-rose-500"
                  >
                    <Heart className={`h-4 w-4 ${liked[3] ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <Share2 className="h-4 w-4 transition-colors hover:text-slate-600 cursor-pointer" />
                </div>
                <p className="mt-2 text-[9px] font-semibold text-slate-500">
                  Curtido por <span className="text-slate-800">{likes[3]} pessoas</span>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing / Offers Section */}
      <section id="oferta" className="scroll-mt-16 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Escolha o Melhor para o seu Filho
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Acesso imediato após a confirmação. Escolha o plano ideal abaixo:
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-stretch">

            {/* Basic Plan */}
            <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-md transition-transform duration-300 hover:scale-[1.01]">
              <div className="text-center">
                <h3 className="font-display text-xl font-bold text-slate-900">Plano Básico</h3>
                <p className="mt-2 text-xs text-slate-400">Ideal para testar</p>
                <div className="my-4">
                  <span className="block line-through text-red-500 text-sm font-semibold">De R$ 67,00</span>
                  <div className="mt-1 flex items-baseline justify-center text-[#009590] gap-1">
                    <span className="text-xl font-extrabold">R$</span>
                    <span className="font-display text-5xl font-black tracking-tight">16,88</span>
                  </div>
                </div>
              </div>

              {/* Basic Features Checklist */}
              <ul className="mt-8 space-y-4 flex-grow border-t border-slate-100 pt-6">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Mais de 100 Atividades Cerebrais</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Acesso completo ao Material Principal</span>
                </li>
                <li className="flex items-start gap-3 opacity-40">
                  <X className="h-5 w-5 shrink-0 text-rose-400 stroke-[2.5]" />
                  <span className="text-xs text-slate-400 line-through">Bônus Exclusivos inclusos</span>
                </li>
                <li className="flex items-start gap-3 opacity-40">
                  <X className="h-5 w-5 shrink-0 text-rose-400 stroke-[2.5]" />
                  <span className="text-xs text-slate-400 line-through">Suporte Tira-Dúvidas Prioritário</span>
                </li>
              </ul>

              <a
                href="https://ggcheckout.app/checkout/v2/qBCP8NKKeH7N7FzmnTOD"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full rounded-full bg-violet-600 py-3.5 text-center font-display text-xs font-bold text-white shadow-lg transition-all duration-300 hover:bg-violet-700 hover:shadow-violet-600/20 active:translate-y-0.5"
              >
                EU QUERO O BÁSICO
              </a>
            </div>

            {/* Premium Plan (Highly Styled) */}
            <div className="relative flex flex-col rounded-3xl border-2 border-[#009590] bg-white p-8 md:p-10 shadow-2xl transition-transform duration-300 md:scale-[1.03] hover:scale-[1.04]">

              {/* Highlight Badge */}
              <span className="absolute top-0 left-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#009590] px-5 py-1.5 text-[11px] font-black uppercase tracking-wider text-white shadow-md">
                O MAIS ESCOLHIDO
              </span>

              <div className="text-center">
                <h3 className="font-display text-xl font-bold text-slate-900">Plano Premium</h3>
                <p className="mt-2 text-xs text-[#009590] font-bold">O Combo Completo e Recomendado</p>
                <div className="my-4">
                  <span className="block line-through text-red-500 text-sm font-semibold">De R$ 197,00</span>
                  <div className="mt-1 flex items-baseline justify-center text-[#009590] gap-1">
                    <span className="text-xl font-extrabold">R$</span>
                    <span className="font-display text-6xl font-black tracking-tight">26,88</span>
                  </div>
                </div>
              </div>

              {/* Premium Features Checklist */}
              <ul className="mt-8 space-y-3.5 flex-grow border-t border-slate-100 pt-6">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs font-semibold text-slate-700">Combo com +100 Atividades (Foco Máximo)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs font-semibold text-slate-700">Videoaulas Exclusivas de Aplicação</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Suporte Tira-Dúvidas Prioritário via WhatsApp</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Acesso Vitalício sem mensalidades adicionais</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Bônus: Quebra-Cabeça Matemático Inteligente</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Bônus: Caderno de Formas Geométricas</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-emerald-500 stroke-[2.5]" />
                  <span className="text-xs text-slate-600">Bônus: Caderno Aprendendo as Cores</span>
                </li>
                <li className="flex items-start gap-3 border-t border-slate-100/70 pt-2 text-violet-700">
                  <Gift className="h-5 w-5 shrink-0 text-violet-600 stroke-[2.2]" />
                  <span className="text-xs font-bold">Bônus 1: Atividades Pedagógicas TDAH</span>
                </li>
                <li className="flex items-start gap-3 text-violet-700">
                  <Gift className="h-5 w-5 shrink-0 text-violet-600 stroke-[2.2]" />
                  <span className="text-xs font-bold">Bônus 2: Quadro de Rotina Visual</span>
                </li>
                <li className="flex items-start gap-3 text-violet-700">
                  <Gift className="h-5 w-5 shrink-0 text-violet-600 stroke-[2.2]" />
                  <span className="text-xs font-bold">Bônus 3: Jogo Educativo das Emoções</span>
                </li>
              </ul>

              <a
                href="https://ggcheckout.app/checkout/v2/JZKeVL1pxk3f4qKXSjNb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 py-4 text-center font-display text-xs font-extrabold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:from-violet-700 hover:to-indigo-700 hover:shadow-xl active:translate-y-0.5"
              >
                QUERO O COMBO COMPLETO
              </a>
            </div>

          </div>

          {/* Secure badging */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-100 pt-8 text-center text-[10px] font-bold text-slate-500 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-1.5 py-1">
              <Zap className="h-4 w-4 text-amber-500 stroke-[2.5]" />
              <span>Liberado na Hora via Pix e Cartão</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-1 border-y border-slate-100 sm:border-y-0 sm:border-x">
              <Lock className="h-4 w-4 text-emerald-500" />
              <span>Compra 100% Protegida e Segura</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-1">
              <ShieldCheck className="h-4.5 w-4.5 text-blue-500" />
              <span>Garantia Incondicional de 30 Dias</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collage child proof section */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold leading-tight text-slate-900 sm:text-3.5xl">
              Mais de 15 mil crianças se desenvolvendo com o combo de atividades cerebrais
            </h2>
            <div className="mx-auto mt-3.5 h-1 w-16 rounded bg-[#0ea5e9]" />
          </div>

          {/* Single Social Proof Collage */}
          <div className="mt-12 mx-auto max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl">
            <img
              src={ASSETS.socialProof}
              alt="Crianças aprendendo e se desenvolvendo"
              referrerPolicy="no-referrer"
              className="w-full object-cover transition-transform duration-500 hover:scale-102"
            />
          </div>
        </div>
      </section>

      {/* Guarantee Badge Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-slate-100 bg-[#F8FAFC] p-8 shadow-xl md:p-12">
            <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">

              <div className="flex-grow text-center md:text-left">
                <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Risco Zero: Garantia de 30 Dias
                </h2>
                <div className="mt-2 h-1 w-12 bg-amber-500 mx-auto md:mx-0" />
                <p className="mt-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Temos tanta confiança na eficácia das nossas Atividades Cerebrais que oferecemos uma garantia incondicional e sem riscos. Se em até 30 dias você não notar melhora no foco, no humor e no comportamento do seu filho, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia, de forma imediata. Seu investimento está totalmente seguro.
                </p>
              </div>

              {/* 3D Gold Seal generated badge */}
              <div className="w-36 shrink-0 md:w-44">
                <img
                  src={ASSETS.guaranteeSeal}
                  alt="Garantia de 30 Dias Medalha de Ouro"
                  referrerPolicy="no-referrer"
                  className="mx-auto"
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3.5xl">
              Perguntas Frequentes
            </h2>
            <div className="mx-auto mt-3.5 h-1 w-16 bg-[#0ea5e9]" />
          </div>

          <div className="mt-12 space-y-4">
            {/* FAQ 1 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                onClick={() => toggleFaq(0)}
                className="flex w-full items-center justify-between p-5 text-left font-display text-xs font-bold text-slate-900 transition-colors hover:bg-slate-50 sm:text-sm"
              >
                <span>Como vou receber o acesso às atividades?</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${faqStates[0] ? 'rotate-180' : ''
                    }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${faqStates[0] ? 'max-h-40 border-t border-slate-100 p-5' : 'max-h-0'
                  } overflow-hidden bg-slate-50/50`}
              >
                <p className="text-xs leading-relaxed text-slate-600">
                  O envio é 100% digital e imediato. Logo após a aprovação do pagamento, você receberá o link exclusivo de acesso aos arquivos PDF no seu e-mail cadastrado, prontos para baixar e imprimir quando quiser.
                </p>
              </div>
            </div>

            {/* FAQ 2 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                onClick={() => toggleFaq(1)}
                className="flex w-full items-center justify-between p-5 text-left font-display text-xs font-bold text-slate-900 transition-colors hover:bg-slate-50 sm:text-sm"
              >
                <span>As atividades servem para qual idade?</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${faqStates[1] ? 'rotate-180' : ''
                    }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${faqStates[1] ? 'max-h-40 border-t border-slate-100 p-5' : 'max-h-0'
                  } overflow-hidden bg-slate-50/50`}
              >
                <p className="text-xs leading-relaxed text-slate-600">
                  O Combo foi projetado para abranger crianças de 3 a 14 anos de idade. As atividades possuem níveis graduais de complexidade, divididos por faixas etárias, para que você aplique a ideal de acordo com a maturação e facilidade do seu filho.
                </p>
              </div>
            </div>

            {/* FAQ 3 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                onClick={() => toggleFaq(2)}
                className="flex w-full items-center justify-between p-5 text-left font-display text-xs font-bold text-slate-900 transition-colors hover:bg-slate-50 sm:text-sm"
              >
                <span>O material é físico ou digital?</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${faqStates[2] ? 'rotate-180' : ''
                    }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${faqStates[2] ? 'max-h-40 border-t border-slate-100 p-5' : 'max-h-0'
                  } overflow-hidden bg-slate-50/50`}
              >
                <p className="text-xs leading-relaxed text-slate-600">
                  O material é 100% digital e enviado em formato PDF de alta resolução. Você pode imprimir as folhas em casa, na escola ou em uma gráfica, quantas vezes achar necessário, permitindo que a criança repita os exercícios prediletos.
                </p>
              </div>
            </div>

            {/* FAQ 4 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                onClick={() => toggleFaq(3)}
                className="flex w-full items-center justify-between p-5 text-left font-display text-xs font-bold text-slate-900 transition-colors hover:bg-slate-50 sm:text-sm"
              >
                <span>E se eu não gostar do conteúdo?</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${faqStates[3] ? 'rotate-180' : ''
                    }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${faqStates[3] ? 'max-h-40 border-t border-slate-100 p-5' : 'max-h-0'
                  } overflow-hidden bg-slate-50/50`}
              >
                <p className="text-xs leading-relaxed text-slate-600">
                  Sem problemas! Nós temos tanto orgulho do material que damos uma garantia irrestrita de 30 dias. Se não gostar, basta enviar um e-mail de suporte e devolveremos 100% do valor integral investido, sem discussões.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Disclaimer & Links */}
      <footer className="bg-slate-900 py-12 px-4 text-center text-slate-500">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex justify-center items-center gap-1.5 font-display text-white font-bold text-sm">
            <Brain className="h-5 w-5 text-sky-500" />
            <span>Atividades Cerebrais</span>
          </div>

          <p className="text-[10px] leading-relaxed max-w-2xl mx-auto">
            Aviso de responsabilidade: Este combo de atividades lúdicas é um recurso pedagógico para reforço e estímulo cognitivo em casa. Seu uso não substitui diagnósticos, intervenções médicas estruturadas, psiquiátricas ou acompanhamento profissional clínico especializado.
          </p>

          <p className="text-[10px]">
            &copy; {new Date().getFullYear()} Atividades Cerebrais. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Dynamic Purchase Floating Ticker Toast */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            key={notificationIndex}
            initial={{ opacity: 0, x: -30, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 25 }}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-3.5 rounded-full border-l-[6px] border-[#009590] bg-white py-3 pl-4 pr-6 shadow-xl"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#14b8a6] text-white shadow-sm">
              <span className="text-xl">🔥</span>
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#14b8a6]"></span>
              </span>
            </div>
            <div className="text-left leading-tight font-sans text-xs sm:text-[13px] text-slate-700">
              {FLOATING_NOTIFICATIONS[notificationIndex].type === 'count' ? (
                <>
                  <span className="font-extrabold text-[#1e293b]">{FLOATING_NOTIFICATIONS[notificationIndex].count} pessoas</span> compraram na última
                  <br />
                  <span>hora</span>
                </>
              ) : (
                <>
                  <span className="font-extrabold text-[#1e293b]">{FLOATING_NOTIFICATIONS[notificationIndex].name}</span> de {FLOATING_NOTIFICATIONS[notificationIndex].city} ({FLOATING_NOTIFICATIONS[notificationIndex].state})
                  <br />
                  <span className="text-slate-500 font-medium">comprou o Plano Premium {FLOATING_NOTIFICATIONS[notificationIndex].time}</span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Intent Modal */}
      <AnimatePresence>
        {showExitModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-2xl"
            >
              <button
                onClick={() => setShowExitModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Fechar"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-4xl mb-4">
                🎁
              </div>

              <h3 className="font-display text-xl font-black text-slate-900 sm:text-2xl leading-snug">
                ESPERE! Temos um presente para você.
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Não saia agora sem garantir o <strong>desconto especial de 70%</strong> que liberamos para você.
              </p>

              <div className="mt-6">
                <a
                  href="https://ggcheckout.app/checkout/v2/JZKeVL1pxk3f4qKXSjNb"
                  onClick={() => setShowExitModal(false)}
                  className="block w-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 py-4 text-center font-display text-xs font-extrabold text-white shadow-lg shadow-violet-500/20 transition-all hover:from-violet-700 hover:to-indigo-700 active:translate-y-0.5"
                >
                  QUERO MEU DESCONTO AGORA
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
