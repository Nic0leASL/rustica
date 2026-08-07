import React from "react";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { ArrowLeftIcon, MiniLogoIcon, WhatsAppIcon } from "../components/Icons";

const services = [
  {
    number: 1,
    title: "Nanoblading",
    price: "200 BS",
    description: "Técnica natural pelo a pelo.",
    duration: "2 años",
  },
  {
    number: 2,
    title: "Nanoblading + Microshading",
    price: "300 BS",
    description: "Técnica combinada para mayor densidad.",
    duration: "3 años",
  },
  {
    number: 3,
    title: "Microshading",
    price: "300 BS",
    description: "Efecto sombra o maquillaje.",
    duration: "4 años",
  },
  {
    number: 4,
    title: "Microlabial",
    price: "400 BS",
    description: "Labios con color y definición.",
    duration: "4 años",
  },
  {
    number: 5,
    title: "Delineado de Párpados",
    price: "Sup: 300 - Inf: 200 BS",
    description: "Diseño de acuerdo al gusto y tipo de ojo.",
    duration: "4 años",
  },
  {
    number: 6,
    title: "Borrado Químico",
    price: "300 BS",
    description: "Borrado seguro de tatuaje o micropigmentación previa.",
    duration: "-",
  },
];

export default function Catalog() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-bg-start via-bg-middle to-bg-end flex flex-col items-center p-4 sm:p-6 py-8 pb-32 antialiased relative overflow-hidden">
      
      {/* Radial light glow top right */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-[420px] flex flex-col relative z-10">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="catalog-back-button active:scale-95 shadow-xs"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Volver
          </button>

          <MiniLogoIcon />
        </div>

        {/* Header Title with breathing space */}
        <div className="text-left mb-7">
          <p className="text-[11.5px] font-bold tracking-[0.2em] text-text-secondary uppercase mb-1">
            CATÁLOGO
          </p>
          <h1 className="font-serif font-bold text-text-primary text-[25px] sm:text-[27px] leading-tight tracking-tight">
            Nuestros Servicios y Tarifas
          </h1>
        </div>

        {/* Service Cards List */}
        <div className="flex flex-col gap-4 w-full">
          {services.map((svc) => (
            <ServiceCard 
              key={svc.number} 
              {...svc} 
            />
          ))}
        </div>

      </div>

      {/* iPhone Dynamic Island Style Floating WhatsApp CTA */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-40px)] max-w-[390px] z-50">
        <a
          href="https://wa.me/59177953049"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-3 backdrop-blur-2xl bg-whatsapp/95 hover:brightness-105 text-white font-bold text-[15px] py-4 px-6 rounded-full shadow-[0_12px_35px_rgba(16,185,129,0.35)] border border-white/40 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-98 transition-all duration-300 cursor-pointer tracking-wide"
        >
          <WhatsAppIcon className="w-5 h-5 fill-current" />
          Agendar Cita por WhatsApp
        </a>
      </div>
    </div>
  );
}
