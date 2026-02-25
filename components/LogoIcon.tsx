import React from "react";

const simpleMap: Record<string, string> = {
  shopee: "shopee", mercadolivre: "mercadolivre", amazon: "amazon", aliexpress: "aliexpress", magalu: "magazineluiza", olx: "olx", enjoei: "enjoei",
  shopify: "shopify", woocommerce: "woocommerce", nuvemshop: "tiendanube", instagram: "instagram", tiktok: "tiktok", whatsapp: "whatsapp",
  hotmart: "hotmart", eduzz: "eduzz", monetizze: "monero", fiverr: "fiverr", upwork: "upwork", workana: "w",
  google: "google", vercel: "vercel", zapier: "zapier", stripe: "stripe", make: "integromat", supabase: "supabase", github: "github",
  resend: "resend", lovable: "heart"
};

function fallbackLabel(slug: string) {
  return slug.slice(0, 1).toUpperCase();
}

export function LogoIcon({ slug, className = "w-10 h-10", title }: { slug: string; className?: string; title?: string }) {
  const key = (slug || "").toLowerCase();

  // Custom local SVGs inline for logos that may not exist on simpleicons
  if (key === "mercadolivre") {
    return (
      <div title={title} className={`${className} rounded-2xl bg-[#ffe600] text-[#2d3277] flex items-center justify-center font-bold text-[10px] text-center leading-tight p-1 shadow`}>
        ML
      </div>
    );
  }
  if (key === "magalu") {
    return <div title={title} className={`${className} rounded-2xl bg-[#0086ff] text-white flex items-center justify-center font-bold text-[10px] p-1`}>MAG</div>;
  }
  if (key === "enjoei") {
    return <div title={title} className={`${className} rounded-2xl bg-white text-[#7a295a] border border-white/20 flex items-center justify-center font-bold text-[10px] p-1`}>enj</div>;
  }
  if (key === "nuvemshop") {
    return <div title={title} className={`${className} rounded-2xl bg-[#0f172a] text-white flex items-center justify-center font-bold text-[10px] p-1`}>NS</div>;
  }
  if (key === "servicos-locais") {
    return <div title={title} className={`${className} rounded-2xl bg-white/10 text-white border border-white/10 flex items-center justify-center font-bold text-[10px] p-1`}>GPS</div>;
  }
  if (key === "resend") {
    return <div title={title} className={`${className} rounded-2xl bg-white text-black flex items-center justify-center font-bold text-[10px] p-1`}>R</div>;
  }
  if (key === "lovable") {
    return <div title={title} className={`${className} rounded-2xl bg-pink-500/20 text-pink-300 border border-pink-400/20 flex items-center justify-center font-bold text-[10px] p-1`}>♥</div>;
  }
  if (key === "make") {
    return <div title={title} className={`${className} rounded-2xl bg-indigo-500/20 text-indigo-200 border border-indigo-400/20 flex items-center justify-center font-bold text-[10px] p-1`}>MAKE</div>;
  }
  if (key === "eduzz") {
    return <div title={title} className={`${className} rounded-2xl bg-[#1d4ed8] text-white flex items-center justify-center font-bold text-[10px] p-1`}>EDZ</div>;
  }
  if (key === "monetizze") {
    return <div title={title} className={`${className} rounded-2xl bg-[#22c55e] text-white flex items-center justify-center font-bold text-[10px] p-1`}>MON</div>;
  }
  if (key === "hotmart") {
    return <div title={title} className={`${className} rounded-2xl bg-[#f97316] text-white flex items-center justify-center font-bold text-[10px] p-1`}>HOT</div>;
  }

  const simple = simpleMap[key];
  if (simple && simple.length > 1) {
    return <img title={title} src={`https://cdn.simpleicons.org/${simple}/white`} alt={title || slug} className={`${className} object-contain`} loading="lazy" />;
  }

  return <div title={title} className={`${className} rounded-2xl bg-white/10 text-white border border-white/10 flex items-center justify-center font-bold`}>{fallbackLabel(key)}</div>;
}
