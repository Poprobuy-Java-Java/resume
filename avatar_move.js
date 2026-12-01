const frames = [
  '../src/pic/avatar/Frame0.png',  // 1 - покой
  '../src/pic/avatar/Frame1.png',  // 2
  '../src/pic/avatar/Frame2.png',  // 3
  '../src/pic/avatar/Frame3.png',  // 4
  '../src/pic/avatar/Frame4.png',  // 5
  '../src/pic/avatar/Frame5.png',  // 6
  '../src/pic/avatar/Frame6.png',  // 7
  '../src/pic/avatar/Frame7.png',  // 8
  '../src/pic/avatar/Frame8.png',  // 9
  '../src/pic/avatar/Frame9.png', // 10 - максимальное действие
  '../src/pic/avatar/Frame10.png', // 10 - максимальное действие
];

const img = document.getElementById('character');
let currentFrame = 0;
let isPlaying = false;
let isForward = true;
let timer = null;

function playAnimationForward() {
  // Если уже играет или уже на последнем кадре — ничего не делаем
  if (isPlaying) return;
  if (currentFrame === frames.length - 1) {
    // Уже на последнем кадре — ничего не делаем
    return;
  }
  
  isPlaying = true;
  isForward = true;
  
  function step() {
    img.src = frames[currentFrame];
    currentFrame++;
    
    if (currentFrame === frames.length) {
      // Дошагали до последнего
      currentFrame = frames.length - 1;
      img.src = frames[currentFrame];
      isPlaying = false;
      return;
    }
    
    timer = setTimeout(step, 1000 / 24);
  }
  
  step();
}

function playAnimationBackward() {
  // Если уже играет или уже на первом кадре — ничего не делаем
  if (isPlaying) return;
  if (currentFrame === 0) {
    // Уже на первом кадре — ничего не делаем
    return;
  }
  
  isPlaying = true;
  isForward = false;
  
  function step() {
    img.src = frames[currentFrame];
    currentFrame--;
    
    if (currentFrame === -1) {
      // Дошагали до первого
      currentFrame = 0;
      img.src = frames[currentFrame];
      isPlaying = false;
      return;
    }
    
    timer = setTimeout(step, 1000 / 24);
  }
  
  step();
}

// ===== НАВЕДЕНИЕ МЫШИ =====
const element = document.getElementById('clickMe');

// Когда мышь НАВЕЛА — анимация вперед
element.addEventListener('mouseenter', function() {
  playAnimationForward();
});

// Когда мышь УБРАЛИ — анимация назад
element.addEventListener('mouseleave', function() {
  playAnimationBackward();
});

// Показываем первый кадр при загрузке
img.src = frames[0];