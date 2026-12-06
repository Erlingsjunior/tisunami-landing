export const fundoVivoStyles = {
  // Preso à janela, atrás de tudo. O degradê do CSS aparece até o WebGL ligar
  // (e fica, se o aparelho não tiver WebGL2).
  raiz: 'pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_0%,rgb(15_111_134/0.28),transparent_70%),linear-gradient(180deg,#04121f,#020812)]',
  // O canvas desenha em meia resolução; o navegador amplia, e o fundo é suave.
  canvas:
    'size-full opacity-0 transition-opacity duration-1000 data-[pronto=true]:opacity-100',
}
