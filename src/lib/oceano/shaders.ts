/**
 * GLSL do oceano. O mesmo `desloca()` roda no vértice (silhueta das ondas) e no
 * fragmento (normal por pixel), então a luz fica lisa mesmo com malha modesta.
 *
 * uProgresso (0 a 1) vem do scroll: o mar encrespa e a onda gigante nasce no
 * horizonte, avança e se ergue sobre a câmera.
 */
const comum = /* glsl */ `
uniform float uTempo;
uniform float uProgresso;

// Direção da lua, baixa no horizonte. Vem de fora para mudar com o formato da tela.
uniform vec3 uLuz;
uniform sampler2D uArraia;
// Atlas 8×8 de caracteres: a água do T.I.Sunami é feita de código.
uniform sampler2D uGlifos;
// Pulso elétrico disparado no clique: -1 parado, 0 a 1 enquanto varre o mar.
uniform float uPulso;
// Ângulo, em radianos, que um pixel da tela ocupa: mantém a letra do código
// do mesmo tamanho em qualquer resolução.
uniform float uGrao;
#define LUZ uLuz

const float PI = 3.14159265;
const float ALTURA_GIGANTE = 88.0;

vec3 gerstner(vec2 p, float angulo, float comprimento, float inclinacao, float t) {
  vec2 d = vec2(sin(angulo), cos(angulo));
  float k = 2.0 * PI / comprimento;
  float c = sqrt(9.8 / k);
  float f = k * (dot(d, p) - c * t);
  float a = inclinacao / k;
  return vec3(d.x * a * cos(f), a * sin(f), d.y * a * cos(f));
}

// A onda já nasce alta lá longe: o medo vem de vê-la inteira antes de ela chegar.
float amplitudeGigante() {
  return ALTURA_GIGANTE * smoothstep(0.04, 0.6, uProgresso);
}

float chegadaGigante() {
  return smoothstep(0.1, 1.0, uProgresso);
}

// Trecho final: a crista despenca para a frente e quebra sobre quem olha.
float quebraGigante() {
  return smoothstep(0.84, 1.0, uProgresso);
}

// Perfil da onda gigante (0 a 1) ao longo do eixo que vem do horizonte.
// Assimétrico: dorso longo atrás, parede íngreme na frente.
float perfilGigante(vec2 p) {
  float chegada = chegadaGigante();
  float z0 = mix(-400.0, -34.0, pow(chegada, 1.5));
  float largura = mix(70.0, 18.0, chegada);
  float dz = p.y - z0;
  float l = dz > 0.0 ? largura * 0.55 : largura * 1.6;
  return exp(-pow(dz / l, 2.0));
}

// A crista não é uma régua: ondula de leve ao longo da largura.
float variaGigante(float x) {
  return 1.0 + 0.04 * sin(x * 0.011 + 1.3) + 0.012 * sin(x * 0.047 - uTempo * 0.3) + 0.004 * sin(x * 0.19 + uTempo * 0.8);
}

vec3 desloca(vec2 p) {
  float t = uTempo;
  float mar = mix(0.8, 1.25, smoothstep(0.0, 0.7, uProgresso));
  vec3 d = vec3(0.0);
  d += gerstner(p, 0.14, 52.0, 0.17 * mar, t);
  d += gerstner(p, -0.26, 31.0, 0.16 * mar, t);
  d += gerstner(p, 0.44, 18.0, 0.14 * mar, t);
  d += gerstner(p, -0.58, 11.0, 0.12 * mar, t);
  d += gerstner(p, 0.07, 6.5, 0.10 * mar, t);
  d += gerstner(p, -0.9, 3.8, 0.08 * mar, t);

  // A onda gigante: uma crista que vem do horizonte e empina ao chegar.
  float g = perfilGigante(p);
  float amp = amplitudeGigante();
  d.y += amp * g * variaGigante(p.x);
  // O topo avança mais que a base: a crista se debruça sobre quem olha.
  d.z += amp * (0.26 * chegadaGigante() + 0.16 * quebraGigante()) * g * g;
  return d;
}

vec3 ceu(vec3 dir) {
  float h = clamp(dir.y, 0.0, 1.0);
  vec3 zenite = vec3(0.0008, 0.003, 0.011);
  vec3 horizonte = vec3(0.004, 0.038, 0.058);
  vec3 c = mix(horizonte, zenite, pow(h, 0.3));
  float s = max(dot(dir, LUZ), 0.0);
  // Clarão frio rente ao horizonte e uma lua pequena e nítida.
  c += vec3(0.02, 0.26, 0.27) * pow(s, 70.0) * 0.55 * (1.0 - h * 2.0 > 0.0 ? 1.0 - h * 2.0 : 0.0);
  c += vec3(0.05, 0.42, 0.42) * pow(s, 500.0) * 0.6;
  c += vec3(0.8, 1.0, 0.97) * smoothstep(0.99995, 0.99998, s) * 2.2;
  return c;
}

vec3 revela(vec3 cor) {
  cor = cor / (1.0 + cor * 0.35);
  return pow(cor, vec3(0.4545));
}
`

export const verticeMar = /* glsl */ `
${comum}
varying vec2 vBase;
varying vec3 vMundo;

void main() {
  vec4 base = modelMatrix * vec4(position, 1.0);
  vBase = base.xz;
  vec3 mundo = vec3(base.x, 0.0, base.z) + desloca(vBase);
  vMundo = mundo;
  gl_Position = projectionMatrix * viewMatrix * vec4(mundo, 1.0);
}
`

const ruido = /* glsl */ `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float ruido(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < OITAVAS; i++) {
    v += a * ruido(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}
`

// Um caractere do atlas por célula. Cada célula troca de letra no seu ritmo e
// só o miolo do quadro é usado, para a letra vizinha não vazar. O gradiente
// vem da coordenada contínua: assim o mipmap não cria emenda entre células e
// o código miúdo, lá longe, vira um grão liso em vez de serrilhar.
const glifos = /* glsl */ `
float glifoG(vec2 p, float troca, vec2 gx, vec2 gy) {
  vec2 celula = floor(p);
  float vez = floor(troca + hash(celula * 1.7) * 9.0);
  float indice = floor(hash(celula + vez * 13.1) * 63.99);
  vec2 quadro = vec2(mod(indice, 8.0), floor(indice / 8.0));
  // Janela estreita no quadro do atlas: as letras ficam coladas umas nas outras.
  vec2 janela = vec2(0.52, 0.72);
  vec2 dentro = (1.0 - janela) * 0.5 + janela * fract(p);
  return textureGrad(uGlifos, (quadro + dentro) / 8.0, gx * janela / 8.0, gy * janela / 8.0).r;
}

float glifo(vec2 p, float troca) {
  return glifoG(p, troca, dFdx(p), dFdy(p));
}
`

export const fragmentoMar = /* glsl */ `
precision highp float;
${comum}
${ruido}
${glifos}
varying vec2 vBase;
varying vec3 vMundo;

// Texto disposto como código: linhas com recuo, palavras, espaços e linhas em
// branco, em blocos lado a lado. Cada linha se escreve aos poucos, com o
// cursor na ponta, e recomeça.
float codigo(vec2 p, vec2 gx, vec2 gy) {
  vec2 celula = floor(p);
  float bloco = floor(celula.x / 54.0);
  float coluna = celula.x - bloco * 54.0;
  float semente = hash(vec2(celula.y, bloco * 7.3));
  float recuo = floor(ruido(vec2(celula.y * 0.35, bloco * 3.1)) * 5.0) * 2.0;
  float comprimento = 30.0 + floor(semente * 22.0);
  float temTexto = step(0.05, hash(vec2(celula.y, bloco + 11.0)));
  float c = coluna - recuo;
  float naLinha = step(0.0, c) * step(c, comprimento) * temTexto;
  float palavra = step(0.2, ruido(vec2(c * 0.6 + semente * 50.0, celula.y * 3.7)));
  float cursor = fract(uTempo * (0.025 + 0.04 * semente) + semente * 9.0) * (comprimento + 40.0);
  float escrito = step(c, cursor);
  vec2 f = fract(p);
  float bloquinho = step(0.2, f.x) * step(f.x, 0.8) * step(0.12, f.y) * step(f.y, 0.88);
  float ponta = step(abs(c - floor(cursor)), 0.5) * step(cursor, comprimento + 1.0) * bloquinho;
  // Um fio fino sob cada linha costura as letras: é o que faz disso uma malha.
  float fio = smoothstep(0.08, 0.0, abs(f.y - 0.08)) * 0.2;
  return naLinha * (escrito * (palavra * glifoG(p, 0.0, gx, gy) + fio) + ponta * 0.8);
}

// Uma coluna de caracteres caindo, para um tamanho de célula. A ponta é mais
// clara e o rastro some para cima.
float chuvaNoNivel(vec2 ponto, float tamanho, vec2 gx, vec2 gy) {
  vec2 celula = vec2(tamanho, tamanho * 1.35);
  vec2 pc = ponto / celula;
  float sorte = hash(vec2(floor(pc.x), 3.1 + tamanho));
  float volta = 12.0 + 16.0 * hash(vec2(floor(pc.x), 8.4 + tamanho));
  float fase = fract((floor(pc.y) + uTempo * (2.4 + 3.6 * sorte)) / volta + sorte * 5.0);
  float luz = pow(1.0 - fase, 4.0) * 0.6 + smoothstep(0.05, 0.0, fase) * 0.9;
  return glifoG(pc, uTempo * 0.8, gx / celula, gy / celula) * luz;
}

vec3 superficie(vec2 b, float detalhe) {
  vec3 d = desloca(b);
  float micro = (fbm(b * 0.9 + vec2(0.0, uTempo * 0.9)) - 0.5) * 0.24;
  micro += (ruido(b * 3.1 - vec2(uTempo * 0.7, 0.0)) - 0.5) * 0.06;
  d.y += micro * detalhe;
  return vec3(b.x, 0.0, b.y) + d;
}

void main() {
  float dist = length(cameraPosition - vMundo);
  float detalhe = exp(-dist * 0.018);
  float e = 0.12 + dist * 0.003;

  vec3 p0 = superficie(vBase, detalhe);
  vec3 px = superficie(vBase + vec2(e, 0.0), detalhe);
  vec3 pz = superficie(vBase + vec2(0.0, e), detalhe);
  vec3 N = normalize(cross(pz - p0, px - p0));
  vec3 V = normalize(cameraPosition - vMundo);
  float nv = dot(N, V);
  if (nv < 0.0) N = normalize(N - nv * V * 1.3);

  float fresnel = 0.02 + 0.98 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);

  // Corpo da água: escuro no fundo, turquesa atravessado de luz nas cristas.
  // Altura calculada por pixel: fica lisa mesmo onde a malha estica.
  float altura = p0.y;
  float amp = amplitudeGigante();
  float relativa = amp > 0.5 ? clamp(altura / (amp * variaGigante(vBase.x)), 0.0, 1.3) : 0.0;

  vec3 fundo = vec3(0.0015, 0.011, 0.026);
  vec3 meio = vec3(0.003, 0.045, 0.07);
  vec3 corpo = mix(fundo, meio, smoothstep(-1.5, 2.5, altura));
  // A parede da onda: base quase preta, topo fino e atravessado pela luz de trás.
  vec3 parede = mix(vec3(0.0004, 0.004, 0.012), vec3(0.002, 0.05, 0.068), smoothstep(0.3, 0.95, relativa));
  corpo = mix(corpo, parede, smoothstep(0.06, 0.3, relativa));
  float contraLuz = pow(clamp(dot(V, -LUZ) * 0.5 + 0.5, 0.0, 1.0), 2.0);
  corpo += vec3(0.01, 0.62, 0.55) * pow(relativa, 4.0) * (0.35 + 0.65 * contraLuz) * 0.7;
  corpo += vec3(0.01, 0.2, 0.2) * contraLuz * smoothstep(0.6, 3.5, altura) * (1.0 - smoothstep(0.0, 0.2, relativa)) * 0.35;

  // Mar calmo e cristalino: perto de nós a lua atravessa a água, e a sombra
  // de uma arraia gigante vem lá do oceano aberto, debaixo da lua, faz uma
  // curva larga e passa por baixo de quem olha.
  float calmaria = 1.0 - smoothstep(0.04, 0.26, uProgresso);
  float perto = exp(-dist * 0.024) * calmaria;
  corpo += vec3(0.0, 0.034, 0.042) * perto;
  float nado = fract((uTempo + 25.0) / 52.0);
  vec2 largada = vec2(0.0, 16.0) + normalize(LUZ.xz) * 310.0;
  vec2 curva = vec2(largada.x * 0.02 - 6.0, -70.0);
  vec2 saida = vec2(-12.0, 58.0);
  float falta = 1.0 - nado;
  vec2 ondeNada = falta * falta * largada + 2.0 * falta * nado * curva + nado * nado * saida;
  vec2 rumoDoNado = normalize(falta * (curva - largada) + nado * (saida - curva));
  vec2 arraia = vBase - ondeNada;
  float aoLongo = dot(arraia, rumoDoNado);
  float deLado = dot(arraia, vec2(-rumoDoNado.y, rumoDoNado.x));
  // As asas batem: vistas de cima, a envergadura encolhe e abre.
  float envergadura = 17.5 * (1.0 - 0.11 * (0.5 + 0.5 * sin(uTempo * 1.4)));
  // Vista rasante, de longe a sombra viraria um risco: quanto mais distante,
  // mais comprida ela é desenhada, e o desenho da arraia se lê do horizonte.
  float longe = length(vec3(ondeNada.x, 0.0, ondeNada.y) - cameraPosition);
  float comprimentoDaArraia = 36.0 * (1.0 + 2.6 * smoothstep(15.0, 120.0, longe));
  vec2 uvArraia = vec2(deLado / (2.0 * envergadura), aoLongo / comprimentoDaArraia) / 0.94 + 0.5;
  float dentroDaFoto = step(0.0, uvArraia.x) * step(uvArraia.x, 1.0) * step(0.0, uvArraia.y) * step(uvArraia.y, 1.0);
  float sombraArraia = texture2D(uArraia, uvArraia).r * dentroDaFoto * calmaria * exp(-dist * 0.005);
  corpo *= 1.0 - 0.55 * sombraArraia;
  // Estrias e faixas na parede: desenhadas em (x, altura), que não estica
  // quando a malha sobe; é o que dá escala e nitidez à onda vista de perto.
  float naParede = smoothstep(0.12, 0.4, relativa);
  float estrias = fbm(vec2(vBase.x * 1.3, altura * 0.07 - uTempo * 0.35));
  float faixas = fbm(vec2(vBase.x * 0.11 + 9.0, altura * 0.42 - uTempo * 0.9));
  corpo *= 1.0 + naParede * ((estrias - 0.5) * 0.65 + (faixas - 0.5) * 0.7);

  vec3 cor = mix(corpo, ceu(R), fresnel * (1.0 - smoothstep(0.15, 0.6, relativa) * 0.6));
  float brilho = max(dot(R, LUZ), 0.0);
  // Na parede da onda a lua está atrás: lá o reflexo quase some.
  float espelho = 1.0 - 0.88 * smoothstep(0.03, 0.3, perfilGigante(vBase));
  cor += vec3(0.8, 1.0, 0.97) * (pow(brilho, 420.0) * 4.0 + pow(brilho, 60.0) * 0.1) * espelho;
  // Mar digital. A superfície é uma página de código miúdo, que só se mostra
  // onde a lua acende a água, em manchas que vão e vêm. Células compridas em
  // profundidade compensam a vista rasante.
  float calmo = 1.0 - smoothstep(0.05, 0.3, relativa);
  float visivel = smoothstep(6.0, 10.0, dist) * (1.0 - smoothstep(130.0, 240.0, dist)) * calmo;
  // Malha de alta densidade: a célula dobra de largura (e quadruplica em
  // profundidade, por causa da vista rasante) cada vez que a distância dobra,
  // então a letra tem sempre o mesmo tamanho miúdo na tela, de perto ao longe.
  vec2 gxBase = dFdx(vBase);
  vec2 gyBase = dFdy(vBase);
  // Letra de 3 a 6,5 px de largura na tela, seja qual for a resolução.
  float anguloDaLetra = uGrao * 6.5;
  float nivelMar = log2(max(dist, 6.0) * anguloDaLetra / 0.02);
  float larguraMar = 0.02 * exp2(floor(nivelMar));
  vec2 celulaMar = vec2(larguraMar, -1.5 * larguraMar * larguraMar / (anguloDaLetra * 7.0));
  float texto = codigo(vBase / celulaMar, gxBase / celulaMar, gyBase / celulaMar);
  // Na troca de tamanho a malha some por um instante de distância, em vez de
  // sobrepor dois textos: fica um respiro fino entre uma faixa e outra.
  float naFaixa = fract(nivelMar);
  texto *= smoothstep(0.0, 0.07, naFaixa) * (1.0 - smoothstep(0.93, 1.0, naFaixa));
  float luar = pow(brilho, 9.0);
  float lampejo = clamp(pow(brilho, 120.0) * 3.0, 0.0, 1.0);
  float mancha = smoothstep(0.42, 0.7, fbm(vBase * 0.045 + vec2(uTempo * 0.05, -uTempo * 0.03)));

  // De tempos em tempos um pulso elétrico vem do fundo em direção a quem olha:
  // uma frente trêmula, em trechos, que acende o código por onde passa.
  float tremor = (ruido(vec2(vBase.x * 0.5, uTempo * 4.0)) - 0.5) * 1.6;
  float ciclo = uTempo / 8.0;
  float adiante = vBase.y - mix(-95.0, 24.0, fract(ciclo)) + tremor;
  float trecho = smoothstep(0.5, 0.72, ruido(vec2(vBase.x * 0.045 + floor(ciclo) * 9.7, 2.0)));
  float choque = (adiante > 0.0 ? exp(-adiante * adiante * 2.5) : exp(adiante * 0.3)) * trecho;
  float nervo = exp(-adiante * adiante * 40.0) * trecho;

  // No clique, um pulso só, enorme: sai de quem olha e varre o mar inteiro
  // até o horizonte, chamando a onda.
  float ligado = step(0.0, uPulso) * (1.0 - smoothstep(0.7, 1.0, uPulso));
  float alem = length(vBase - cameraPosition.xz) - uPulso * 620.0 + tremor * 2.0;
  float varredura = (alem < 0.0 ? exp(alem * 0.07) : exp(-alem * alem * 0.8)) * ligado;
  float nervoGrande = exp(-alem * alem * 6.0) * ligado;

  float malha = texto * visivel * (0.05 + 0.6 * luar * mancha + 0.4 * lampejo + 1.3 * choque + 1.7 * varredura);
  malha += (nervo * 0.45 + nervoGrande * 1.3 + varredura * 0.1) * calmo;
  cor += vec3(0.3, 1.0, 0.9) * malha * 0.55;

  // Na parede da onda o código escorre desde que ela nasce no horizonte. O
  // tamanho da célula acompanha a distância: a letra é sempre miúda na tela,
  // com a onda lá longe ou em cima de quem olha.
  vec2 pontoParede = vec2(vBase.x, altura);
  vec2 gxParede = dFdx(pontoParede);
  vec2 gyParede = dFdy(pontoParede);
  float nivelParede = log2(max(dist, 6.0) * uGrao * 9.0 / 0.02);
  float tamanho = 0.02 * exp2(floor(nivelParede));
  float chuva = chuvaNoNivel(pontoParede, tamanho, gxParede, gyParede);
  float trocaNaParede = smoothstep(0.55, 1.0, fract(nivelParede));
  if (trocaNaParede > 0.0) {
    chuva = mix(chuva, chuvaNoNivel(pontoParede, tamanho * 2.0, gxParede, gyParede), trocaNaParede);
  }
  float faixasDeCodigo = smoothstep(0.3, 0.62, fbm(vec2(vBase.x * 0.02, altura * 0.02 - uTempo * 0.05)));
  chuva *= (0.4 + 0.6 * faixasDeCodigo) * smoothstep(0.06, 0.22, relativa) * (1.0 - smoothstep(0.82, 0.97, relativa));
  cor += mix(vec3(0.2, 0.95, 0.85), vec3(0.85, 1.0, 0.98), smoothstep(0.5, 0.9, chuva)) * chuva * 0.9;

  // Por onde a arraia passa, o reflexo do céu e da lua escurece junto.
  cor *= 1.0 - 0.72 * sombraArraia;

  // Veios de espuma escorrendo pela parede e a crista quebrando no topo.
  float r = fbm(vBase * 0.35 + vec2(0.0, uTempo * 0.5));
  float veios = fbm(vec2(vBase.x * 0.6, altura * 0.045 - uTempo * 0.8));
  float veiosNaParede = smoothstep(0.58, 0.76, veios) * smoothstep(0.5, 0.98, relativa) * 0.11;
  float rasgo = fbm(vec2(vBase.x * 0.22, altura * 0.22 - uTempo * 0.6));
  float espumaCrista = smoothstep(0.9, 0.99, relativa + (rasgo - 0.5) * 0.14);
  // Na quebra a espuma passa a ser a da cortina; a da crista sai de cena.
  espumaCrista *= 1.0 - smoothstep(0.0, 0.4, quebraGigante());
  // De perto a espuma da crista precisa de trama, senão vira uma mancha.
  espumaCrista *= 0.5 + 0.5 * smoothstep(0.36, 0.62, fbm(vec2(vBase.x * 2.4, altura * 0.3 - uTempo * 1.2)));
  float espumaMar = smoothstep(0.78, 0.98, (1.0 - N.y) * 1.6 + (r - 0.5) * 0.4);
  espumaMar *= smoothstep(0.25, 0.9, uProgresso) * (1.0 - smoothstep(0.0004, 0.04, perfilGigante(vBase))) * 0.22;
  float espuma = clamp(espumaCrista + espumaMar + veiosNaParede, 0.0, 1.0);
  cor = mix(cor, vec3(0.78, 0.95, 0.94), espuma * 0.9);

  // Neblina até o horizonte, na cor do próprio céu, para a emenda sumir.
  vec3 rumo = normalize(vec3(vMundo.x - cameraPosition.x, 0.0, vMundo.z - cameraPosition.z));
  // Neblina leve: a onda precisa ser vista de muito longe, como um muro escuro.
  cor = mix(cor, ceu(rumo), (1.0 - exp(-dist * 0.0042)) * (1.0 - 0.6 * smoothstep(0.08, 0.45, relativa)));

  gl_FragColor = vec4(revela(cor), 1.0);
}
`

export const verticeCeu = /* glsl */ `
varying vec3 vDirecao;

void main() {
  vDirecao = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
}
`

export const fragmentoCeu = /* glsl */ `
precision highp float;
${comum}
varying vec3 vDirecao;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

${glifos}
void main() {
  vec3 dir = normalize(vDirecao);
  vec3 cor = ceu(dir);
  // Poucas estrelas, só no alto.
  vec2 celula = dir.xy * 300.0;
  float sorte = step(0.992, hash(floor(celula)));
  float ponto = smoothstep(0.32, 0.0, length(fract(celula) - 0.5));
  // As estrelas cintilam de leve, cada uma no seu ritmo.
  float semente = hash(floor(celula) + 7.0);
  float cintila = 0.7 + 0.3 * sin(uTempo * (1.2 + 3.0 * semente) + 40.0 * semente);
  float tamanho = 0.55 + 0.45 * semente;
  cor += vec3(0.75, 0.93, 1.0) * sorte * ponto * smoothstep(0.14, 0.5, dir.y) * 0.9 * tamanho * cintila;

  // De vez em quando um cometa risca o céu: um fio de luz fino e veloz, sem
  // halo — a cabeça é um ponto e a cauda afina e esfria até sumir.
  float volta = floor(uTempo / 19.0);
  float vida = fract(uTempo / 19.0) * 19.0 / 1.9;
  if (vida < 1.0) {
    float s1 = hash(vec2(volta, 1.7));
    float s2 = hash(vec2(volta, 9.2));
    // O risco cruza o meio do céu visível, ora para um lado, ora para o outro.
    float lado = step(0.5, hash(vec2(volta, 4.4))) * 2.0 - 1.0;
    vec3 partida = normalize(vec3(lado * mix(-0.5, -0.08, s1), mix(0.3, 0.42, s2), -1.0));
    vec3 chegada = normalize(partida + vec3(lado * mix(0.5, 0.75, s2), -0.17, 0.0));
    vec3 cabeca = normalize(mix(partida, chegada, vida));
    vec3 rumo = normalize(chegada - partida);
    vec3 d = dir - cabeca;
    float atras = dot(d, -rumo);
    float fora = length(d + rumo * atras);
    float brilho = smoothstep(0.0, 0.16, vida) * (1.0 - smoothstep(0.6, 1.0, vida));
    float comprimento = 0.06 + 0.42 * smoothstep(0.0, 0.3, vida);
    float ao = clamp(atras / comprimento, 0.0, 1.0);
    float largura = mix(0.002, 0.0006, ao);
    float fio = smoothstep(largura, 0.0, fora);
    float bruma = exp(-fora * fora / (largura * largura * 9.0)) * 0.16 * smoothstep(0.0, 0.02, atras);
    float cauda = step(0.0, atras) * pow(1.0 - ao, 1.25) * (fio + bruma);
    float nucleo = smoothstep(0.0032, 0.0, length(d)) + exp(-dot(d, d) / 0.000018) * 0.35;
    vec3 corDaCauda = mix(vec3(0.94, 1.0, 0.98), vec3(0.2, 0.8, 0.78), ao);
    cor += (corDaCauda * cauda + vec3(1.0, 1.0, 0.98) * nucleo * 1.2) * brilho;
    // O rastro é pó estelar de código: caracteres miúdos que cintilam num
    // cone que abre atrás da cabeça e se apaga.
    vec2 pPoeira = dir.xy * 150.0;
    float grao = hash(floor(pPoeira) + volta * 3.7);
    float cone = smoothstep(0.004 + 0.034 * ao, 0.0, fora) * step(0.0, atras);
    float cintilaPoeira = 0.55 + 0.45 * sin(uTempo * 9.0 + grao * 40.0);
    float poeira = glifo(pPoeira, uTempo * 2.0) * step(0.4, grao) * cone * pow(1.0 - ao, 1.3);
    cor += vec3(0.5, 1.0, 0.93) * poeira * cintilaPoeira * brilho * 0.85;
  }
  gl_FragColor = vec4(revela(cor), 1.0);
}
`

// A quebra: uma cortina de espuma e água que despenca do alto da tela, na
// hora em que a crista passa sobre a câmera. É desenhada por cima da cena.
export const verticeCortina = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const fragmentoCortina = /* glsl */ `
precision highp float;
${comum}
${ruido}
${glifos}
uniform float uProporcao;
varying vec2 vUv;

void main() {
  float q = quebraGigante();
  if (q <= 0.0) discard;

  vec2 p = vec2(vUv.x * uProporcao, vUv.y);
  // A textura cai com o tempo e com o scroll: mesmo parada, a água desce.
  float queda = uTempo * 1.3 + q * 2.4;

  // A frente desce acelerando, do alto até abaixo da tela. A borda depende
  // quase só de x: vira dedos de água de tamanhos diferentes, não um morro.
  float frente = mix(1.25, -0.7, pow(q, 1.15));
  float dedos = fbm(vec2(p.x * 3.2 + 2.0, queda * 0.25));
  float fiapos = fbm(vec2(p.x * 15.0, p.y * 1.1 + queda * 0.8));
  // Elevar o ruído afina os picos: a água escorre em dedos que apontam para baixo.
  float escorre = pow(clamp(dedos * 1.3, 0.0, 1.0), 2.4);
  float fiapo = pow(clamp(fiapos * 1.3, 0.0, 1.0), 2.0);
  float borda = vUv.y + (escorre - 0.3) * 0.75 + (fiapo - 0.4) * 0.32;
  float atras = borda - frente;
  float cobre = smoothstep(0.0, 0.025, atras);

  // Espuma rasgada em fios pela água que cai: mais fechada perto da frente,
  // abrindo para a água escura mais acima.
  float fios = fbm(vec2(p.x * 24.0, p.y * 1.5 + queda * 2.2));
  float rasgos = 1.0 - abs(fbm(vec2(p.x * 5.0, p.y * 2.0 + queda * 1.3)) * 2.0 - 1.0);
  float densidade = 1.0 - smoothstep(0.04, 0.8, atras);
  float espuma = smoothstep(0.47, 0.63, rasgos * 0.5 + fios * 0.55 + densidade * 0.17 - 0.2);
  espuma *= 0.25 + 0.75 * densidade;

  vec3 agua = mix(vec3(0.004, 0.075, 0.095), vec3(0.0004, 0.004, 0.012), smoothstep(0.12, 0.9, atras));
  // Água fina perto da borda: a luz da lua atravessa.
  agua += vec3(0.008, 0.3, 0.28) * (1.0 - smoothstep(0.0, 0.4, atras)) * (0.4 + 0.6 * fios);
  vec3 branco = vec3(0.82, 0.96, 0.95);
  vec3 cor = mix(agua, branco, espuma);

  // A água que quebra também é código: colunas de caracteres caem com ela,
  // claras sobre a água escura e como tinta sobre a espuma.
  vec2 pCodigo = vec2(p.x * 46.0, vUv.y * 28.0);
  float sorteCodigo = hash(vec2(floor(pCodigo.x), 6.2));
  float desceCodigo = uTempo * (3.0 + 4.0 * sorteCodigo) + q * 46.0;
  float faseCodigo = fract((floor(pCodigo.y) + desceCodigo) / (9.0 + 12.0 * hash(vec2(floor(pCodigo.x), 2.7))) + sorteCodigo * 5.0);
  float letras = glifo(pCodigo, uTempo * 0.9) * (pow(1.0 - faseCodigo, 3.0) * 0.75 + smoothstep(0.05, 0.0, faseCodigo));
  cor += vec3(0.25, 1.0, 0.9) * letras * 0.6 * (1.0 - espuma);
  cor = mix(cor, vec3(0.02, 0.3, 0.33), clamp(letras, 0.0, 1.0) * espuma * 0.7);

  // Respingos à frente da água: riscos irregulares, em cachos.
  float grao = ruido(vec2(p.x * 95.0, p.y * 26.0 + queda * 11.0));
  float cacho = ruido(vec2(p.x * 9.0 + 3.0, p.y * 5.0 + queda * 3.0));
  float gota = smoothstep(0.8, 0.9, grao) * smoothstep(0.45, 0.7, cacho);
  float faixa = smoothstep(-0.26, -0.02, atras) * (1.0 - cobre);
  cor = mix(branco, cor, cobre);

  gl_FragColor = vec4(revela(cor), max(cobre, gota * faixa * 0.8));
}
`
