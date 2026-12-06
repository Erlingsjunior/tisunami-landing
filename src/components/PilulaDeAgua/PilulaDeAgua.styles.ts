// A água que enche uma pílula até a borda: o mesmo mar da aba aberta.
// Quem usa coloca <PilulaDeAgua /> dentro de um elemento com
// "group/pilula relative isolate overflow-hidden rounded-full".
export const pilulaDeAguaStyles = {
  // A água viva (WebGL), atrás do texto.
  agua: 'pointer-events-none absolute inset-0 -z-10 size-full rounded-[inherit] opacity-0 transition-opacity duration-700 group-data-[agua=viva]/pilula:opacity-100',
  // Água simples (CSS), igual à reserva das abas, enquanto o WebGL não chega.
  reserva:
    'pointer-events-none absolute inset-0 -z-20 rounded-[inherit] bg-[linear-gradient(180deg,rgb(33_158_163)_0%,rgb(13_110_128)_55%,rgb(10_87_110)_100%)] shadow-[inset_0_1px_0_rgb(234_246_247/0.5)]',
  // Reflexo do vidro no alto, por cima da água.
  reflexo:
    'pointer-events-none absolute inset-x-4 top-px h-1/2 rounded-t-full bg-[linear-gradient(180deg,rgb(234_246_247/0.18),transparent)]',
}
