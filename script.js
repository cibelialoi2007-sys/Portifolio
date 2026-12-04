const frases = [
  "sou desenvolvedora FrontEnd!",
  "e desenvolvedora UI/UX."
];

const elemento = document.getElementById("texto");

const velocidadeDigitacao = 90;
const velocidadeApagar = 50;
const pausaAoTerminar = 1500;
const pausaEntreFrases = 400;

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function iniciarAnimacao() {
  let indiceFrase = 0;

  while (true) {
    const fraseAtual = frases[indiceFrase];

    for (let i = 1; i <= fraseAtual.length; i++) {
      elemento.textContent = fraseAtual.slice(0, i);
      await esperar(velocidadeDigitacao);
    }

    await esperar(pausaAoTerminar);

    for (let i = fraseAtual.length; i >= 0; i--) {
      elemento.textContent = fraseAtual.slice(0, i);
      await esperar(velocidadeApagar);
    }

    await esperar(pausaEntreFrases);

    indiceFrase = (indiceFrase + 1) % frases.length;
  }
}

iniciarAnimacao();

const imagemFlutuante = document.querySelector(".flutuar");

if (imagemFlutuante) {
  imagemFlutuante.animate(
    [
      { transform: "translateY(0px)" },
      { transform: "translateY(15px)" },
      { transform: "translateY(0px)" }
    ],
    {
      duration: 3000, // 3 segundos por ciclo completo (3000 ms)
      iterations: Infinity, // Repete para sempre
      easing: "ease-in-out" // Movimento suave nas pontas
    }
  );
}