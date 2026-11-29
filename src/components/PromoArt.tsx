'use client';

import React from 'react';
import type { PromoArtId } from '@/lib/promos';

/**
 * Hand-built promo artwork (CSS + inline SVG), redrawn from the venue's
 * flyers. Every piece scales with its container (cqw units) and animates.
 */
export function PromoArt({ id, label }: { id: PromoArtId; label: string }) {
  return (
    <div className={`art art-${id}`} role="img" aria-label={label}>
      {id === 'cumple-karaoke' && <CumpleKaraoke />}
      {id === 'promo-fiesta' && <PromoFiesta />}
      {id === 'delivery-pizzas' && <DeliveryPizzas />}
      {id === 'delivery-burgers' && <DeliveryBurgers />}
      {id === 'stand-up' && <StandUp />}
      {id === 'burger-2x1' && <Burger2x1 />}
      {id === 'canto-bar' && <CantoBar />}
      {id === 'fiesta-leba' && <FiestaLeba />}

      <style jsx global>{`
        .art {
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          container-type: inline-size;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          user-select: none;
        }
        .art * {
          pointer-events: none;
        }
        .art .impact {
          font-family: var(--font-impact), 'Impact', sans-serif;
          font-weight: 400;
          line-height: 0.9;
          text-transform: uppercase;
          letter-spacing: 0.01em;
        }
        .art .script {
          font-family: var(--font-script), Georgia, serif;
          line-height: 0.9;
        }
        .art .abs {
          position: absolute;
        }
        .art .twinkle {
          position: absolute;
          width: 4cqw;
          height: 4cqw;
          background: #fff;
          clip-path: polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%);
          animation: art-twinkle 2.4s ease-in-out infinite;
        }
        @keyframes art-twinkle {
          0%, 100% { transform: scale(0.3) rotate(0deg); opacity: 0.2; }
          50% { transform: scale(1) rotate(45deg); opacity: 1; }
        }

        /* ========== 1. CUMPLE KARAOKE (neón violeta / rosa / amarillo) ========== */
        .art-cumple-karaoke {
          background: radial-gradient(circle at 50% 38%, #3b0f6b 0%, #14062e 55%, #07021a 100%);
          gap: 1.5cqw;
        }
        .art-cumple-karaoke .beams {
          position: absolute;
          inset: -40%;
          z-index: -1;
          background: conic-gradient(from 0deg,
            transparent 0 20deg, rgba(255, 79, 216, 0.22) 26deg, transparent 34deg 80deg,
            rgba(88, 242, 240, 0.18) 88deg, transparent 96deg 150deg,
            rgba(255, 230, 107, 0.2) 158deg, transparent 166deg 220deg,
            rgba(255, 79, 216, 0.2) 228deg, transparent 236deg 290deg,
            rgba(88, 242, 240, 0.16) 298deg, transparent 306deg);
          animation: art-spin 18s linear infinite;
        }
        @keyframes art-spin { to { transform: rotate(360deg); } }
        .art-cumple-karaoke .small {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 7cqw;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: -2cqw;
        }
        .art-cumple-karaoke .neon {
          font-size: 30cqw;
          color: #ffe3fa;
          text-shadow: 0 0 0.6cqw #fff, 0 0 2cqw rgba(255, 79, 216, 0.85),
            0 0 5cqw rgba(255, 79, 216, 0.45), 0 0 10cqw rgba(255, 79, 216, 0.25);
          animation: art-flicker 5s infinite;
          transform: rotate(-6deg);
          padding-inline: 2cqw;
        }
        @keyframes art-flicker {
          0%, 46%, 50%, 100% { opacity: 1; }
          47% { opacity: 0.55; }
          48.5% { opacity: 0.9; }
        }
        .art-cumple-karaoke .box {
          font-size: 15cqw;
          color: #fff6c4;
          padding: 1.5cqw 5cqw 1cqw;
          border: 1.2cqw solid #ffe66b;
          border-radius: 3cqw;
          text-shadow: 0 0 2cqw rgba(255, 230, 107, 0.7);
          box-shadow: 0 0 3cqw rgba(255, 230, 107, 0.45), inset 0 0 3cqw rgba(255, 230, 107, 0.3);
          animation: art-pulse 1.8s ease-in-out infinite;
        }
        @keyframes art-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .art-cumple-karaoke .sub {
          margin-top: 2cqw;
          font-size: 8.5cqw;
          color: #fff;
          letter-spacing: 0.06em;
        }
        .art-cumple-karaoke .mic {
          position: absolute;
          right: 4cqw;
          bottom: 3cqw;
          width: 24cqw;
          transform-origin: 70% 100%;
          animation: art-sway 3.2s ease-in-out infinite;
          filter: drop-shadow(0 0 1.5cqw rgba(88, 242, 240, 0.7));
        }
        @keyframes art-sway {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(6deg); }
        }
        .art-cumple-karaoke .notes {
          position: absolute;
          left: 7cqw;
          bottom: 8cqw;
          font-size: 9cqw;
          color: #58f2f0;
          text-shadow: 0 0 2cqw rgba(88, 242, 240, 0.8);
          animation: art-float 3s ease-in-out infinite;
        }
        @keyframes art-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4cqw); }
        }

        /* ========== 2. PROMO FIESTA (crema / naranja / marrón) ========== */
        .art-promo-fiesta {
          background: repeating-linear-gradient(135deg, #fde9cf 0 6cqw, #fbe0bf 6cqw 12cqw);
          justify-content: flex-start;
          padding-top: 6%;
        }
        .art-promo-fiesta .ribbon {
          background: #6b2410;
          color: #fde9cf;
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 4.2cqw;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 1.6cqw 5cqw;
          transform: rotate(-2deg);
        }
        .art-promo-fiesta .title {
          margin-top: 3cqw;
          font-size: 20cqw;
          color: #ff5a1f;
          text-shadow: 0.8cqw 0.8cqw 0 #6b2410;
        }
        .art-promo-fiesta .burst {
          position: absolute;
          right: 3cqw;
          top: 60cqw;
          width: 34cqw;
          height: 34cqw;
          display: grid;
          place-items: center;
        }
        .art-promo-fiesta .burst svg {
          position: absolute;
          inset: 0;
          animation: art-spin 14s linear infinite;
        }
        .art-promo-fiesta .burst span {
          position: relative;
          color: #fde9cf;
          font-size: 13cqw;
          line-height: 0.85;
          animation: art-pulse 1.6s ease-in-out infinite;
        }
        .art-promo-fiesta .burst small {
          display: block;
          font-size: 8cqw;
        }
        .art-promo-fiesta .tag {
          position: absolute;
          left: 6cqw;
          top: 64cqw;
          background: #6b2410;
          color: #fde9cf;
          font-size: 7cqw;
          padding: 2cqw 3.5cqw;
          text-align: left;
          line-height: 1;
          transform: rotate(-3deg);
        }
        .art-promo-fiesta .pizza {
          position: absolute;
          left: -12cqw;
          bottom: -30cqw;
          width: 72cqw;
        }
        .art-promo-fiesta .slice {
          transform-origin: 30% 80%;
          animation: art-lift 3s ease-in-out infinite;
        }
        @keyframes art-lift {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(2%, -6%) rotate(-4deg); }
        }
        .art-promo-fiesta .strings {
          transform-origin: 50% 100%;
          animation: art-stretch 3s ease-in-out infinite;
        }
        @keyframes art-stretch {
          0%, 100% { transform: scaleY(0.4); opacity: 0.4; }
          50% { transform: scaleY(1); opacity: 1; }
        }

        /* ========== 3. DELIVERY PIZZAS (pizarra / verde / rojo) ========== */
        .art-delivery-pizzas {
          background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.06), transparent 40%),
            radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.04), transparent 45%),
            repeating-radial-gradient(circle at 10% 10%, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px 4px),
            #161616;
          align-items: flex-start;
          justify-content: flex-start;
          padding: 9% 7%;
          text-align: left;
        }
        .art-delivery-pizzas .blob {
          position: absolute;
          z-index: -1;
          border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
          animation: art-morph 8s ease-in-out infinite;
        }
        .art-delivery-pizzas .blob.green {
          width: 70cqw;
          height: 70cqw;
          right: -28cqw;
          top: -26cqw;
          background: #24a148;
        }
        .art-delivery-pizzas .blob.red {
          width: 50cqw;
          height: 50cqw;
          left: -26cqw;
          bottom: -22cqw;
          background: #e23b3b;
          animation-delay: -3s;
        }
        @keyframes art-morph {
          0%, 100% { border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; transform: rotate(0deg); }
          50% { border-radius: 58% 42% 38% 62% / 55% 38% 62% 45%; transform: rotate(12deg); }
        }
        .art-delivery-pizzas .chalk {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          color: #fff;
          font-size: 5.6cqw;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          line-height: 1.25;
          opacity: 0.92;
        }
        .art-delivery-pizzas ul {
          list-style: none;
          margin-top: 9cqw;
          display: grid;
          gap: 2.5cqw;
        }
        .art-delivery-pizzas li {
          display: flex;
          align-items: center;
          gap: 3cqw;
          font-size: 16cqw;
          color: #2bb24c;
          -webkit-text-stroke: 0.35cqw rgba(255, 255, 255, 0.85);
        }
        .art-delivery-pizzas .flag {
          width: 9cqw;
          height: 6cqw;
          background: #ef4444;
          clip-path: polygon(0 0, 100% 0, 80% 50%, 100% 100%, 0 100%);
          transform-origin: left center;
          animation: art-wave 1.4s ease-in-out infinite;
        }
        .art-delivery-pizzas li:nth-child(2) .flag { animation-delay: -0.4s; }
        .art-delivery-pizzas li:nth-child(3) .flag { animation-delay: -0.8s; }
        @keyframes art-wave {
          0%, 100% { transform: skewY(-8deg) scaleX(1); }
          50% { transform: skewY(8deg) scaleX(0.85); }
        }
        .art-delivery-pizzas .bubble {
          position: absolute;
          right: 7cqw;
          bottom: 9cqw;
          background: #fff;
          color: #161616;
          border-radius: 5cqw 5cqw 1cqw 5cqw;
          padding: 3cqw 4.5cqw;
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 4.6cqw;
          text-align: left;
          line-height: 1.2;
          box-shadow: 0 2cqw 5cqw rgba(0, 0, 0, 0.4);
        }
        .art-delivery-pizzas .dots {
          display: flex;
          gap: 1.2cqw;
          margin-top: 1.5cqw;
        }
        .art-delivery-pizzas .dots i {
          width: 2cqw;
          height: 2cqw;
          border-radius: 50%;
          background: #24a148;
          animation: art-typing 1.2s ease-in-out infinite;
        }
        .art-delivery-pizzas .dots i:nth-child(2) { animation-delay: 0.15s; }
        .art-delivery-pizzas .dots i:nth-child(3) { animation-delay: 0.3s; }
        @keyframes art-typing {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-1.5cqw); opacity: 1; }
        }

        /* ========== 4. DELIVERY BURGERS (negro / verde neón / naranja) ========== */
        .art-delivery-burgers {
          background: radial-gradient(circle at 50% 78%, rgba(200, 60, 255, 0.35), transparent 50%),
            linear-gradient(180deg, #050505 0%, #12061b 100%);
          justify-content: flex-start;
          padding-top: 8%;
        }
        .art-delivery-burgers .hungry {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          color: #fff;
          font-size: 5cqw;
          letter-spacing: 0.4em;
          text-transform: uppercase;
        }
        .art-delivery-burgers .plus {
          margin-top: 3cqw;
          font-size: 8cqw;
          color: #39ff7a;
        }
        .art-delivery-burgers .neon {
          font-size: 21cqw;
          color: transparent;
          -webkit-text-stroke: 0.7cqw #b9ffd0;
          text-shadow: 0 0 2cqw rgba(57, 255, 122, 0.7), 0 0 6cqw rgba(57, 255, 122, 0.35);
          animation: art-flicker 6s infinite;
        }
        .art-delivery-burgers .burger {
          position: absolute;
          bottom: 4cqw;
          left: 50%;
          width: 50cqw;
          margin-left: -25cqw;
          animation: art-bounce 2.4s ease-in-out infinite;
          filter: drop-shadow(0 3cqw 4cqw rgba(0, 0, 0, 0.6));
        }
        @keyframes art-bounce {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-3cqw) rotate(2deg); }
        }
        .art-delivery-burgers .ticker {
          position: absolute;
          left: 0;
          right: 0;
          top: 57cqw;
          overflow: hidden;
          white-space: nowrap;
          font-size: 5.4cqw;
          color: #ffa63d;
          border-block: 0.4cqw solid rgba(255, 166, 61, 0.6);
          padding-block: 1.5cqw;
        }
        .art-delivery-burgers .ticker span {
          display: inline-block;
          animation: art-marquee 14s linear infinite;
        }
        @keyframes art-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* ========== 5. STAND UP (negro / amarillo / rosa) ========== */
        .art-stand-up {
          background: radial-gradient(circle at 50% 100%, #2b1a3a 0%, #0a0810 60%);
          gap: 1cqw;
        }
        .art-stand-up .spot {
          position: absolute;
          z-index: -1;
          top: -10cqw;
          left: 50%;
          width: 90cqw;
          height: 150cqw;
          margin-left: -45cqw;
          background: linear-gradient(180deg, rgba(255, 244, 200, 0.4), rgba(255, 244, 200, 0) 80%);
          clip-path: polygon(45% 0, 55% 0, 100% 100%, 0 100%);
          transform-origin: 50% 0;
          animation: art-sweep 6s ease-in-out infinite;
        }
        @keyframes art-sweep {
          0%, 100% { transform: rotate(-14deg); }
          50% { transform: rotate(14deg); }
        }
        .art-stand-up .tag {
          background: #ffd21f;
          color: #0a0810;
          font-size: 6cqw;
          padding: 1.5cqw 3.5cqw;
          transform: rotate(-3deg);
        }
        .art-stand-up .show {
          font-size: 22cqw;
          color: #ffe0f0;
          text-shadow: 0 0 0.6cqw #fff, 0 0 2.5cqw rgba(255, 79, 163, 0.8), 0 0 7cqw rgba(255, 79, 163, 0.4);
          margin-top: 3cqw;
          animation: art-flicker 4.4s infinite;
        }
        .art-stand-up .big {
          font-size: 22cqw;
          color: #ffd21f;
          font-style: italic;
          transform: skewX(-8deg);
          text-shadow: 1cqw 1cqw 0 #6b2b00;
        }
        .art-stand-up .mic {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 22cqw;
          margin-left: -11cqw;
          opacity: 0.9;
          z-index: -1;
        }
        .art-stand-up .dotgrid {
          position: absolute;
          width: 22cqw;
          height: 22cqw;
          background: radial-gradient(circle, #39ff7a 0.5cqw, transparent 0.7cqw) 0 0 / 4cqw 4cqw;
          opacity: 0.5;
        }

        /* ========== 6. 2x1 BURGERS (marrón / dorado / brasas) ========== */
        .art-burger-2x1 {
          background: radial-gradient(circle at 50% 110%, #a0400f 0%, #3a1708 40%, #140a05 75%);
          gap: 1cqw;
        }
        .art-burger-2x1 .frame {
          border: 0.8cqw solid #f4b81c;
          padding: 2cqw 8cqw 3cqw;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .art-burger-2x1 .grunge {
          background: repeating-linear-gradient(115deg, #f4b81c 0 1.4cqw, #c98d0a 1.4cqw 1.9cqw, #f4b81c 1.9cqw 3cqw),
            #f4b81c;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .art-burger-2x1 .num {
          font-size: 42cqw;
          background: repeating-linear-gradient(115deg, #fff 0 1.4cqw, #d8d0c4 1.4cqw 1.9cqw, #fff 1.9cqw 3cqw);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: art-pulse 1.6s ease-in-out infinite;
        }
        .art-burger-2x1 .small {
          font-size: 6.5cqw;
          color: #f4b81c;
          letter-spacing: 0.05em;
        }
        .art-burger-2x1 .word {
          font-size: 24cqw;
          margin-top: 2cqw;
        }
        .art-burger-2x1 .stamp {
          position: absolute;
          right: 2cqw;
          top: 2cqw;
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 3.8cqw;
          line-height: 1.15;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fff;
          border: 0.5cqw dashed #fff;
          border-radius: 50%;
          width: 23cqw;
          height: 23cqw;
          display: grid;
          place-items: center;
          transform: rotate(14deg);
          animation: art-wobble 3s ease-in-out infinite;
        }
        @keyframes art-wobble {
          0%, 100% { transform: rotate(14deg); }
          50% { transform: rotate(4deg) scale(1.05); }
        }
        .art-burger-2x1 .ember {
          position: absolute;
          bottom: -3cqw;
          width: 1.4cqw;
          height: 1.4cqw;
          border-radius: 50%;
          background: #ffb347;
          box-shadow: 0 0 2cqw #ff7a1a;
          animation: art-rise 5s linear infinite;
        }
        @keyframes art-rise {
          0% { transform: translate(0, 0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate(6cqw, -120cqw); opacity: 0; }
        }

        /* ========== 7. CANTO BAR (negro / rosa / amarillo) ========== */
        .art-canto-bar {
          background: radial-gradient(circle at 20% 70%, rgba(255, 111, 181, 0.2), transparent 40%),
            radial-gradient(circle at 80% 30%, rgba(255, 225, 77, 0.15), transparent 40%),
            linear-gradient(180deg, #0b0b0f, #1c1024);
          gap: 1cqw;
        }
        .art-canto-bar .lights {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 20cqw;
        }
        .art-canto-bar .bulb {
          animation: art-bulb 1.6s ease-in-out infinite;
        }
        @keyframes art-bulb {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        .art-canto-bar .pink {
          font-size: 22cqw;
          color: #ffe3f0;
          text-shadow: 0 0 0.6cqw #fff, 0 0 2.5cqw rgba(255, 111, 181, 0.85), 0 0 7cqw rgba(255, 111, 181, 0.4);
          transform: rotate(-5deg);
          margin-top: 10cqw;
        }
        .art-canto-bar .yellow {
          font-size: 25cqw;
          color: #fff8cf;
          text-shadow: 0 0 0.6cqw #fff, 0 0 2.5cqw rgba(255, 225, 77, 0.85), 0 0 7cqw rgba(255, 225, 77, 0.4);
          transform: rotate(-5deg);
          animation: art-flicker 5.5s infinite;
          animation-delay: -2s;
        }
        .art-canto-bar .karaoke {
          margin-top: 5cqw;
          font-size: 16cqw;
          color: #ffe14d;
        }
        .art-canto-bar .pill {
          margin-top: 2cqw;
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 4.8cqw;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0b0b0f;
          background: #ff6fb5;
          border-radius: 999px;
          padding: 1.5cqw 4cqw;
        }

        /* ========== 8. FIESTA DE LEBA (violeta / dorado) ========== */
        .art-fiesta-leba {
          background: radial-gradient(circle at 50% 0%, rgba(200, 92, 255, 0.55), transparent 55%),
            radial-gradient(circle at 50% 100%, rgba(255, 200, 61, 0.25), transparent 50%),
            linear-gradient(180deg, #2a0b4d, #12041f);
          gap: 1cqw;
        }
        .art-fiesta-leba .marquee {
          position: relative;
          padding: 4cqw 7cqw 3cqw;
          border-radius: 4cqw;
          background: rgba(10, 2, 20, 0.6);
        }
        .art-fiesta-leba .marquee::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 2cqw;
          background: radial-gradient(circle, #fff3c4 0.6cqw, #ffc83d 0.9cqw, transparent 1.2cqw) 0 0 / 4cqw 4cqw;
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: art-chase 0.9s steps(2) infinite;
        }
        @keyframes art-chase {
          to { background-position: 2cqw 0; }
        }
        .art-fiesta-leba .crown {
          width: 16cqw;
          margin-bottom: 1cqw;
          animation: art-float 2.6s ease-in-out infinite;
        }
        .art-fiesta-leba .pre {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 4.6cqw;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #fff3d6;
        }
        .art-fiesta-leba .leba {
          font-size: 26cqw;
          color: #ffc83d;
          letter-spacing: 0.08em;
          text-shadow: 0 0 3cqw rgba(255, 200, 61, 0.5);
        }
        .art-fiesta-leba .duo {
          margin-top: 4cqw;
          font-size: 14cqw;
          background: linear-gradient(100deg, #b8860b 0%, #ffe9a0 25%, #ffc83d 45%, #fff6d6 55%, #c9971a 75%, #ffe9a0 100%);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: art-shimmer 3.5s linear infinite;
        }
        @keyframes art-shimmer {
          from { background-position: 100% 0; }
          to { background-position: -150% 0; }
        }
        .art-fiesta-leba .sub {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 500;
          font-size: 4.4cqw;
          letter-spacing: 0.08em;
          color: #fff3d6;
          border-top: 0.4cqw solid #c85cff;
          border-bottom: 0.4cqw solid #c85cff;
          padding: 1cqw 3cqw;
          margin-top: 2cqw;
        }

        @media (prefers-reduced-motion: reduce) {
          .art *,
          .art *::before {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ pieces */

function Sparkles({ spots }: { spots: [number, number, number][] }) {
  return (
    <>
      {spots.map(([l, t, d], i) => (
        <span
          key={i}
          className="twinkle"
          style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }}
        />
      ))}
    </>
  );
}

function CumpleKaraoke() {
  return (
    <>
      <span className="beams" />
      <span className="small">Festejá tu</span>
      <span className="neon script">Cumple</span>
      <span className="box impact">Gratis</span>
      <span className="sub impact">Fiesta karaoke</span>
      <svg className="mic" viewBox="0 0 60 120" fill="none" stroke="#bffcfb" strokeWidth="3.5" strokeLinecap="round">
        <rect x="16" y="6" width="28" height="44" rx="14" />
        <path d="M16 24h28M16 34h28M24 6v44M36 6v44" strokeWidth="1.6" opacity="0.7" />
        <path d="M8 34c0 16 10 26 22 26s22-10 22-26M30 60v30M18 112h24M30 90v22" />
      </svg>
      <span className="notes">♪ ♫</span>
      <Sparkles spots={[[10, 12, 0], [84, 10, 0.6], [6, 46, 1.2], [90, 40, 0.3], [20, 80, 1.8], [72, 62, 0.9]]} />
    </>
  );
}

function PromoFiesta() {
  return (
    <>
      <span className="ribbon">Solo delivery · take away</span>
      <span className="title impact">Promo<br />Fiesta</span>
      <span className="tag impact">4 grandes<br />de muzza</span>
      <div className="burst">
        <svg viewBox="0 0 100 100">
          <polygon
            fill="#ff5a1f"
            points={Array.from({ length: 32 }, (_, i) => {
              const r = i % 2 === 0 ? 50 : 41;
              const a = (Math.PI * 2 * i) / 32 - Math.PI / 2;
              return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
            }).join(' ')}
          />
        </svg>
        <span className="impact">$50<small>mil</small></span>
      </div>
      <svg className="pizza" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="96" fill="#c9782f" />
        <circle cx="100" cy="100" r="84" fill="#ffd36b" />
        {[[70, 70], [130, 80], [95, 125], [140, 135], [60, 130], [105, 60]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="9" ry="6" fill="#fff1b8" opacity="0.9" />
        ))}
        <g className="strings" stroke="#fff4c6" strokeWidth="3" strokeLinecap="round">
          <path d="M150 70 L156 40" />
          <path d="M160 78 L170 46" />
          <path d="M142 64 L146 36" />
        </g>
        <g className="slice">
          <path d="M100 100 L196 60 A96 96 0 0 0 160 20 Z" fill="#c9782f" />
          <path d="M106 96 L184 63 A84 84 0 0 0 154 30 Z" fill="#ffd36b" />
          <ellipse cx="150" cy="55" rx="7" ry="5" fill="#fff1b8" />
          <ellipse cx="135" cy="75" rx="6" ry="4" fill="#fff1b8" />
        </g>
      </svg>
    </>
  );
}

function DeliveryPizzas() {
  return (
    <>
      <span className="blob green" />
      <span className="blob red" />
      <span className="chalk">Envianos un msj<br />y te pasamos el menú</span>
      <ul className="impact">
        <li>Pizzas <span className="flag" /></li>
        <li>Empanadas <span className="flag" /></li>
        <li>Milapizzas <span className="flag" /></li>
      </ul>
      <div className="bubble">
        ¡El mejor precio<br />y calidad!
        <span className="dots"><i /><i /><i /></span>
      </div>
    </>
  );
}

function DeliveryBurgers() {
  const items = 'Pollo frito ✦ Papas con cheddar ✦ Salchipapas ✦ Bastoncitos de muzza ✦ Milanesas especiales ✦ Sandwiches ✦ ';
  return (
    <>
      <span className="hungry">¿Tenés hambre?</span>
      <span className="plus impact">+20 variedades de</span>
      <span className="neon impact">Burgers</span>
      <div className="ticker impact"><span>{items}{items}</span></div>
      <svg className="burger" viewBox="0 0 200 140">
        <path d="M20 62 C20 18 180 18 180 62 Z" fill="#e9a44c" />
        {[[60, 38], [90, 30], [120, 36], [145, 46], [75, 50], [110, 48]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="4" ry="2.2" fill="#fff3d6" />
        ))}
        <path d="M14 66 q12 12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 v6 h-172 z" fill="#3fbf4a" />
        <path d="M16 76 h168 l-14 14 l-10 -6 l-12 12 l-10 -10 h-104 z" fill="#ffc21a" />
        <rect x="18" y="80" width="164" height="22" rx="11" fill="#6b3416" />
        <path d="M22 106 h156 c0 18 -14 26 -30 26 h-96 c-16 0 -30 -8 -30 -26 z" fill="#e9a44c" />
      </svg>
      <Sparkles spots={[[10, 30, 0.2], [86, 22, 1], [8, 70, 1.6]]} />
    </>
  );
}

function StandUp() {
  return (
    <>
      <span className="spot" />
      <span className="dotgrid" style={{ left: '4%', top: '4%' }} />
      <span className="dotgrid" style={{ right: '4%', bottom: '28%' }} />
      <span className="tag impact">Especial miércoles</span>
      <span className="show script">Show</span>
      <span className="big impact">Stand Up</span>
      <svg className="mic" viewBox="0 0 60 130" fill="none" stroke="#e8e8e8" strokeWidth="3" strokeLinecap="round">
        <rect x="20" y="4" width="20" height="30" rx="10" fill="#2a2a2a" />
        <path d="M30 34 v90 M12 128 h36 M30 60 l-14 -10" />
      </svg>
    </>
  );
}

function Burger2x1() {
  const embers = [8, 20, 34, 52, 66, 80, 92];
  return (
    <>
      {embers.map((l, i) => (
        <span
          key={l}
          className="ember"
          style={{ left: `${l}%`, animationDelay: `${-i * 0.8}s`, animationDuration: `${4 + (i % 3)}s` }}
        />
      ))}
      <span className="stamp">Día de la<br />hambur-<br />guesa</span>
      <div className="frame">
        <span className="num impact">2x1</span>
      </div>
      <span className="small impact">En todas nuestras</span>
      <span className="word impact grunge">Burgers</span>
    </>
  );
}

function CantoBar() {
  const bulbs = Array.from({ length: 9 }, (_, i) => i);
  return (
    <>
      <svg className="lights" viewBox="0 0 100 20" preserveAspectRatio="none">
        <path d="M0 4 Q25 14 50 6 T100 5" fill="none" stroke="#555" strokeWidth="0.4" />
        {bulbs.map((i) => {
          const x = 5 + i * 11;
          const y = Number((4 + Math.sin((i / 8) * Math.PI * 2) * 3 + 3).toFixed(2));
          return (
            <circle
              key={i}
              className="bulb"
              cx={x}
              cy={y}
              r="1.6"
              fill={i % 2 ? '#ffe14d' : '#ff6fb5'}
              style={{ animationDelay: `${(i % 3) * 0.5}s`, filter: 'drop-shadow(0 0 1.2px #fff)' }}
            />
          );
        })}
      </svg>
      <span className="pink script">Noche de</span>
      <span className="yellow script">Canto Bar</span>
      <span className="karaoke impact">Karaoke</span>
      <span className="pill">Entrada gratis</span>
    </>
  );
}

function FiestaLeba() {
  return (
    <>
      <svg className="crown" viewBox="0 0 64 40">
        <path d="M4 36 L8 10 L22 24 L32 4 L42 24 L56 10 L60 36 Z" fill="#ffc83d" stroke="#fff3c4" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="32" cy="4" r="3" fill="#fff3c4" />
      </svg>
      <div className="marquee">
        <span className="pre">La fiesta de</span>
        <span className="leba impact" style={{ display: 'block' }}>Leba</span>
      </div>
      <span className="duo impact">Dúo Brillante</span>
      <span className="sub">Humor transformista</span>
      <Sparkles spots={[[10, 14, 0], [86, 18, 0.8], [14, 82, 1.4], [84, 78, 0.4], [50, 92, 1.1]]} />
    </>
  );
}
