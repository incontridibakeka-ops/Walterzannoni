import { Activity, ArrowUpRight, Bot, Cpu, ShieldCheck } from "lucide-react";

const notizie = [
  {
    icona: Cpu,
    categoria: "Modelli aperti",
    titolo: "Uni-Merge-Qwen4-35B-A3B",
    testo: "inclusionAI pubblica su Hugging Face la variante General-10in1: 35B di parametri totali, circa 3B attivi, contesto da 262.144 token e licenza Apache 2.0.",
    fonte: "Hugging Face",
    url: "https://huggingface.co/inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1",
  },
  {
    icona: ShieldCheck,
    categoria: "Sicurezza",
    titolo: "Safeguard Gemini di Google DeepMind",
    testo: "Google DeepMind descrive protezioni dedicate contro l'uso di Gemini per la criptoanalisi, pensate per bloccare gli abusi senza penalizzare gli usi legittimi di sicurezza.",
    fonte: "Google DeepMind",
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
  },
  {
    icona: Activity,
    categoria: "Affidabilità",
    titolo: "Incidente API Mistral risolto",
    testo: "L'incidente del 26-27 dicembre che ha impattato più servizi API Mistral è stato risolto: la pagina di stato ufficiale riporta i sistemi di nuovo operativi.",
    fonte: "Mistral AI Status",
    url: "https://status.mistral.ai/incidents/2ec0fb3d-a4ea-4184-9d28-85d82cf1f413",
  },
];

export function AiToday() {
  return (
    <section id="ai-di-oggi" className="relative scroll-mt-24 py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">28 dicembre 2026</p>
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">AI di oggi</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">Tre notizie verificate sulle fonti ufficiali: modelli aperti, sicurezza e affidabilità delle piattaforme AI.</p>
          </div>
          <div aria-hidden="true" className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_50px_rgba(34,211,238,0.35)]">
            <Bot className="h-12 w-12 text-cyan-300" />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {notizie.map((notizia) => {
            const Icona = notizia.icona;
            return (
              <article key={notizia.titolo} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur transition hover:border-cyan-400/50">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300"><Icona className="h-5 w-5" /></span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">{notizia.categoria}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug text-white">{notizia.titolo}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{notizia.testo}</p>
                <a href={notizia.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:text-cyan-200">Fonte: {notizia.fonte}<ArrowUpRight className="h-4 w-4" /></a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
