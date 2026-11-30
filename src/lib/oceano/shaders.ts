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

export const fragmentoMar = /* glsl */ `
precision highp float;
${comum}
${ruido}
varying vec2 vBase;
varying vec3 vMundo;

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
  // de uma arraia gigante passa por baixo, vindo do fundo em direção a quem olha.
  float calmaria = 1.0 - smoothstep(0.04, 0.26, uProgresso);
  float perto = exp(-dist * 0.024) * calmaria;
  corpo += vec3(0.0, 0.034, 0.042) * perto;
  float nado = fract((uTempo + 30.0) / 58.0);
  vec2 arraia = vBase - vec2(-8.0 + 7.0 * sin(uTempo * 0.11), mix(-110.0, 34.0, nado));
  float envergadura = 11.5 * (1.0 - 0.1 * (0.5 + 0.5 * sin(uTempo * 1.5)));
  float k = abs(arraia.x) / envergadura;
  float eixo = arraia.y - 3.2 * k * k;
  float dentro = 1.0 - (k + abs(eixo) / (eixo > 0.0 ? 4.2 : 6.2));
  float manto = smoothstep(0.0, 0.2, dentro);
  float rabo = smoothstep(0.32, 0.0, abs(arraia.x)) * smoothstep(-19.0, -14.0, arraia.y) * step(arraia.y, -4.5);
  float sombraArraia = max(manto, rabo * 0.85) * calmaria * exp(-dist * 0.012);
  corpo *= 1.0 - 0.82 * sombraArraia;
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

void main() {
  vec3 dir = normalize(vDirecao);
  vec3 cor = ceu(dir);
  // Poucas estrelas, só no alto.
  vec2 celula = dir.xy * 300.0;
  float sorte = step(0.994, hash(floor(celula)));
  float ponto = smoothstep(0.32, 0.0, length(fract(celula) - 0.5));
  // Cada estrela cintila no seu próprio ritmo.
  float semente = hash(floor(celula) + 7.0);
  float cintila = 0.55 + 0.45 * sin(uTempo * (1.2 + 3.0 * semente) + 40.0 * semente);
  cor += vec3(0.7, 0.9, 1.0) * sorte * ponto * smoothstep(0.2, 0.65, dir.y) * 0.6 * cintila;

  // Uma estrela maior, que pisca devagar, do lado oposto ao da lua.
  vec3 guia = normalize(vec3(-LUZ.x * 0.85, 0.3, -1.0));
  float brilhoGuia = max(dot(dir, guia), 0.0);
  float pisca = 0.5 + 0.5 * sin(uTempo * 1.7);
  cor += vec3(0.75, 0.95, 1.0) * (pow(brilhoGuia, 60000.0) * 2.2 + pow(brilhoGuia, 4000.0) * 0.12) * (0.35 + 0.65 * pisca);

  // De vez em quando um cometa rasga o céu: cabeça brilhante e cauda que some.
  float volta = floor(uTempo / 13.0);
  float vida = fract(uTempo / 13.0) * 13.0 / 1.7;
  if (vida < 1.0) {
    float s1 = hash(vec2(volta, 1.7));
    float s2 = hash(vec2(volta, 9.2));
    vec3 partida = normalize(vec3(mix(-0.85, 0.35, s1), mix(0.5, 0.78, s2), -1.0));
    vec3 chegada = normalize(partida + vec3(mix(0.45, 0.8, s2), -0.36, 0.0));
    vec3 cabeca = normalize(mix(partida, chegada, vida));
    vec3 rumo = normalize(chegada - partida);
    vec3 d = dir - cabeca;
    float atras = dot(d, -rumo);
    float fora = length(d + rumo * atras);
    float cauda = step(0.0, atras) * smoothstep(0.42, 0.0, atras) * smoothstep(0.0045, 0.0, fora);
    float nucleo = smoothstep(0.007, 0.0, length(d));
    cor += vec3(0.8, 1.0, 0.97) * (cauda * 0.9 + nucleo * 1.6) * sin(vida * PI);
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

  // Respingos à frente da água: riscos irregulares, em cachos.
  float grao = ruido(vec2(p.x * 95.0, p.y * 26.0 + queda * 11.0));
  float cacho = ruido(vec2(p.x * 9.0 + 3.0, p.y * 5.0 + queda * 3.0));
  float gota = smoothstep(0.8, 0.9, grao) * smoothstep(0.45, 0.7, cacho);
  float faixa = smoothstep(-0.26, -0.02, atras) * (1.0 - cobre);
  cor = mix(branco, cor, cobre);

  gl_FragColor = vec4(revela(cor), max(cobre, gota * faixa * 0.8));
}
`
