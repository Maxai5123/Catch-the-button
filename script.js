const targetButton = document.getElementById('target')
const scoreElement = document.getElementById('score')
let score = 0

function moveButton() {
    const coordinateX = Math.random() * (innerWidth - 100);
    const coordinateY = Math.random() * (innerHeight - 100);
    targetButton.style.left = coordinateX + 'px';
    targetButton.style.top = coordinateY + 'px';
}

targetButton.addEventListener('click', function() {
    moveButton()
    score++
    scoreElement.textContent = score
})
