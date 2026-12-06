/**
 * GLSL da água das abas. Um triângulo cobre a ampola inteira e o fragmento
 * desenha o líquido: a pílula da aba aberta, a superfície que balança (modos da
 * física em src/utils/fisicaDaAgua.ts), cáusticas de luz no fundo, o menisco
 * brilhando na superfície, bolhas subindo e o reflexo do vidro.
 * As cores são as do mar da home: do abismo à onda.
 */
export const verticeAgua = /* glsl */ `#version 300 es
void main() {
  // Triângulo que cobre a tela toda, sem buffer de vértices.
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`

export const fragmentoAgua = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uTela;      // tamanho do canvas em px de tela (com densidade)
uniform float uDensidade; // px de tela por px CSS
uniform vec4 uCorpo;     // esquerda, direita, topo, base (px CSS)
uniform vec3 uModos;     // amplitude (px) dos três modos da superfície
uniform float uTempo;
uniform float uCalma;    // 0 = mar mexendo; 1 = "reduzir movimento" (sem ondinhas)
uniform float uVivo;     // 1 = botão: mar claro do topo ao fundo (sem fundo escuro)
uniform float uNivel;    // px do topo da pílula até a superfície em repouso (negativo = cheia)

out vec4 cor;

const float PI = 3.14159265;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

float pilula(vec2 p, vec2 centro, vec2 meia, float raio) {
  vec2 q = abs(p - centro) - meia + raio;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - raio;
}

// Cáusticas: a luz que atravessa a superfície e dança no fundo.
float causticas(vec2 p, float t) {
  vec2 q = mod(p, 6.2831) - 250.0;
  vec2 i = q;
  float c = 1.0;
  const float intensidade = 0.0055;
  for (int n = 0; n < 4; n++) {
    float tn = t * (1.0 - 3.5 / float(n + 1));
    i = q + vec2(cos(tn - i.x) + sin(tn + i.y), sin(tn - i.y) + cos(tn + i.x));
    c += 1.0 / length(vec2(q.x / (sin(i.x + tn) / intensidade), q.y / (cos(i.y + tn) / intensidade)));
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y - gl_FragCoord.y) / uDensidade;
  float esq = uCorpo.x, dir = uCorpo.y, topo = uCorpo.z, base = uCorpo.w;
  float largura = max(dir - esq, 1.0);
  float altura = max(base - topo, 1.0);
  vec2 meia = vec2(largura, altura) * 0.5;
  float raio = min(meia.x, meia.y);
  float d = pilula(p, vec2(esq, topo) + meia, meia, raio);
  float dentro = clamp(0.5 - d, 0.0, 1.0);
  if (dentro <= 0.0) { cor = vec4(0.0); return; }

  float t = uTempo;
  float u = clamp((p.x - esq) / largura, 0.0, 1.0);

  // Superfície: nível + modos de um tanque + ondinhas que nunca param.
  // Cheia até a borda (uNivel < 0): parada, a água ocupa a pílula inteira; ao
  // balançar, os modos da superfície abrem espaço de ar. Com uNivel maior, sobra
  // vidro vazio em cima (botão secundário).
  float nivel = topo + uNivel;
  float modos = uModos.x * cos(PI * u) + uModos.y * cos(2.0 * PI * u) + uModos.z * cos(3.0 * PI * u);
  float ondinhas = (1.0 - uCalma) * (
    1.0 * sin(p.x * 0.07 + t * 1.6) +
    0.55 * sin(p.x * 0.17 - t * 2.3 + 1.3) +
    0.28 * sin(p.x * 0.37 + t * 3.6 + 0.4));
  // Menisco: rente ao vidro a água sobe um pouco (tensão superficial).
  float parede = min(p.x - esq, dir - p.x);
  float menisco = 3.2 * exp(-parede / 3.5);
  float superficie = nivel + modos + ondinhas - menisco;
  float dy = p.y - superficie;
  float agua = clamp(dy + 0.5, 0.0, 1.0);
  float prof = clamp(dy / max(base - superficie, 1.0), 0.0, 1.0);

  // Corpo da água: claro logo abaixo da superfície, abismo no fundo.
  vec3 raso = vec3(0.07, 0.52, 0.55);
  vec3 meio = vec3(0.03, 0.27, 0.34);
  vec3 fundo = vec3(0.01, 0.09, 0.15);
  vec3 c = mix(raso, meio, smoothstep(0.0, 0.45, prof));
  c = mix(c, fundo, smoothstep(0.35, 1.0, prof));
  // Botões: a pílula inteira cheia de mar vivo, sem o abismo no fundo, para
  // nunca parecer pouca água. Letra branca continua legível (contraste AA).
  vec3 cheio = mix(vec3(0.13, 0.62, 0.64), vec3(0.05, 0.43, 0.5), smoothstep(0.0, 0.55, prof));
  cheio = mix(cheio, vec3(0.04, 0.34, 0.43), smoothstep(0.5, 1.0, prof));
  c = mix(c, cheio, uVivo);

  // Luz que entra pela superfície e dança no fundo.
  float luz = causticas(p * 0.028 + vec2(t * 0.04, 0.0), t * 0.45 + 23.0);
  c += vec3(0.25, 0.94, 0.87) * luz * 0.38 * (1.0 - prof * 0.55) * (1.0 - uCalma * 0.6);
  // Brilho logo abaixo da superfície (a luz espalhada nos primeiros milímetros).
  c += vec3(0.16, 0.85, 0.8) * exp(-max(dy, 0.0) / 4.5) * 0.45;

  // Bolhas pequenas subindo devagar, cada uma na sua coluna.
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float x = esq + largura * (0.12 + 0.76 * hash(fi + 3.1));
    float vel = 7.0 + 9.0 * hash(fi + 8.7);
    float y = base - 3.0 - mod(t * vel + hash(fi) * 60.0, altura * 0.9);
    x += sin(t * 1.3 + fi * 2.0) * 1.2;
    float r = 0.9 + 0.9 * hash(fi + 1.7);
    float dist = length(p - vec2(x, y));
    float anel = smoothstep(r + 0.7, r, dist) * (0.45 + 0.55 * smoothstep(r - 0.9, r, dist));
    c += vec3(0.75, 1.0, 0.98) * anel * 0.55 * step(superficie + 2.5, y) * (1.0 - uCalma);
  }

  // Parede de vidro: a água escurece rente à borda e acende num fio fino.
  float borda = smoothstep(-8.0, 0.0, d);
  c *= 1.0 - borda * 0.45;
  c += vec3(0.4, 1.0, 0.94) * smoothstep(-2.2, -0.2, d) * 0.22;

  // Menisco: a linha da superfície brilha, com um fio de espuma.
  float linha = exp(-pow(dy / 0.9, 2.0));
  c += vec3(0.85, 1.0, 0.98) * linha * 0.9;

  // Ar dentro da pílula, acima da água: vidro quase transparente.
  // Ar dentro da pílula, acima da água: vidro claro, mais vivo perto da superfície.
  vec3 ar = vec3(0.55, 0.95, 0.92);
  float alfaAr = 0.035 + 0.05 * exp(min(dy, 0.0) / 3.0);
  vec3 cfinal = mix(ar, c, agua);
  float alfa = mix(alfaAr, 0.97, agua) + linha * 0.45;

  // Reflexo do vidro no alto da pílula, por cima de tudo.
  float reflexo = exp(-pow((p.y - (topo + 2.6)) / 1.4, 2.0))
    * smoothstep(esq + raio * 0.55, esq + raio * 1.5, p.x)
    * smoothstep(dir - raio * 0.55, dir - raio * 1.5, p.x);
  cfinal = mix(cfinal, vec3(1.0), reflexo * 0.55);
  alfa = clamp(alfa + reflexo * 0.4, 0.0, 1.0) * dentro;

  cor = vec4(cfinal * alfa, alfa);
}
`
