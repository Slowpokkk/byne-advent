(() => {
  'use strict';
  const host = document.getElementById('byne-chocolate-advent');
  if (!host || host.shadowRoot) return;

  const embed = document.createElement('template');
  embed.innerHTML = String.raw`
<style>
@font-face {
  font-family: BYNEAdventGeologica;
  src: url('https://slowpokkk.github.io/byne-advent/assets/geologica-variable.woff2') format('woff2');
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
</style>
<template id="byne-chocolate-advent-template">
<style>
:host {
  color-scheme: dark;
  --cream: #f8ead4;
  --gold: #efbd77;
  --past: #90745f;
  --wine: #591623;
  --paper-ink: #4b1620;
  --serif: Georgia, 'Times New Roman', serif;
  --sans: BYNEAdventGeologica, Arial, sans-serif;
}
* { box-sizing: border-box; }
:host { display: block; margin: 0; background: #350a13; color: var(--cream); font: 300 1rem/1.55 var(--sans); }
button, a { -webkit-tap-highlight-color: transparent; }
:where(a, button):focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }

.hero {
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  background:
    linear-gradient(180deg, #28060e3d 57%, #3d0b16),
    url('https://slowpokkk.github.io/byne-advent/assets/chocolate-ornaments-backdrop.webp') center / cover no-repeat, #380a13;
}
.invitation {
  position: relative;
  isolation: isolate;
  width: min(650px, 100%);
  aspect-ratio: 2 / 3;
  text-align: center;
  container-type: inline-size;
}
.invitation::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: url('https://slowpokkk.github.io/byne-advent/assets/envelope-chocolate-ornaments.webp') center / contain no-repeat;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.wax-mark {
  position: absolute;
  top: 78.8%;
  left: 50%;
  width: 6%;
  height: auto;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.hero-copy {
  position: absolute;
  inset: calc(14% + clamp(14px, 4.5cqi, 30px)) 21% auto;
  color: var(--paper-ink);
}
.season {
  margin: 0;
  font-size: .875rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--gold);
}
.hero .season {
  color: #67212b;
  font: 400 clamp(.6875rem, 2.35cqi, 1rem)/1.4 var(--sans);
  letter-spacing: .075em;
}
.hero-season-name { white-space: nowrap; }
.hero-season-dates {
  display: block;
  margin-top: .24em;
  font-size: .9em;
  letter-spacing: .1em;
}
h1, h2 { font-family: var(--serif); font-weight: 400; }
h1 em, h2 em { font-weight: 400; }
h1 {
  margin: .31em 0 .4em;
  font-size: clamp(2rem, 8.4cqi, 3.6rem);
  line-height: .91;
  letter-spacing: -.058em;
}
h1 em { color: #782438; }
.keep-together { white-space: nowrap; }
.intro-copy {
  width: min(86%, 29ch);
  margin: 0 auto;
  font: 400 clamp(.8125rem, 2.8cqi, 1.1rem)/1.46 var(--sans);
  text-wrap: pretty;
}
.offer-link {
  --notch: 14px;
  position: relative;
  isolation: isolate;
  display: inline-grid;
  place-items: center;
  min-height: 48px;
  padding: 9px 25px;
  border: 0;
  background: transparent;
  color: #fff9ef;
  font: 300 .94rem/1.35 var(--sans);
  text-decoration: none;
  cursor: pointer;
}
.offer-link::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  background: #6b241f;
  mask:
    radial-gradient(circle at 0 0, #0000 var(--notch), #000 calc(var(--notch) + .6px)) 0 0 / 51% 51% no-repeat,
    radial-gradient(circle at 100% 0, #0000 var(--notch), #000 calc(var(--notch) + .6px)) 100% 0 / 51% 51% no-repeat,
    radial-gradient(circle at 0 100%, #0000 var(--notch), #000 calc(var(--notch) + .6px)) 0 100% / 51% 51% no-repeat,
    radial-gradient(circle at 100% 100%, #0000 var(--notch), #000 calc(var(--notch) + .6px)) 100% 100% / 51% 51% no-repeat;
}
.offer-link[hidden] { display: none; }
.offer-link:hover::before { background: #862c2b; }
.offer-link:focus-visible { outline-color: #702337; }

.calendar {
  position: relative;
  padding-block: clamp(104px, 14vw, 170px) clamp(66px, 9vw, 112px);
  isolation: isolate;
  text-align: center;
  background: radial-gradient(ellipse at 52% 37%, #59121c 0%, #3d0b16 63%, #310913 100%);
}
.calendar:focus { outline: none; }
.calendar-inner { max-width: 960px; margin-inline: auto; }
.calendar-copy { margin-bottom: clamp(24px, 4vw, 45px); padding-inline: 16px; }
.calendar-copy h2 {
  margin: 0 0 12px;
  font-size: clamp(2.55rem, 6vw, 5.25rem);
  line-height: .98;
  letter-spacing: -.055em;
}
.calendar-copy h2 em { color: var(--gold); }
.calendar-copy p { max-width: 31rem; margin: auto; color: #f0d9ca; font-weight: 400; text-wrap: balance; }
.preview { margin: 0 0 28px; font-size: .875rem; }
.bar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  border-radius: 4px;
  background: #28150e;
  box-shadow: 0 4px 0 #21110a, 0 10px 18px #22050abf;
  overflow: hidden;
  margin: 0;
  padding: 0;
  list-style: none;
}
.bar li { min-width: 0; }
/* The chocolate takes up two thirds of the photograph. */
.calendar-visual { width: min(100%, 775px); margin-inline: auto; }
.calendar-board {
  position: relative;
  isolation: isolate;
  aspect-ratio: 3 / 4;
}
.calendar-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  filter: drop-shadow(0 7px 12px #16040665);
}
.bar--ornate {
  /* Bounds of the chocolate, inside the full photograph. */
  position: absolute;
  inset: 10.15% 16.46% 13.7% 17.23%;
  grid-template-rows: 114fr 108fr 117fr 99fr 100fr 122fr;
  overflow: visible;
  background: transparent;
  box-shadow: none;
}
.bar--ornate li:nth-child(n + 7):nth-child(-n + 9) { grid-row: 4; }
.bar--ornate li:nth-child(n + 10):nth-child(-n + 12) { grid-row: 5; }
.bar--ornate li:nth-child(n + 13) { grid-row: 6; }
.bar--ornate li:nth-child(3n + 1) { grid-column: 1; }
.bar--ornate li:nth-child(3n + 2) { grid-column: 2; }
.bar--ornate li:nth-child(3n) { grid-column: 3; }
.bar--ornate .piece {
  height: 100%;
  aspect-ratio: auto;
  background: transparent;
}
.bar--ornate .piece[data-state="past"] { box-shadow: inset 0 0 0 100vmax #2810094d; }
.bar--ornate .piece:hover { background: #ffda901c; }
.test-windows { width: min(79vw, 513.5px); margin: 16px auto 0; }
.test-windows p { margin: 0 0 10px; font-size: .875rem; }

.piece {
  position: relative;
  isolation: isolate;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: clamp(5px, 1.2vw, 13px);
  width: 100%;
  aspect-ratio: 1 / 1.07;
  padding: 0;
  border: 0;
  background: #28150e url('https://slowpokkk.github.io/byne-advent/assets/chocolate-window.webp') center / 100% 100% no-repeat;
  color: var(--gold);
  cursor: pointer;
}
.piece[data-state="past"] {
  color: var(--past);
  box-shadow: inset 0 0 0 100vmax #1d161530;
}
.piece[data-state="today"] { color: #ffda90; }
.piece[data-state="today"] .number { text-shadow: 0 0 24px #ffbc6355, 0 2px 3px #1f0c09; }
.piece:hover { filter: brightness(1.12); }
.piece[data-state="past"]:hover { filter: none; }
.piece:focus-visible { color: var(--cream); outline-offset: -4px; z-index: 1; }
.piece:active { filter: brightness(.94); }
.number { font: 400 clamp(1.85rem, 7.5vw, 5.6rem)/.95 var(--serif); font-variant-numeric: lining-nums tabular-nums; text-shadow: 0 2px 3px #1f0c09; }
.indicator {
  position: relative;
  display: block;
  width: clamp(10px, 2.1vw, 16px);
  height: clamp(8px, 1.75vw, 13px);
  margin-top: .35em;
  border: 1.5px solid currentColor;
  border-radius: 2px;
}
.indicator::before {
  content: '';
  position: absolute;
  width: 64%;
  height: 77%;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 1.5px solid currentColor;
  border-bottom: 0;
  border-radius: 1em 1em 0 0;
}
.piece[data-state="today"] .indicator::before { left: 73%; transform: translateX(-50%) rotate(25deg); transform-origin: left bottom; }

dialog {
  width: min(475px, calc(100% - 40px));
  padding: 47px 29px 35px;
  border: 1px solid #af8674;
  outline: 1px solid #ab816a6b;
  outline-offset: -8px;
  text-align: center;
  background: linear-gradient(145deg, #fff7e7, #e8d5b9);
  color: var(--paper-ink);
  box-shadow: 0 15px 65px #1d0808b0;
}
dialog::backdrop { background: #1d0910c4; backdrop-filter: blur(5px); }
dialog .season { color: #783143; }
dialog h2 { font-size: clamp(2rem, 5vw, 2.8rem); line-height: 1.05; margin: .4em 0; }
#dialog-copy { color: #57313a; margin: 0 auto 24px; max-width: 34ch; }
dialog h2[hidden] + #dialog-copy { margin-top: 16px; }
.close {
  position: absolute;
  top: 8px;
  right: 9px;
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  color: var(--paper-ink);
  font-size: 1.65rem;
  cursor: pointer;
}
@media (max-width: 560px) {
  .invitation::before { mask-image: none; }
  .hero-copy { inset-inline: 18%; }
}
@media (max-width: 360px) {
  .hero .season { font-size: .6875rem; letter-spacing: .04em; }
  h1 { font-size: clamp(1.625rem, 8.4cqi, 2rem); }
  .intro-copy { font-size: .75rem; line-height: 1.4; }
}

</style>
<main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="invitation">
        <svg class="wax-mark" viewBox="0 0 968 963" aria-hidden="true" focusable="false">
          <defs>
            <filter id="wax-deboss" color-interpolation-filters="sRGB">
              <feOffset in="SourceAlpha" dx="18" dy="18" result="inset-shadow"/>
              <feGaussianBlur in="inset-shadow" stdDeviation="4.7" result="soft-shadow"/>
              <feComposite in="SourceAlpha" in2="soft-shadow" operator="out" result="shadow-edge"/>
              <feFlood flood-color="#290207" flood-opacity=".78" result="shadow-tone"/>
              <feComposite in="shadow-tone" in2="shadow-edge" operator="in" result="shadow"/>

              <feOffset in="SourceAlpha" dx="-14" dy="-15" result="inset-light"/>
              <feGaussianBlur in="inset-light" stdDeviation="3.9" result="soft-light"/>
              <feComposite in="SourceAlpha" in2="soft-light" operator="out" result="light-edge"/>
              <feFlood flood-color="#ff8c80" flood-opacity=".55" result="light-tone"/>
              <feComposite in="light-tone" in2="light-edge" operator="in" result="highlight"/>

              <feFlood flood-color="#41030e" flood-opacity=".29" result="recess-tone"/>
              <feComposite in="recess-tone" in2="SourceAlpha" operator="in" result="recess"/>
              <feMerge>
                <feMergeNode in="recess"/>
                <feMergeNode in="shadow"/>
                <feMergeNode in="highlight"/>
              </feMerge>
            </filter>
          </defs>
          <image href="https://slowpokkk.github.io/byne-advent/assets/byne-mark.svg" width="968" height="963" filter="url(#wax-deboss)"/>
        </svg>
        <div class="hero-copy">
          <p class="season">
            <span class="hero-season-name">АДВЕНТ-КАЛЕНДАРЬ BYNE</span>
            <span class="hero-season-dates">9–23 ДЕКАБРЯ</span>
          </p>
          <h1 id="hero-title">Декабрь <span class="keep-together">со вкусом</span><br><em>шоколада</em></h1>
          <p class="intro-copy">Мы спрятали под&nbsp;фольгой 15 маленьких радостей: подарки, скидки и&nbsp;кое-что ещё. Открывай по&nbsp;одной шоколадной дольке в&nbsp;день и&nbsp;узнавай, что внутри.</p>
        </div>
      </div>
    </section>

    <section id="calendar-section" class="calendar" aria-labelledby="calendar-title" tabindex="-1">
      <div class="calendar-inner">
        <div class="calendar-copy">
          <h2 id="calendar-title">Что под&nbsp;<em>фольгой?</em></h2>
          <p>Каждый день открывается новое предложение. Время открытия указано в&nbsp;окошке, успевай забрать.</p>
        </div>
        <div class="calendar-visual">
          <p id="preview" class="preview" hidden>Предпросмотр на&nbsp;14&nbsp;декабря</p>
          <div class="calendar-board">
            <svg class="calendar-art" viewBox="0 0 650 866.6667" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="wrapper-edge" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur stdDeviation="4"/>
                </filter>
                <mask id="wrapper-silhouette" maskUnits="userSpaceOnUse" x="0" y="0" width="650" height="866.6667">
                  <path fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" filter="url(#wrapper-edge)"
                    d="M89 98 L95 78 122 61 151 54 188 55 240 65 293 67 340 64 406 66 481 58
                      513 60 530 72 546 74 557 87 562 124 566 169 570 206 568 260 565 300
                      564 369 570 469 576 527 578 573 591 588 598 607 597 621 588 658 578 706
                      565 752 543 786 530 819 521 829 489 824 427 816 366 805 315 802 288 801
                      260 801 222 793 181 797 153 788 124 780 88 777 75 738 73 702 74 665
                      67 626 67 595 74 560 76 531 80 509 99 506 94 486 79 465 72 444 50 429
                      49 414 38 400 37 389 25 379 21 366 12 357 13 340 18 312 25 288 31 262
                      40 229 46 208 55 185 62 165 73 145 80 126Z"/>
                </mask>
                <clipPath id="chocolate-silhouette">
                  <path d="M115 89 Q118 85 124 85 L527 85 Q542 84 544 95 L547 658
                    L542 669 535 679 532 687 521 695 514 703 505 709 496 712 487 716
                    478 721 467 725 455 729 449 732 441 741 431 747 123 749
                    Q111 750 109 740 L108 105 Q108 93 115 89Z"/>
                </clipPath>
                <filter id="chocolate-cocoa" color-interpolation-filters="sRGB">
                  <feColorMatrix type="matrix" values="
                    .86 .055 .02 0 0
                    .07 .88 .015 0 0
                    .08 .12 .80 0 0
                    0 0 0 1 0"/>
                  <feComponentTransfer>
                    <feFuncR type="gamma" exponent="1.24"/>
                    <feFuncG type="gamma" exponent="1.24"/>
                    <feFuncB type="gamma" exponent="1.24"/>
                  </feComponentTransfer>
                </filter>
                <filter id="relief-gold" color-interpolation-filters="sRGB">
                  <feColorMatrix type="saturate" values="0"/>
                  <feComponentTransfer>
                    <feFuncR type="table" tableValues=".09 .37 .70 .93 1"/>
                    <feFuncG type="table" tableValues=".045 .22 .54 .82 .985"/>
                    <feFuncB type="table" tableValues=".035 .13 .35 .63 .935"/>
                  </feComponentTransfer>
                </filter>
                <path id="relief-9" clip-rule="evenodd" d="M93 69c14 0 22 13 22 27 0 20-13 37-31 37-8 0-12-5-8-10 3-4 6-1 7 3 10 1 17-9 19-21-8 7-19 6-25-1-12-13-1-35 16-35Zm0 4c-10 0-14 14-12 23 1 10 14 11 21 1 1-10-2-24-9-24ZM156 78l1-10h2c-2-6 1-10 5-10s8 4 6 10h3l2 10-2 2c16 7 26 19 27 32 2 19-14 35-34 35s-36-15-35-34c0-14 10-28 26-34Zm6-10h5c2-7-7-7-5 0Z"/>
                <path id="relief-10" clip-rule="evenodd" d="M256 83l15-11h4v51l7 2v5h-24v-5l8-2V82l-8 4Zm43-12c23-1 22 59 1 59-22 0-23-59-1-59Zm1 5c-11 0-12 50 0 50s10-50 0-50ZM341 77l-4-4-4-6 1-5 2 1 1 5 3 1 3-4 1-8 3-4 2 2-2 7 1 4 4-3 1-8 3-1 1 9 5-3 0-7 3-3 2 7 3-5v-5l3 1 1 5-4 8-8 6-13 6 4 2 2 5-6 1-2 9 6 8 12-3 14 1 11 1 5-5 1 3-2 7 4 10-2 11 4 11 2 8-4 2-4-3 1-3-2-11-6-8-4 15-4 8-5 2-3-3 5-5 3-10-3-7-16 4-5 0-5 14-2 10-5 3-3-3 4-4 2-13-5-9-3-4-4 4 4 7-2 3-5-6-2-6 10-9-1-19-5 0-7-4 1-4 7-2Z"/>
                <path id="relief-11" clip-rule="evenodd" d="M448 83l15-11h4v51l7 2v5h-24v-5l8-2V82l-8 4Zm30 0 15-11h4v51l7 2v5h-24v-5l8-2V82l-8 4ZM539 75c-2-9 6-16 14-16 13 0 19 13 13 27l3 4-4 2-5-4c6-10 4-20-3-24-6-4-14 2-14 10l8 5-6 13c-1 11-4 32-14 37-9 4-26-6-23-14l3-14 10-17 7-11Zm22 13 15-2 4 10c7 6 14 17 13 32-1 14-16 19-27 12-10-6-12-22-11-36Z"/>
                <path id="relief-12" clip-rule="evenodd" d="M65 230l15-11h4v51l7 2v5H67v-5l8-2v-41l-8 4Zm29 0c8-16 30-15 31 3 1 12-14 23-24 36h17l4-7 3 1-2 14H94v-6c7-12 21-26 22-37 0-12-13-14-17-2-2 5-7 4-5-2ZM166 197l3 7 9-1-6 6 3 7-5-2c2 8 10 19 18 26l-7-1 16 20-10-1 19 23-29 10v9h-15v-9l-31-1 19-22-11-2 17-19-10 0c7-7 16-21 19-32l-8 3 4-8-5-6 8 1Z"/>
                <path id="relief-13" clip-rule="evenodd" d="M256 230l15-11h4v51l7 2v5h-24v-5l8-2v-41l-8 4Zm30 1c4-17 30-16 29 2-1 6-5 10-9 12 15 4 13 26 0 31-8 4-21 2-23-8-1-5 6-7 8-1 2 8 14 8 15-5 1-13-5-17-15-15v-5c17 0 18-19 8-19-4-1-6 3-7 7-1 4-7 5-6 1ZM362 201l7 32 17-12-11 18 27 7-26 7 11 17-18-11-6 34-8-31-17 9 11-17-27-7 25-8-9-18 18 13Z"/>
                <path id="relief-14" clip-rule="evenodd" d="M446 230l15-11h4v51l7 2v5h-24v-5l8-2v-41l-8 4Zm26 26 21-36h8v36h7v6h-7v9l6 2v4h-22v-4l7-2v-9h-20Zm6 0h14v-24ZM550 223c-11-9-28-16-31-4-3 11-4 29 4 31 6 1 12-1 18-4l-18 26 8 4 7 14 18-44 17 45 6-13 10-5-16-26c10 4 18 5 20-3 2-8 0-25-6-30-6-4-18 3-26 9-3-3-8-3-11 0Z"/>
                <path id="relief-15" clip-rule="evenodd" d="M65 529l15-10h4v47l7 2v5H67v-5l8-2v-38l-8 4Zm30-10h26v7h-21l-1 14c14-7 26 0 25 13-1 24-30 27-32 10 0-6 7-6 8 0 3 11 13 5 14-6 0-13-8-17-18-11l-3-2ZM153 514c-1-7 11-10 20-9 7 1 10 3 11 7l1 10 5 4-1 4-4 2 1 8-3 6 4 8 9-5 2-8 3 1v5l5-5 3 3-7 9-9 6c12 21 0 34-23 34-22-1-29-13-25-29l3-7-10-7-7-4 1-3 5 2-2-6 3-1 6 9 8 5 4-7-4-6 1-9-4 1-2-3 6-5Z"/>
                <path id="relief-16" clip-rule="evenodd" d="M255 529l15-10h4v47l7 2v5h-24v-5l8-2v-38l-8 4Zm52-11 3 4c-12 3-18 11-20 21 9-8 23-3 23 12 0 24-31 26-33 2-1-16 5-33 27-39Zm-18 33c-2 20 13 25 15 7 0-13-8-15-15-7ZM354 528c-2-8 4-13 8-24l5 12 0 12 10 5 2 29 7-3-1 5 10-6 4 2-10 11 12-4 1 3-13 9 8-1 2 4-10 5 13 0-3 5-21 1-10-2-7 7-6-6-17 0-17-3-1-3 13-1-12-5 1-3 13 2-13-13 3-1 10 5-6-11 3-2 14 15 1-38Z"/>
                <path id="relief-17" clip-rule="evenodd" d="M446 529l15-10h4v47l7 2v5h-24v-5l8-2v-38l-8 4Zm28-10h27v6c-10 12-15 26-16 48h-10c2-20 11-36 19-47h-15l-3 6h-4ZM547 520c-2-10 13-12 16-1l-2 5c13-14 26 6 9 10h14v17h-3v31c0 3-2 3-5 3h-49c-2 0-4-2-4-4v-30h-4v-15l11-2c-11-11 7-23 17-10Zm-15 8c0 3 8 4 13 4-3-8-13-11-13-4Zm19-4 3 5c8-5 3-14-1-12-3 1-3 4-2 7Zm12 7c5 1 11-2 10-5-2-5-9-1-10 5Z"/>
                <path id="relief-18" clip-rule="evenodd" d="M65 665l15-11h4v46l7 2v5H67v-5l8-2v-37l-8 4Zm43-11c16 0 20 14 8 22 16 11 8 31-7 32-20 0-24-20-8-30-13-12-8-24 7-24Zm0 4c-9 0-8 11 2 15 9-7 6-15-2-15Zm-2 24c-15 10-4 26 6 19 6-4 2-14-6-19ZM166 644h4v9l6-5 3 2-9 10v7l9-5 2 3-11 7v5l8-4 3-12 4 1-1 8 7-4 1-9 4 0-1 7 7-3 2 3-7 5 6 1-1 4-12-1-6 4 8 3 3-1 3 3-13 2-4 3 6 4 12-2 1 4-6 2 7 5-2 3-8-4 1 8-4 1-1-12-7-4 1 8-3 1-3-12-6-4v8l9 7-2 3-7-4v7l8 7-2 3-6-4v8h-4v-8l-6 4-3-3 9-8v-7l-8 5-2-4 10-7v-6l-7 4-3 11-4-1 2-8-9 5-1 9-3 1v-7l-6 3-2-4 7-5-6 0 1-4 12 1 6-4-6-4-11 1-1-3 6-2-7-4 2-3 8 3-2-7 4-1 3 11 6 4-1-8 4-1 3 11 6 4v-7l-9-6 2-4 7 4v-5l-9-9 2-3 7 4Z"/>
                <path id="relief-19" clip-rule="evenodd" d="M256 665l15-11h4v46l7 2v5h-24v-5l8-2v-37l-8 4Zm43-11c22 0 19 32 6 47-6 6-14 8-20 6l1-5c12 0 17-10 19-20-9 8-23 3-23-11 0-10 7-17 17-17Zm0 4c-11 0-11 23-1 23 4 0 7-4 8-6 0-9-1-17-7-17ZM349 668c-7-5-9-11-6-19 5-16 29-15 33 2 2 7-1 13-5 17l13-3c13-1 17 15 4 19l-11 3 3 13 8 10c6 12-6 20-17 12l-10-11-11 12c-12 8-27-1-20-12l8-11 3-13-11-3c-13-5-8-20 4-19l13 3Z"/>
                <path id="relief-20" clip-rule="evenodd" d="M449 663c8-15 28-12 27 4 0 11-14 21-22 33h16l4-6 3 1-2 12h-28v-6c7-11 20-23 20-34 0-11-12-12-15 0-2 4-6 3-3-4Zm43-9c22 0 21 53 0 53-20 0-20-53 0-53Zm0 4c-10 0-10 45 0 45s11-45 0-45ZM555 643c22-1 39 15 39 35 0 14-7 24-18 31l7 8-9-1-2 9-10-10-7 0-8 13-4-7-9 1 6-11c-15-7-23-17-23-31 0-19 18-36 38-37Zm1 20c-11 0-20 7-20 17 0 10 8 18 19 18 10 0 19-8 19-18 0-9-7-17-18-17Z"/>
                <path id="relief-21" clip-rule="evenodd" d="M67 804c8-15 29-14 28 2 0 12-13 23-22 35h16l4-7 3 1-2 13H65v-6c7-12 20-25 20-35 0-13-11-13-15-1-2 5-6 3-3-2Zm32 0 15-11h4v48l7 2v5h-24v-5l8-2v-38l-8 4ZM145 790c7-15 22-20 36-13 18 8 20 23 14 37l-28 64c-5 8-22 2-18-7l28-64c3-7 2-15-3-18-5-4-10 0-13 7l-4 9c-4 7-19 3-16-6Z"/>
                <path id="relief-22" clip-rule="evenodd" d="M257 804c8-15 29-14 28 2 0 12-13 23-22 35h16l4-7 3 1-2 13h-29v-6c7-12 20-25 20-35 0-13-11-13-15-1-2 5-6 3-3-2Zm33 0c8-15 29-14 28 2 0 12-13 23-22 35h16l4-7 3 1-2 13h-29v-6c7-12 20-25 20-35 0-13-11-13-15-1-2 5-6 3-3-2ZM340 792c0-4 2-6 6-6l36-3 3-6 4 2 2 6-1 18-4 4v21l2 20c-1 6-5 9-13 12l-28 15c-10 6-19 5-24-2-7-10 1-19 9-25 10-7 13-12 13-24v-17l-4-2Z"/>
                <path id="relief-23" clip-rule="evenodd" d="M449 804c8-15 29-14 28 2 0 12-13 23-22 35h16l4-7 3 1-2 13h-29v-6c7-12 20-25 20-35 0-13-11-13-15-1-2 5-6 3-3-2Zm31 0c5-16 28-13 28 2-1 5-4 10-9 12 15 4 12 26-1 30-8 3-19 0-20-8-1-6 6-6 7-2 2 9 13 8 13-4 1-12-4-16-14-14v-5c15-1 16-18 7-18-4-1-5 3-6 7-1 4-7 4-5 0ZM551 799c3-5 7-5 10-1 9-13 24-11 26 1 1 6-4 9-9 11l15 8-4 5-12-5c5 5 10 15 18 22 6 4 4 10-1 13l-10 4c-1 8-14 9-16 1-5-1-9-5-10-10l-3-13-4 14c-1 6-4 10-8 10-3 7-15 5-16-2-4-1-11-5-13-8-3-5 4-8 8-11l7-14-8 0-2-4 14-8c-15-1-15-16-5-21 7-4 18 1 23 8Zm-20-5c-4 0-6 7-2 9 4 2 13 1 14 0-4-5-9-8-12-9Zm38 10c5 0 15-4 12-8-4-5-11 2-12 8Z"/>
                <clipPath id="active-relief-clip" transform="matrix(.745 0 0 .738 86 71.5)"><use id="active-relief-path" clip-rule="evenodd"/></clipPath>
              </defs>
              <image id="bar-photograph" href="https://slowpokkk.github.io/byne-advent/assets/byne-brass-wrapper.webp" width="650" height="866.6667" mask="url(#wrapper-silhouette)"/>
              <g clip-path="url(#chocolate-silhouette)">
                <use href="#bar-photograph" filter="url(#chocolate-cocoa)"/>
              </g>
              <g clip-path="url(#active-relief-clip)">
                <use href="#bar-photograph" filter="url(#relief-gold)"/>
              </g>
            </svg>
            <ol id="calendar" class="bar bar--ornate" role="list" aria-label="Окошки адвента с 9 по 23 декабря"></ol>
          </div>
          <div class="test-windows" id="test-windows" hidden>
            <p id="test-title">Тестовые окошки</p>
            <ol id="test-calendar" class="bar" role="list" aria-labelledby="test-title"></ol>
          </div>
          <noscript><p>Чтобы открывать окошки календаря, включи JavaScript.</p></noscript>
        </div>
      </div>
    </section>
  </main>

  <dialog id="day-dialog" aria-labelledby="dialog-title" aria-describedby="dialog-copy">
    <form method="dialog">
      <button class="close" aria-label="Закрыть" autofocus>×</button>
    </form>
    <p id="dialog-date" class="season"></p>
    <h2 id="dialog-title"></h2>
    <p id="dialog-copy"></p>
    <a id="dialog-offer-link" class="offer-link" hidden></a>
  </dialog>
</template>
`;
  const template = embed.content.querySelector('template');
  const root = host.attachShadow({ mode: 'open' });
  host.before(embed.content.querySelector('style'));
  root.append(template.content);

  // После заголовка и текста можно указать ссылку и подпись кнопки.
  const surprises = [
    ['Мини-сумки со\u00a0скидкой 15%', 'Выбирай мини-сумку для\u00a0себя или в\u00a0подарок.', '/advent_9', 'Выбрать мини-сумку'],
    ['Идеи для самых желанных подарков', 'Сумки, аксессуары и подарочные боксы BYNE — для близких и для себя.', 'https://bynebags.ru/podarki', 'Выбрать подарок'],
    ['Дарим Равиоли к Марго', 'Сегодня у Марго очаровательная компания. Выбирай свою Марго и получай мини-сумку Равиоли в подарок.', 'https://bynebags.ru/margo-ravioli', 'Выбрать Марго'],
    ['', 'Сегодня в адвенте — премьера новой сумки BYNE. Франка уже доступна для предзаказа.', 'https://bynebags.ru/franka', 'Смотреть'],
    ['У хороших историй бывает продолжение', 'Одного дня оказалось мало. Поэтому сегодня в нашем адвенте — ещё один день, когда Равиоли можно получить в подарок к Марго.', 'https://bynebags.ru/margo-ravioli', 'Выбрать Марго'],
    ['Идеальная пара', 'Выбирай сумку Эклер и дополняй её перчатками по специальной цене.', 'https://bynebags.ru/catalog?tfc_charact:9856232%5B1759773971%5D=%D0%AD%D0%BA%D0%BB%D0%B5%D1%80&tfc_div=:::', 'Выбрать свою пару'],
    ['Детали решают всё', 'Выбирай сумку Белла или Стелла и получай ремень любимого оттенка в подарок. Сегодня в нашем адвенте — ещё один повод порадовать себя.', 'https://bynebags.ru/bella-stella-gift', 'Выбрать сумку'],
    ['Подарков много не бывает', 'Продлеваем праздничное предложение ещё на один день. Выбирай сумку Белла или Стелла и получай ремень любимого оттенка в подарок.', 'https://bynebags.ru/bella-stella-gift', 'Выбрать сумку'],
    ['Дарим сумку шоколада', 'Какой же шоколадный адвент без шоколадного сюрприза? Сегодня одна из сумок BYNE отправится к своей обладательнице с особенным наполнением. Возможно, именно твоя!', 'https://bynebags.ru/chocolate-bag', 'Выбрать сумку'],
    ['Лаконичное дополнение', 'Сегодня дополняем Фиби стильным акцентом. Выбирай свою сумку, а ремень Лаконичный мы подарим.', 'https://bynebags.ru/catalog?tfc_charact:9856232%5B1759773971%5D=%D0%A4%D0%B8%D0%B1%D0%B8&tfc_div=:::', 'Выбрать Фиби'],
    ['Красивое продолжение', 'Ещё один день, чтобы собрать идеальный дуэт. Продлеваем акцию: выбирай сумку Фиби и получай ремень Лаконичный в подарок.', 'https://bynebags.ru/catalog?tfc_charact:9856232%5B1759773971%5D=%D0%A4%D0%B8%D0%B1%D0%B8&tfc_div=:::', 'Выбрать Фиби'],
    ['Красивое продолжение', 'Ещё один день, чтобы собрать идеальный дуэт. Продлеваем акцию: выбирай сумку Фиби и получай ремень Лаконичный в подарок.', 'https://bynebags.ru/catalog?tfc_charact:9856232%5B1759773971%5D=%D0%A4%D0%B8%D0%B1%D0%B8&tfc_div=:::', 'Выбрать Фиби'],
    ['Разыгрываем 3 сумки Моника', '21 декабря покупай сумку BYNE и участвуй в розыгрыше. Одна из трёх Моник может стать твоей!', 'https://bynebags.ru/monica-gift', 'Выбрать сумку'],
    ["Красиво быть вдвоём","Сегодня в адвенте у Стеллы Кроко особенная спутница. Оформляй предзаказ на Стеллу и добавляй Одри любимого цвета со скидкой 50%.","https://bynebags.ru/pre-order","Выбрать свой дуэт"],
    ["Финальный штрих","Сегодня открываем последнее окошко адвента BYNE. Выбирай любую Беллу или Стеллу из наличия и получай ремень в подарок.\n\nСпасибо, что открывала окошки вместе с нами. Пусть этот подарок станет красивым завершением нашего адвента ✨","https://bynebags.ru/bella-stella-gift","Выбрать Беллу или Стеллу"]
  ];

  const openingHour = 10;
  const earlyOpeningDay = 19;
  const earlyOpeningTime = '09:30';
  const earlyOpeningAt = Date.parse(`2026-12-${earlyOpeningDay}T${earlyOpeningTime}:00+03:00`);
  const firstDay = 9;
  const lastDay = firstDay + surprises.length - 1;
  const doors = new Map([
    [2, ['Тестовое окошко', 'Проверка открытия окошка на 2 декабря.']],
    [3, ['Тестовое окошко', 'Проверка открытия окошка на 3 декабря.']],
    [4, ['Тестовое окошко', 'Проверка открытия окошка на 4 декабря.']],
    ...surprises.map((surprise, index) => [firstDay + index, surprise])
  ]);
  const isPreview = new URLSearchParams(location.search).get('preview') === '1';
  const storageKey = isPreview ? 'byne-advent-2026-preview' : 'byne-advent-2026';
  const dateFormatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit'
  });

  const calendar = root.querySelector('#calendar');
  const activeRelief = root.querySelector('#active-relief-path');
  const testCalendar = root.querySelector('#test-calendar');
  const testWindows = root.querySelector('#test-windows');
  const dialog = root.querySelector('#day-dialog');
  const dialogDate = root.querySelector('#dialog-date');
  const dialogTitle = root.querySelector('#dialog-title');
  const dialogCopy = root.querySelector('#dialog-copy');
  const dialogOfferLink = root.querySelector('#dialog-offer-link');

  root.querySelector('#preview').hidden = !isPreview;

  function readOpenedDays() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      return new Set(Array.isArray(saved)
        ? saved.filter(day => doors.has(day))
        : []);
    } catch {
      return new Set();
    }
  }

  let opened = readOpenedDays();

  function calendarDay(now = Date.now()) {
    // One-time early switch to the final door on December 23.
    if (now >= Date.parse('2026-12-23T09:15:00+03:00') &&
        now < Date.parse('2026-12-23T10:00:00+03:00')) return 23;
    // One-time early switch to door 22 on December 22.
    if (now >= Date.parse('2026-12-22T09:13:00+03:00') &&
        now < Date.parse('2026-12-22T10:00:00+03:00')) return 22;
    if (now >= Date.parse('2026-12-21T09:08:00+03:00') &&
        now < Date.parse('2026-12-21T10:00:00+03:00')) return 21;
    // One-time early switch to door 20 on December 20.
    if (now >= Date.parse('2026-12-20T09:12:00+03:00') &&
        now < Date.parse('2026-12-20T10:00:00+03:00')) return firstDay + 11;
    if (now >= earlyOpeningAt && now < Date.parse('2026-12-19T10:00:00+03:00')) return earlyOpeningDay;
    // One-time early switch to door 18 on December 18.
    if (now >= Date.parse('2026-12-18T09:13:00+03:00') &&
        now < Date.parse('2026-12-18T10:00:00+03:00')) return firstDay + 9;
    // One-time early switch to door 17 on December 17.
    if (now >= Date.parse('2026-12-17T09:53:00+03:00') &&
        now < Date.parse('2026-12-17T10:00:00+03:00')) return firstDay + 8;
    // One-time early switch to door 16 on December 16.
    if (now >= Date.parse('2026-12-16T09:30:00+03:00') &&
        now < Date.parse('2026-12-16T10:00:00+03:00')) return firstDay + 7;
    // One-time early switch to door 15 on December 15.
    if (now >= Date.parse('2026-12-15T08:55:00+03:00') &&
        now < Date.parse('2026-12-15T10:00:00+03:00')) return firstDay + 6;
    // One-time early switch to door 14 on December 14.
    if (now >= Date.parse('2026-12-14T08:24:00+03:00') &&
        now < Date.parse('2026-12-14T10:00:00+03:00')) return firstDay + 5;
    // One-time early switch to door 13 on December 13.
    if (now >= Date.parse('2026-12-13T09:07:00+03:00') &&
        now < Date.parse('2026-12-13T10:00:00+03:00')) return firstDay + 4;
    // One-time early switch to door 12 on December 12.
    if (now >= Date.parse('2026-12-12T09:38:00+03:00') &&
        now < Date.parse('2026-12-12T10:00:00+03:00')) return firstDay + 3;
    // One-time early switch to door 11 on December 11.
    if (now >= Date.parse('2026-12-11T09:53:00+03:00') &&
        now < Date.parse('2026-12-11T10:00:00+03:00')) return firstDay + 2;
    // One-time early switch to door 10. Subsequent dates keep the normal schedule.
    if (now >= Date.parse('2026-12-10T09:40:00+03:00') &&
        now < Date.parse('2026-12-10T10:00:00+03:00')) return firstDay + 1;
    // Launch-day exception for door 9 only. Later doors keep the 10:00 Moscow schedule.
    if (now >= Date.parse('2026-12-09T00:00:00+03:00') &&
        now < Date.parse('2026-12-09T10:00:00+03:00')) return firstDay;
    // Before 10:00 Moscow time, the previous day's offer is still active.
    const windowDate = new Date(now - openingHour * 60 * 60 * 1000);
    const parts = dateFormatter.formatToParts(windowDate);
    const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
    if (year < 2026 || (year === 2026 && month < 12)) return 0;
    return year > 2026 ? lastDay + 1 : day;
  }

  function canPreview(day, today) {
    return isPreview && (day !== firstDay || today >= firstDay);
  }

  const buttons = new Map([...doors.keys()].map(day => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.className = 'piece';
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');

    if (day < firstDay) {
      const number = document.createElement('span');
      number.className = 'number';
      number.textContent = day;
      const indicator = document.createElement('span');
      indicator.className = 'indicator';
      indicator.setAttribute('aria-hidden', 'true');
      button.append(number, indicator);
    }

    item.append(button);
    (day < firstDay ? testCalendar : calendar).append(item);
    button.addEventListener('click', () => showDay(day));
    return [day, button];
  }));

  function refresh() {
    const today = calendarDay();
    const activeDay = isPreview ? 15 : today;
    testWindows.hidden = !isPreview && today > 4;
    if (activeDay >= firstDay && activeDay <= lastDay) {
      activeRelief.setAttribute('href', '#relief-' + activeDay);
    } else {
      activeRelief.removeAttribute('href');
    }

    buttons.forEach((button, day) => {
      const preview = canPreview(day, today);
      const availableDay = preview ? activeDay : today;
      const state = day < availableDay ? 'past' : day === availableDay ? 'today' : 'future';
      const alreadyOpened = opened.has(day);
      const labels = {
        past: 'дата прошла',
        today: alreadyOpened ? 'открыто, посмотреть снова' : 'открыть окошко',
        future: 'пока закрыто'
      };
      button.dataset.state = state;
      button.setAttribute('aria-label', `${day} декабря, ${preview ? 'посмотреть в предпросмотре' : labels[state]}`);
    });
  }

  function showDay(day) {
    dialogDate.textContent = `${day}\u00a0декабря`;
    const today = calendarDay();
    const preview = canPreview(day, today);
    let offerUrl;
    let offerLabel;
    if (!preview && day > today) {
      dialogTitle.textContent = 'Ещё немного';
      const openingTime = day === earlyOpeningDay ? earlyOpeningTime : `${openingHour}:00`;
      dialogCopy.textContent = `Это окошко откроется ${day}\u00a0декабря в\u00a0${openingTime} по\u00a0московскому времени.`;
    } else if (!preview && day < today) {
      dialogTitle.textContent = 'Это предложение уже завершилось';
      dialogCopy.textContent = doors.has(today)
        ? 'Загляни в\u00a0сегодняшнее окошко: там новый сюрприз.'
        : 'Основной адвент проходит с\u00a09 по\u00a023\u00a0декабря.';
    } else {
      const [title, copy, url, label = 'Перейти'] = doors.get(day);
      offerUrl = url;
      offerLabel = label;
      dialogTitle.textContent = title;
      dialogCopy.textContent = copy;
      opened.add(day);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...opened]));
      } catch {
        // The current tab keeps progress when browser storage is unavailable.
      }
    }
    dialogTitle.hidden = !dialogTitle.textContent;
    dialog.setAttribute('aria-labelledby', dialogTitle.hidden ? 'dialog-date' : 'dialog-title');
    if (offerUrl) {
      dialogOfferLink.href = offerUrl;
      dialogOfferLink.textContent = offerLabel;
    } else {
      dialogOfferLink.removeAttribute('href');
    }
    dialogOfferLink.hidden = !offerUrl;
    refresh();
    dialog.showModal();
  }

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      opened = readOpenedDays();
      refresh();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
  setInterval(refresh, 30000);
  refresh();

})();
