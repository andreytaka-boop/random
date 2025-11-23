const fastify = require("fastify")();

const frases = [
  "A chama nunca se apaga — Genryūsai Yamamoto.",
  "A verdadeira força nasce da determinação — Urahara Kisuke.",
  "A sombra protege aqueles que sabem comandá-la.",
  "O mar azul guarda segredos profundos — Blue Sea AI.",
  "O destino é moldado pelas escolhas, não pelo acaso.",
  "Mesmo na escuridão, uma única chama pode iluminar tudo."
];

fastify.get("/frase", (request, reply) => {
  const aleatoria = frases[Math.floor(Math.random() * frases.length)];
  reply.send({ frase: aleatoria });
});

fastify.listen({ port: PORT, host:HOST }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log("Servidor rodando em:", address);
});