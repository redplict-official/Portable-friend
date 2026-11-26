const gameButtonImg = document.getElementById('gameButtonImg');
const gameButtonAllImg = ['assets/img/good.svg', 'assets/img/bad.svg'];
let gameButtonImgNum = 0;

window.addEventListener('devicemotion', (e) => {
  if (Math.abs(e.acceleration.x) > 15) {
    gameButtonImgNum = 1;
    gameButtonImg.src = gameButtonAllImg[gameButtonImgNum];

    setTimeout(() => {
      gameButtonImgNum = 0;
      gameButtonImg.src = gameButtonAllImg[gameButtonImgNum];
    }, 5000);
  }
});
