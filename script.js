function iniciarJornada() {
  let nome = prompt("Digite seu nome:");
  let cosmo = +prompt("Digite seu Cosmo inicial:");

  let sacrificio = confirm("Deseja sacrificar um sentido?");

  if (sacrificio) {
    cosmo *= 2;
  }

  let casas = [50, 80, 100, 120, 150, 200, 180, 220, 250, 300, 350, 400];

  for (let i = 0; i < casas.length; i++) {
    cosmo -= casas[i];
  }

  let statusVida = cosmo > 0 ? "Vivo" : "Morto";

  if (cosmo >= 1000 && statusVida === "Vivo") {
    document.getElementById("resultado").innerHTML =
      `Parabéns, ${nome}, você salvou Athena com ${cosmo} de cosmo restante!`;
  } else {
    document.getElementById("resultado").innerHTML =
      `${nome}, você falhou... Cosmo final: ${cosmo}`;
  }
}