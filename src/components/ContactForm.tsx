import React, { useState } from 'react';
import { Check, Copy, Edit3 } from 'lucide-react';
import { WhatsAppIcon } from './Icons';

const WHATSAPP_BASE = 'https://wa.me/525550687724';

interface FormValues {
  parentName: string;
  studentInfo: string;
  level: string;
  plan: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  studentInfo?: string;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    parentName: '',
    studentInfo: '',
    level: 'Primaria',
    plan: 'Evaluación diagnóstica y clase muestra GRATIS',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildWhatsAppMessage = (data: FormValues) => {
    const lines = [
      'Hola, me gustaría información de A-BAK Matemáticas.',
      `Soy ${data.parentName.trim()}.`,
      `Alumno(a): ${data.studentInfo.trim()}.`,
      `Nivel: ${data.level}.`,
      `Me interesa: ${data.plan}.`,
    ];
    if (data.message.trim()) {
      lines.push(`Comentario: ${data.message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!values.parentName.trim()) {
      nextErrors.parentName = 'Por favor escribe tu nombre.';
    }
    if (!values.studentInfo.trim()) {
      nextErrors.studentInfo = 'Indica el grado o edad de tu hijo(a).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCopied(false);
    setPreparedText(buildWhatsAppMessage(values));
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = preparedText
    ? `${WHATSAPP_BASE}?text=${encodeURIComponent(preparedText)}`
    : WHATSAPP_BASE;

  if (preparedText) {
    return (
      <div className="rounded-3xl border border-[#00D2FF]/45 bg-[#070C1A]/92 p-6 shadow-[0_14px_40px_-14px_rgba(0,166,255,0.32)] backdrop-blur-sm sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00D2FF] to-[#0077FF] text-white shadow-md shadow-[#0077FF]/35">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Tu mensaje está listo
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Pulsa el botón para abrir WhatsApp con tus datos ya escritos y confirmar tu clase
              muestra gratis.
            </p>
          </div>
        </div>

        <pre className="mt-5 whitespace-pre-wrap rounded-2xl border border-[#00D2FF]/20 bg-[#03040A] p-4 font-sans text-sm leading-relaxed text-slate-100">
          {preparedText}
        </pre>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#22C55E] px-5 py-3 text-sm font-bold text-[#03040A] shadow-lg shadow-[#22C55E]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34D871] hover:shadow-xl hover:shadow-[#22C55E]/45"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Abrir WhatsApp ahora</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#00D2FF]/35 bg-[#03040A] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00D2FF]"
          >
            {copied ? <Check className="h-4 w-4 text-[#00D2FF]" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPreparedText(null)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 underline-offset-4 transition-colors hover:text-[#00D2FF] hover:underline"
        >
          <Edit3 className="h-4 w-4" />
          <span>Editar mis datos</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#FF6E00]/40 bg-[#070C1A]/92 p-6 shadow-[0_14px_40px_-14px_rgba(255,110,0,0.25)] backdrop-blur-sm sm:p-8"
    >
      <h3 className="font-display text-2xl font-bold text-white">
        Envíanos un mensaje rápido
      </h3>
      <p className="mt-1.5 text-sm text-slate-300">
        Completa estos datos y preparamos tu mensaje directo para WhatsApp.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="parentName" className="block text-sm font-semibold text-slate-100">
            Tu nombre (papá o mamá)
          </label>
          <input
            id="parentName"
            type="text"
            value={values.parentName}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, parentName: e.target.value }));
              if (errors.parentName) setErrors((prev) => ({ ...prev, parentName: undefined }));
            }}
            placeholder="Ej. Laura Hernández"
            aria-invalid={Boolean(errors.parentName)}
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-white/15 bg-[#03040A] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-all focus:border-[#00D2FF] focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25"
          />
          {errors.parentName && (
            <p className="mt-1.5 text-xs font-semibold text-[#FF8C1A]">{errors.parentName}</p>
          )}
        </div>

        <div>
          <label htmlFor="studentInfo" className="block text-sm font-semibold text-slate-100">
            Grado escolar o edad de tu hijo(a)
          </label>
          <input
            id="studentInfo"
            type="text"
            value={values.studentInfo}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, studentInfo: e.target.value }));
              if (errors.studentInfo) setErrors((prev) => ({ ...prev, studentInfo: undefined }));
            }}
            placeholder="Ej. 4° de primaria, 9 años"
            aria-invalid={Boolean(errors.studentInfo)}
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-white/15 bg-[#03040A] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-all focus:border-[#00D2FF] focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25"
          />
          {errors.studentInfo && (
            <p className="mt-1.5 text-xs font-semibold text-[#FF8C1A]">{errors.studentInfo}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="level" className="block text-sm font-semibold text-slate-100">
              Nivel
            </label>
            <select
              id="level"
              value={values.level}
              onChange={(e) => setValues((prev) => ({ ...prev, level: e.target.value }))}
              className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-white/15 bg-[#03040A] px-4 py-2.5 text-sm text-white transition-all focus:border-[#00D2FF] focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25"
            >
              <option value="Primaria">Primaria</option>
              <option value="Secundaria">Secundaria</option>
              <option value="Preparatoria">Preparatoria</option>
              <option value="Preparación para exámenes">Preparación para exámenes</option>
            </select>
          </div>

          <div>
            <label htmlFor="plan" className="block text-sm font-semibold text-slate-100">
              ¿Qué te interesa?
            </label>
            <select
              id="plan"
              value={values.plan}
              onChange={(e) => setValues((prev) => ({ ...prev, plan: e.target.value }))}
              className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-white/15 bg-[#03040A] px-4 py-2.5 text-sm text-white transition-all focus:border-[#00D2FF] focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25"
            >
              <option value="Evaluación diagnóstica y clase muestra GRATIS">
                Clase muestra gratis
              </option>
              <option value="Sistema Completo ($1,500 MXN/mes)">
                Sistema Completo ($1,500/mes)
              </option>
              <option value="Clases por Hora ($450 / $700 MXN)">Clases por Hora</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-slate-100">
            ¿En qué necesita más apoyo? <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="message"
            rows={3}
            value={values.message}
            onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Ej. Tablas de multiplicar, concentración o preparación para examen."
            className="mt-1.5 block w-full resize-none rounded-xl border border-white/15 bg-[#03040A] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-all focus:border-[#00D2FF] focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6E00] to-[#FF8C1A] px-5 py-3 text-sm font-bold text-[#03040A] shadow-lg shadow-[#FF6E00]/35 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#FF6E00]/55"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>Preparar mensaje para WhatsApp</span>
      </button>
    </form>
  );
}
