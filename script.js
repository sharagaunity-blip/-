const viewer = document.getElementById('viewer');
const rotateButton = document.getElementById('rotate');
const resetButton = document.getElementById('reset');

// Включение и отключение автоматического вращения
rotateButton.addEventListener('click', () => {
  viewer.autoRotate = !viewer.autoRotate;
  rotateButton.textContent = viewer.autoRotate ? 'Выключить вращение' : 'Включить вращение';
});

// Возврат камеры в исходное положение
resetButton.addEventListener('click', () => {
  viewer.cameraOrbit = '30deg 70deg auto';
  viewer.fieldOfView = 'auto';
  viewer.resetTurntableRotation();
});
