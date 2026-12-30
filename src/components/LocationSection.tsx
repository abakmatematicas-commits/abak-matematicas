import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { Reveal } from './Reveal';
import { MathBackground } from './MathBackground';

const ABAK_POSITION = { lat: 19.517306, lng: -99.255889 };
const ABAK_ADDRESS =
  'Paseo de Francia 162, Lomas Verdes Tercera Sección, Naucalpan de Juárez, Edo. Méx. 53125';
const DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=19.517306,-99.255889';
const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function AbakMapMarker() {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={ABAK_POSITION}
        title="A-BAK Matemáticas"
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#FF6E00" borderColor="#04060E" glyphColor="#FFFFFF" scale={1.1} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900">
            <p className="text-sm font-bold text-[#04060E]">A-BAK Matemáticas</p>
            <p className="mt-1 text-xs leading-snug text-slate-700">{ABAK_ADDRESS}</p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0062FF] hover:underline"
            >
              <span>Cómo llegar</span>
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface LocationSectionProps {
  quotaExceeded: boolean;
}

export function LocationSection({ quotaExceeded }: LocationSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ABAK_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="ubicacion"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#03040A] py-12 text-white sm:py-16"
    >
      <MathBackground variant="compact" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#00D2FF]/35 bg-[#070C1A]/92 p-5 shadow-[0_14px_42px_-14px_rgba(0,166,255,0.28)] backdrop-blur-sm sm:p-6">
            {/* Compact header row with address + actions */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF8C1A] to-[#FF6E00] text-[#04060E] shadow-md shadow-[#FF6E00]/30">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#00D2FF]">Ubicación</p>
                  <h2 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    Visítanos en Lomas Verdes
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">{ABAK_ADDRESS}</p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#FF6E00] to-[#FF8C1A] px-5 py-2.5 text-sm font-bold text-[#04060E] shadow-lg shadow-[#FF6E00]/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#FF6E00]/50"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Cómo llegar</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#00D2FF]/35 bg-[#061233] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D2FF] hover:bg-[#0D2152]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#00D2FF]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copiada' : 'Copiar dirección'}</span>
                </button>
              </div>
            </div>

            {/* Compact full-width low-profile Google Map (max 250px) */}
            <div className="relative mt-5 h-[220px] max-h-[250px] w-full overflow-hidden rounded-2xl border border-[#00D2FF]/30 bg-[#061233]">
              {MAPS_API_KEY && !quotaExceeded ? (
                <APIProvider apiKey={MAPS_API_KEY} language="es" region="MX">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    defaultCenter={ABAK_POSITION}
                    defaultZoom={16}
                    gestureHandling="cooperative"
                    streetViewControl={false}
                    mapTypeControl={false}
                    fullscreenControl={false}
                    className="h-full w-full"
                  >
                    <AbakMapMarker />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <p className="text-sm font-semibold text-white">
                    A-BAK Matemáticas · Lomas Verdes
                  </p>
                  <p className="tabular-nums mt-1 text-xs text-slate-300">
                    19.517306, -99.255889
                  </p>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0062FF] to-[#0094FF] px-4 py-2 text-xs font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Abrir en Google Maps</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
