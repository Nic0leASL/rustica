import React from 'react';
import { useNavigate } from 'react-router-dom';
import CardLink from '../components/CardLink';
import { 
  LogoIcon, 
  WhatsAppIcon, 
  InstagramIcon, 
  FacebookIcon, 
  TikTokIcon, 
  SparklesIcon, 
  ChevronRightIcon 
} from '../components/Icons';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-bg-start via-bg-middle to-bg-end flex flex-col items-center justify-between p-4 sm:p-6 py-10 antialiased relative overflow-hidden">
      
      {/* Background Radial Ambient Light Glow behind Logo */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-[420px] flex flex-col items-center my-auto relative z-10">
        
        {/* Logo Avatar */}
        <div className="mb-8">
          <LogoIcon className="w-36 h-36 sm:w-40 sm:h-40" />
        </div>

        {/* Bio / Tagline */}
        <p className="text-text-secondary text-center text-sm leading-relaxed mb-10 max-w-[350px] font-normal px-3">
          Estética y Micropigmentación · 7 años de experiencia ofreciéndote los mejores servicios garantizados y a precios accesibles con materiales importados de excelente calidad.
        </p>

        {/* Link Stack */}
        <div className="flex flex-col gap-4 w-full mb-10">
          
          {/* 1. WhatsApp */}
          <CardLink
            href="https://wa.me/59177953049"
            bgClass="bg-white/75"
            borderClass="border-white/90"
            IconComponent={WhatsAppIcon}
            iconBg="bg-whatsapp/15"
            iconColor="text-whatsapp"
            title="Agendar Cita por WhatsApp"
            subtitle="Respuesta inmediata"
          />

          {/* 2. Instagram */}
          <CardLink
            href="https://www.instagram.com/rustica_beauty_studio?igsh=bXcya3Nxem1wOTJ0"
            bgClass="bg-white/75"
            borderClass="border-white/90"
            IconComponent={InstagramIcon}
            iconBg="bg-[#E1306C]/10"
            iconColor="text-[#E1306C]"
            title="Síguenos en Instagram"
            subtitle="@rustica.beautystudio"
          />

          {/* 3. Facebook */}
          <CardLink
            href="https://www.facebook.com/share/1EHwrQfN7F/?mibextid=wwXIfr"
            bgClass="bg-white/75"
            borderClass="border-white/90"
            IconComponent={FacebookIcon}
            iconBg="bg-[#1877F2]/10"
            iconColor="text-[#1877F2]"
            title="Página de Facebook"
            subtitle="Rústica Beauty Studio"
          />

          {/* 4. TikTok */}
          <CardLink
            href="https://tiktok.com/@rustica.beauty.st"
            bgClass="bg-white/75"
            borderClass="border-white/90"
            IconComponent={TikTokIcon}
            iconBg="bg-text-primary/10"
            iconColor="text-text-primary"
            title="TikTok"
            subtitle="@rusticabeauty"
          />

          {/* 5. Main CTA Button: Servicios que ofrecemos */}
          <button
            onClick={() => navigate('/catalog')}
            className="group relative w-full flex items-center justify-between p-4 sm:p-5 rounded-3xl shadow-xl shadow-primary/25 bg-gradient-to-r from-primary via-primary to-primary-dark hover:shadow-2xl hover:shadow-primary/35 hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] text-white transition-all duration-300 cursor-pointer border border-white/30 overflow-hidden"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            <div className="flex items-center space-x-4 relative z-10">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md shrink-0 text-amber-200 shadow-inner group-hover:scale-105 transition-transform duration-300">
                <SparklesIcon className="w-6 h-6" />
              </div>
              <span className="font-bold text-white text-[16px] sm:text-[17px] tracking-tight">
                Servicios que ofrecemos
              </span>
            </div>

            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white shrink-0 ml-2 group-hover:bg-white group-hover:text-primary transition-all duration-300 shadow-xs relative z-10">
              <ChevronRightIcon className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" />
            </div>
          </button>

        </div>

        {/* Luxury Footer */}
        <div className="flex flex-col items-center mt-4">
          <div className="w-10 h-[2px] bg-gradient-to-r from-transparent via-text-secondary/30 to-transparent rounded-full mb-3" />
          <span className="text-[11px] font-semibold tracking-[0.22em] text-text-secondary uppercase">
            RÚSTICA BEAUTY STUDIO
          </span>
        </div>

      </div>
    </div>
  );
}
