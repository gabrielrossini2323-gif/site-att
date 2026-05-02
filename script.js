
const vegeta = document.querySelector('.vegeta');

// Ouve o movimento do mouse na página inteira
document.addEventListener('mousemove', (e) => {
    // Pega a posição X e Y do mouse
    const x = e.clientX;
    const y = e.clientY;

    // Move o Vegeta para onde o mouse está
    // Tiramos 75px (metade da largura dele) para ele ficar centralizado no cursor
    vegeta.style.left = (x - 75) + 'px';
    vegeta.style.top = (y - 75) + 'px';

    // Dica: Se quiser que ele vire para o lado que o mouse está indo:
    if (x < window.innerWidth / 2) {
        vegeta.style.transform = "scaleX(-1)"; // Vira para a esquerda
    } else {
        vegeta.style.transform = "scaleX(1)";  // Vira para a direita
    }
});
