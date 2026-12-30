import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Calculator,
  Check,
  Clock,
  Compass,
  Focus,
  GraduationCap,
  Lock,
  Mail,
  MessageCircle,
  Smartphone,
  Target,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { InteractiveAbacus } from './components/InteractiveAbacus';
import { LocationSection } from './components/LocationSection';
import { ContactForm } from './components/ContactForm';
import { Reveal } from './components/Reveal';
import { MathBackground } from './components/MathBackground';
import {
  FacebookIcon,
  InstagramIcon,
  MessengerIcon,
  ThreadsIcon,
  WhatsAppIcon,
  XSocialIcon,
} from './components/Icons';

const LOGO_SRC = '/assets/aistudio/p0nyNlh-_400x400_fb402b96.jpg';

const WHATSAPP_URL = 'https://wa.me/525550687724';
const MESSENGER_URL = 'https://m.me/abak01';
const WHATSAPP_PLAN_COMPLETO = `${WHATSAPP_URL}?text=${encodeURIComponent(
  'Hola, me interesa el Sistema Completo de A-BAK Matemáticas ($1,500 MXN al mes) y me gustaría agendar la clase muestra gratis.'
)}`;
const WHATSAPP_PLAN_HORA = `${WHATSAPP_URL}?text=${encodeURIComponent(
  'Hola, me interesa información sobre las Clases por Hora de A-BAK Matemáticas ($450 MXN / $700 MXN por 2 horas).'
)}`;
const WHATSAPP_BENEFICIO = `${WHATSAPP_URL}?text=${encodeURIComponent(
  'Hola, quiero apartar mi lugar para congelar la mensualidad en $1,500 MXN durante todo el ciclo escolar.'
)}`;

const HERO_IMAGE = '/src/assets/images/hero_math_tutoring_1798658150127.jpg';
const LEVELS_IMAGE = '/src/assets/images/levels_confident_student_1798658151943.jpg';

const CHALLENGES = [
  {
    icon: Calculator,
    title: 'Tablas y operaciones básicas',
    description: 'Eliminamos el bloqueo y la memorización forzada con práctica visual y ágil.',
    iconBox: 'bg-gradient-to-br from-[#00D2FF] to-[#0077FF] text-white shadow-md shadow-[#0077FF]/35',
    cardStyle:
      'border-[#00D2FF]/35 shadow-[0_12px_34px_-14px_rgba(0,166,255,0.28)] hover:border-[#00D2FF]/65 hover:shadow-[0_16px_42px_-12px_rgba(0,210,255,0.38)]',
  },
  {
    icon: Smartphone,
    title: 'Distracción con dispositivos',
    description: 'Sesiones dinámicas y guiadas que mantienen su mente activa lejos de la pantalla.',
    iconBox: 'bg-gradient-to-br from-[#FF8C1A] to-[#FF6E00] text-[#03040A] shadow-md shadow-[#FF6E00]/35',
    cardStyle:
      'border-[#FF6E00]/40 shadow-[0_12px_34px_-14px_rgba(255,110,0,0.26)] hover:border-[#FF8C1A]/75 hover:shadow-[0_16px_42px_-12px_rgba(255,110,0,0.38)]',
  },
  {
    icon: Focus,
    title: 'Falta de concentración',
    description: 'Ejercicios graduados en tiempos cortos para construir hábitos reales de enfoque.',
    iconBox: 'bg-gradient-to-br from-[#00D2FF] to-[#0077FF] text-white shadow-md shadow-[#0077FF]/35',
    cardStyle:
      'border-[#00D2FF]/35 shadow-[0_12px_34px_-14px_rgba(0,166,255,0.28)] hover:border-[#00D2FF]/65 hover:shadow-[0_16px_42px_-12px_rgba(0,210,255,0.38)]',
  },
  {
    icon: Brain,
    title: 'Agilidad mental',
    description: 'Desarrollamos cálculo mental y seguridad para responder con calma en clase y exámenes.',
    iconBox: 'bg-gradient-to-br from-[#FF8C1A] to-[#FF6E00] text-[#03040A] shadow-md shadow-[#FF6E00]/35',
    cardStyle:
      'border-[#FF6E00]/40 shadow-[0_12px_34px_-14px_rgba(255,110,0,0.26)] hover:border-[#FF8C1A]/75 hover:shadow-[0_16px_42px_-12px_rgba(255,110,0,0.38)]',
  },
];

const LEVELS = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Primaria',
    description:
      'Bases sólidas en operaciones, tablas de multiplicar, fracciones y comprensión de problemas sin estrés.',
    iconBox: 'bg-[#00D2FF]/15 text-[#00D2FF] ring-1 ring-[#00D2FF]/45',
    numColor: 'text-[#00D2FF]',
    cardStyle:
      'border-[#00D2FF]/35 shadow-[0_12px_34px_-14px_rgba(0,166,255,0.26)] hover:border-[#00D2FF]/70',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Secundaria',
    description:
      'Álgebra, geometría, ecuaciones y razonamiento lógico para avanzar con seguridad en cada ciclo.',
    iconBox: 'bg-[#FF6E00]/15 text-[#FF8C1A] ring-1 ring-[#FF6E00]/45',
    numColor: 'text-[#FF8C1A]',
    cardStyle:
      'border-[#FF6E00]/40 shadow-[0_12px_34px_-14px_rgba(255,110,0,0.24)] hover:border-[#FF8C1A]/75',
  },
  {
    number: '03',
    icon: GraduationCap,
    title: 'Preparatoria',
    description:
      'Funciones, trigonometría, geometría analítica y cálculo con explicaciones claras paso a paso.',
    iconBox: 'bg-[#FF6E00]/15 text-[#FF8C1A] ring-1 ring-[#FF6E00]/45',
    numColor: 'text-[#FF8C1A]',
    cardStyle:
      'border-[#FF6E00]/40 shadow-[0_12px_34px_-14px_rgba(255,110,0,0.24)] hover:border-[#FF8C1A]/75',
  },
  {
    number: '04',
    icon: Target,
    title: 'Preparación para exámenes',
    description:
      'Acompañamiento dirigido para exámenes de ingreso, parciales, finales y regularización.',
    iconBox: 'bg-[#00D2FF]/15 text-[#00D2FF] ring-1 ring-[#00D2FF]/45',
    numColor: 'text-[#00D2FF]',
    cardStyle:
      'border-[#00D2FF]/35 shadow-[0_12px_34px_-14px_rgba(0,166,255,0.26)] hover:border-[#00D2FF]/70',
  },
];

const SOCIAL_LINKS = [
  {
    label: 'X',
    handle: '@AbakMatematicas',
    href: 'https://x.com/AbakMatematicas',
    icon: XSocialIcon,
    iconBg: 'bg-[#00D2FF]/15 text-[#00D2FF] ring-1 ring-[#00D2FF]/40',
    hoverBorder: 'hover:border-[#00D2FF]/70',
  },
  {
    label: 'Facebook',
    handle: 'abak01',
    href: 'https://www.facebook.com/abak01',
    icon: FacebookIcon,
    iconBg: 'bg-[#0077FF]/20 text-[#4DA6FF] ring-1 ring-[#0077FF]/45',
    hoverBorder: 'hover:border-[#0077FF]/75',
  },
  {
    label: 'Instagram',
    handle: '@abak_matematicas',
    href: 'https://www.instagram.com/abak_matematicas/',
    icon: InstagramIcon,
    iconBg: 'bg-gradient-to-br from-[#FF6E00] via-[#E1306C] to-[#7C3AED] text-white',
    hoverBorder: 'hover:border-[#FF6E00]/70',
  },
  {
    label: 'Threads',
    handle: '@abak_matematicas',
    href: 'https://www.threads.com/@abak_matematicas',
    icon: ThreadsIcon,
    iconBg: 'bg-[#FF6E00]/15 text-[#FF8C1A] ring-1 ring-[#FF6E00]/40',
    hoverBorder: 'hover:border-[#FF6E00]/70',
  },
];

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [levelsImgError, setLevelsImgError] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  return (
    <div id="inicio" className="min-h-screen bg-[#03040A] text-white">
      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar />

      <main>
        {/* HERO SECTION (Modern Night Chalkboard Black) */}
        <section className="relative overflow-hidden bg-[#03040A] text-white">
          <MathBackground variant="hero" />

          <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-[#00D2FF]">
                  A-BAK Matemáticas <span aria-hidden="true">·</span> 20 años de experiencia
                </p>

                <h1 className="font-display mt-4 text-[clamp(2.5rem,5vw,4.15rem)] font-bold leading-[1.06] tracking-tight text-white">
                  ¿Tu hijo sufre con{' '}
                  <span className="bg-gradient-to-r from-[#00E1FF] via-[#4DA6FF] to-[#FF8C1A] bg-clip-text text-transparent">
                    las matemáticas?
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  En A-Bak las convertimos en su materia favorita, con un método 100% práctico y
                  adaptado a su grado escolar.
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-stretch">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF6E00] to-[#FF8C1A] px-7 py-3.5 text-center text-sm font-bold text-[#03040A] shadow-[0_12px_32px_-8px_rgba(255,110,0,0.55)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-8px_rgba(255,110,0,0.7)] sm:text-base"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>Agenda tu clase muestra GRATIS por WhatsApp</span>
                  </a>
                  <a
                    href={MESSENGER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#006FE6] px-7 py-3.5 text-center text-sm font-bold text-white shadow-[0_12px_32px_-8px_rgba(0,132,255,0.5)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#0084FF] hover:shadow-[0_18px_40px_-8px_rgba(0,132,255,0.68)] sm:text-base"
                  >
                    <MessengerIcon className="h-5 w-5 shrink-0" />
                    <span>Messenger</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
                  <span>Primaria, Secundaria y Preparatoria</span>
                  <span aria-hidden="true">·</span>
                  <span>Evaluación diagnóstica sin costo</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-[#00D2FF]/40 bg-[#070C1A] shadow-[0_16px_48px_-14px_rgba(0,166,255,0.35)]">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Tutora de A-BAK guiando con una sonrisa a una alumna usando un ábaco azul y naranja"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03] lg:absolute lg:inset-0"
                    />
                  ) : (
                    <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-[#03040A] p-8 text-center">
                      <img
                        src={LOGO_SRC}
                        alt="Logo A-BAK Matemáticas"
                        className="h-44 w-44 object-contain mix-blend-screen"
                      />
                      <p className="mt-4 text-sm text-slate-300">Método 100% práctico</p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#03040A]/92 via-[#03040A]/50 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-6 py-4 text-sm text-slate-100">
                    <span className="font-medium">Atención cercana y personalizada</span>
                    <span className="tabular-nums font-bold text-[#00D2FF]">55 5068 7724</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Proof strip below hero split */}
            <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4 sm:gap-6">
              <div className="rounded-2xl border border-[#00D2FF]/30 bg-[#070C1A]/85 p-4 shadow-[0_10px_28px_-14px_rgba(0,166,255,0.28)] backdrop-blur-sm">
                <p className="font-display tabular-nums text-2xl font-bold text-[#00D2FF] sm:text-3xl">
                  20 años
                </p>
                <p className="mt-1 text-sm text-slate-200">Enseñando matemáticas</p>
              </div>
              <div className="rounded-2xl border border-[#FF6E00]/35 bg-[#070C1A]/85 p-4 shadow-[0_10px_28px_-14px_rgba(255,110,0,0.28)] backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-[#FF8C1A] sm:text-3xl">100%</p>
                <p className="mt-1 text-sm text-slate-200">Método práctico</p>
              </div>
              <div className="rounded-2xl border border-[#00D2FF]/30 bg-[#070C1A]/85 p-4 shadow-[0_10px_28px_-14px_rgba(0,166,255,0.28)] backdrop-blur-sm">
                <p className="font-display tabular-nums text-2xl font-bold text-white sm:text-3xl">
                  $1,500
                </p>
                <p className="mt-1 text-sm text-slate-200">Mensualidad congelada</p>
              </div>
              <div className="rounded-2xl border border-[#FF6E00]/35 bg-[#070C1A]/85 p-4 shadow-[0_10px_28px_-14px_rgba(255,110,0,0.28)] backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-[#FF8C1A] sm:text-3xl">
                  Gratis
                </p>
                <p className="mt-1 text-sm text-slate-200">Diagnóstico y clase muestra</p>
              </div>
            </div>
          </div>
        </section>

        {/* EL PROBLEMA / MÉTODO (Night Chalkboard Black) */}
        <section
          id="problema"
          className="relative overflow-hidden border-t border-white/[0.06] bg-[#03040A] py-16 text-white sm:py-24"
        >
          <MathBackground variant="section" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-7">
                <Reveal>
                  <p className="text-sm font-bold text-[#FF8C1A]">El problema tiene solución</p>
                  <h2 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-white">
                    No es falta de capacidad,{' '}
                    <span className="text-[#00D2FF]">es falta de método.</span>
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
                    ¿Le cuestan las tablas, se distrae con los dispositivos, le falta concentración
                    o agilidad mental? Nosotros lo corregimos con atención personalizada y un ritmo
                    diseñado para su edad.
                  </p>
                </Reveal>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {CHALLENGES.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Reveal key={item.title} delayMs={idx * 70}>
                        <article
                          className={`h-full rounded-2xl border bg-[#070C1A]/90 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 ${item.cardStyle}`}
                        >
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBox}`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="font-display mt-4 text-lg font-bold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                            {item.description}
                          </p>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>

              <Reveal delayMs={120} className="lg:col-span-5">
                <InteractiveAbacus />
              </Reveal>
            </div>
          </div>
        </section>

        {/* NIVELES Y TRAYECTORIA (Night Chalkboard Black) */}
        <section
          id="niveles"
          className="relative overflow-hidden border-t border-white/[0.06] bg-[#03040A] py-16 text-white sm:py-24"
        >
          <MathBackground variant="section" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D2FF]">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>20 años enseñando matemáticas</span>
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-white">
                Acompañamiento para cada etapa escolar
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Adaptamos los temas y el ritmo a lo que tu hijo ve hoy en su escuela para que
                recupere confianza desde las primeras clases.
              </p>
            </Reveal>

            <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {LEVELS.map((level, idx) => {
                  const Icon = level.icon;
                  return (
                    <Reveal key={level.title} delayMs={idx * 70}>
                      <article
                        className={`flex h-full flex-col justify-between rounded-2xl border bg-[#070C1A]/90 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 ${level.cardStyle}`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className={`tabular-nums text-sm font-bold ${level.numColor}`}>
                              {level.number}.
                            </span>
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl ${level.iconBox}`}
                            >
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                          </div>
                          <h3 className="font-display mt-4 text-xl font-bold text-white">
                            {level.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            {level.description}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delayMs={140} className="lg:col-span-5">
                <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-[#FF6E00]/40 bg-[#070C1A] shadow-[0_14px_42px_-14px_rgba(255,110,0,0.28)]">
                  {!levelsImgError ? (
                    <img
                      src={LEVELS_IMAGE}
                      alt="Estudiante de preparatoria sonriendo con seguridad frente a su cuaderno de matemáticas"
                      referrerPolicy="no-referrer"
                      onError={() => setLevelsImgError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03] lg:absolute lg:inset-0"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-[#070C1A] p-8 text-center">
                      <GraduationCap className="h-12 w-12 text-[#00D2FF]" />
                      <p className="font-display mt-4 text-lg font-bold text-white">
                        De primaria a preparatoria
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#03040A]/94 via-[#03040A]/55 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-xl font-bold text-white">
                      Resultados que se notan en clase
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      Explicaciones claras, práctica guiada y apoyo constante para cada examen.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* BENEFICIO EXCLUSIVO + PLANES (Night Chalkboard Black) */}
        <section
          id="planes"
          className="relative overflow-hidden border-t border-white/[0.06] bg-[#03040A] py-16 text-white sm:py-24"
        >
          <MathBackground variant="section" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-[#FF6E00]/45 bg-[#070C1A]/92 p-7 text-white shadow-[0_14px_44px_-14px_rgba(255,110,0,0.3)] backdrop-blur-sm sm:p-10 lg:flex-row lg:items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#FF6E00]/20 blur-2xl"
                />
                <div className="relative max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-sm font-bold text-[#FF8C1A]">
                    <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Beneficio exclusivo · Cupo limitado</span>
                  </p>
                  <h2 className="font-display mt-2.5 text-[clamp(1.55rem,3vw,2.25rem)] font-bold leading-snug text-white">
                    Congela tu mensualidad en{' '}
                    <span className="tabular-nums text-[#FF8C1A]">$1,500 MXN</span> durante todo el
                    ciclo escolar.
                  </h2>
                  <p className="mt-2 text-sm text-slate-200 sm:text-base">
                    Asegura el lugar de tu hijo hoy y mantén el mismo precio sin incrementos todo el
                    año escolar.
                  </p>
                </div>

                <a
                  href={WHATSAPP_BENEFICIO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#0077FF] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_28px_-8px_rgba(0,166,255,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(0,210,255,0.65)]"
                >
                  <span>Apartar lugar</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </Reveal>

            <Reveal className="mt-14 max-w-2xl">
              <p className="text-sm font-bold text-[#00D2FF]">Planes claros, sin sorpresas</p>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-white">
                Elige la opción ideal para tu familia
              </h2>
              <p className="mt-3 text-base text-slate-200">
                Ambos planes incluyen atención personalizada adaptada al grado escolar de tu hijo.
              </p>
            </Reveal>

            <div className="mt-10 grid items-stretch gap-7 lg:grid-cols-2">
              {/* Plan 1: Sistema Completo (Electric Blue Neon Card) */}
              <Reveal>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#00D2FF]/55 bg-[#070C1A]/92 p-7 text-white shadow-[0_16px_46px_-14px_rgba(0,180,255,0.35)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_54px_-12px_rgba(0,210,255,0.45)] sm:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#00D2FF]">
                        Opción recomendada
                      </span>
                      <span className="text-xs font-semibold text-[#FF8C1A]">Cupo limitado</span>
                    </div>

                    <h3 className="font-display mt-3 text-3xl font-bold text-white">
                      Sistema Completo
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      Seguimiento continuo para avanzar cada semana y resolver dudas antes de que se
                      acumulen.
                    </p>

                    <div className="mt-6 flex items-baseline gap-2 border-y border-white/15 py-5">
                      <span className="font-display tabular-nums bg-gradient-to-r from-[#00E1FF] to-white bg-clip-text text-5xl font-bold text-transparent">
                        $1,500
                      </span>
                      <span className="text-sm font-semibold text-slate-200">MXN al mes</span>
                    </div>

                    <ul className="mt-6 space-y-4 text-sm text-slate-100 sm:text-base">
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00D2FF]/20 text-[#00D2FF]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>2 clases por semana con método 100% práctico.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00D2FF]/20 text-[#00D2FF]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>Ayuda virtual cuando tu hijo la necesite.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00D2FF]/20 text-[#00D2FF]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>Mensualidad congelada durante todo el ciclo escolar.</span>
                      </li>
                    </ul>
                  </div>

                  <a
                    href={WHATSAPP_PLAN_COMPLETO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6E00] to-[#FF8C1A] px-5 py-3 text-sm font-bold text-[#03040A] shadow-[0_12px_30px_-8px_rgba(255,110,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-8px_rgba(255,110,0,0.68)]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>Quiero el Sistema Completo</span>
                  </a>
                </article>
              </Reveal>

              {/* Plan 2: Clases por Hora (Orange Neon Card) */}
              <Reveal delayMs={100}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#FF6E00]/45 bg-[#070C1A]/92 p-7 text-white shadow-[0_16px_46px_-14px_rgba(255,110,0,0.28)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#FF8C1A]/75 hover:shadow-[0_20px_54px_-12px_rgba(255,110,0,0.4)] sm:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#FF8C1A]">Modalidad flexible</span>
                      <span className="text-xs font-medium text-slate-300">
                        Sujeto a disponibilidad
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-3xl font-bold text-white">
                      Clases por Hora
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      Regularización puntual o tareas dirigidas para reforzar un tema específico o
                      preparar un examen cercano.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/15 py-5">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display tabular-nums text-4xl font-bold text-white">
                            $450
                          </span>
                          <span className="text-xs font-semibold text-slate-300">MXN</span>
                        </div>
                        <p className="mt-1 text-sm text-slate-300">1 hora de clase</p>
                      </div>
                      <div className="border-l border-white/15 pl-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display tabular-nums text-4xl font-bold text-[#FF8C1A]">
                            $700
                          </span>
                          <span className="text-xs font-semibold text-slate-300">MXN</span>
                        </div>
                        <p className="mt-1 text-sm text-slate-300">2 horas el mismo día</p>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-4 text-sm text-slate-100 sm:text-base">
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6E00]/20 text-[#FF8C1A]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>Regularización en temas específicos que necesite repasar.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6E00]/20 text-[#FF8C1A]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>Tareas dirigidas y acompañamiento para exámenes.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6E00]/20 text-[#FF8C1A]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>Horarios sujetos a disponibilidad semanal.</span>
                      </li>
                    </ul>
                  </div>

                  <a
                    href={WHATSAPP_PLAN_HORA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0077FF] to-[#00D2FF] px-5 py-3 text-sm font-bold text-[#03040A] shadow-[0_12px_30px_-8px_rgba(0,166,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-8px_rgba(0,210,255,0.62)]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>Consultar disponibilidad</span>
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* UBICACIÓN (Night Chalkboard Black, Compact 220px Map Untouched) */}
        <LocationSection quotaExceeded={quotaExceeded} />

        {/* CIERRE / CTA Y FORMULARIO (Night Chalkboard Black) */}
        <section
          id="contacto"
          className="relative overflow-hidden border-t border-white/[0.06] bg-[#03040A] py-16 text-white sm:py-24"
        >
          <MathBackground variant="section" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-6">
                <p className="text-sm font-bold text-[#FF8C1A]">Da el primer paso hoy</p>
                <h2 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-tight tracking-tight text-white">
                  Evaluación diagnóstica y clase muestra{' '}
                  <span className="text-[#00D2FF]">GRATIS</span>, sin compromiso.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
                  Comprueba el cambio desde la primera sesión. Escríbenos por WhatsApp o déjanos
                  los datos de tu hijo y te respondemos para elegir el mejor horario.
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-stretch">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl bg-[#22C55E] px-7 py-3.5 text-base font-bold text-[#03040A] shadow-[0_12px_32px_-8px_rgba(34,197,94,0.48)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#34D871] hover:shadow-[0_18px_40px_-8px_rgba(34,197,94,0.62)]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span className="tabular-nums">Reservar por WhatsApp 55 5068 7724</span>
                  </a>
                  <a
                    href={MESSENGER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#006FE6] px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(0,132,255,0.5)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#0084FF] hover:shadow-[0_18px_40px_-8px_rgba(0,132,255,0.68)]"
                  >
                    <MessengerIcon className="h-5 w-5 shrink-0" />
                    <span>Messenger</span>
                  </a>
                </div>

                {/* Contacto directo */}
                <div className="mt-10 space-y-4 border-t border-white/10 pt-8">
                  <h3 className="font-display text-lg font-bold text-white">Contacto directo</h3>
                  <div className="flex flex-col gap-3 text-sm font-medium text-slate-200 sm:text-base">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-3 rounded-xl px-2 py-1 transition-colors hover:bg-[#070C1A] hover:text-white"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22C55E]/15 text-[#4ADE80] ring-1 ring-[#22C55E]/35">
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </span>
                      <span className="tabular-nums">WhatsApp: 55 5068 7724</span>
                    </a>
                    <a
                      href="mailto:abakmatematicas@gmail.com"
                      className="inline-flex w-fit items-center gap-3 rounded-xl px-2 py-1 transition-colors hover:bg-[#070C1A] hover:text-white"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D2FF]/15 text-[#00D2FF] ring-1 ring-[#00D2FF]/35">
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </span>
                      <span>abakmatematicas@gmail.com</span>
                    </a>
                  </div>
                </div>

                {/* Redes sociales */}
                <div className="mt-8 border-t border-white/10 pt-7">
                  <h3 className="font-display text-lg font-bold text-white">Síguenos en redes</h3>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SOCIAL_LINKS.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex min-h-[54px] items-center gap-3 rounded-2xl border border-white/12 bg-[#070C1A]/90 px-4 py-2.5 text-sm shadow-lg shadow-black/40 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${social.hoverBorder}`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${social.iconBg}`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="truncate">
                            <span className="block font-bold text-white">{social.label}</span>
                            <span className="block text-xs text-slate-400">{social.handle}</span>
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={120} className="lg:col-span-6">
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER (Pure Black Canvas) */}
      <footer className="border-t border-[#00D2FF]/20 bg-[#03040A] py-12 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <img
              src={LOGO_SRC}
              alt="Logo A-BAK Matemáticas"
              className="h-20 w-auto shrink-0 object-contain mix-blend-screen"
            />
            <div>
              <p className="font-display text-lg font-bold text-white">A-BAK Matemáticas</p>
              <p className="text-xs text-slate-300">
                20 años enseñando matemáticas · © 2026 A-BAK Matemáticas
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Mapa integrado con Google Maps ·{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#00D2FF]"
                >
                  Términos de Google Maps
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300">
            <a href="#problema" className="transition-colors hover:text-[#00D2FF]">
              El método
            </a>
            <a href="#niveles" className="transition-colors hover:text-[#00D2FF]">
              Niveles
            </a>
            <a href="#planes" className="transition-colors hover:text-[#00D2FF]">
              Planes
            </a>
            <a href="#ubicacion" className="transition-colors hover:text-[#00D2FF]">
              Ubicación
            </a>
            <a
              href="mailto:abakmatematicas@gmail.com"
              className="transition-colors hover:text-[#00D2FF]"
            >
              Correo
            </a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar clase muestra gratis por WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-[#03040A] shadow-[0_10px_28px_-4px_rgba(34,197,94,0.55)] transition-all duration-200 hover:scale-110 hover:bg-[#34D871] active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
