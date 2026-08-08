const rectangle = document.createElement('div');
rectangle.style.width = '800px';
rectangle.style.height = '500px';
rectangle.style.backgroundColor = 'grey';
rectangle.style.position = 'absolute';
document.body.appendChild(rectangle);
let positionX = 3;
let positionY = 3;
let speed = 3;
document.addEventListener('keydown', (event) => {
  if (event.key === 'a' || event.key === 'A') {
    positionX -= speed;
    rectangle.style.left = positionX + 'px';
  } else if (event.key === 'd' || event.key === 'D') {
    positionX += speed;
    rectangle.style.left = positionX + 'px';
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'A') {
    positionX -= speed;
    rectangle.style.left = positionX + 'px';
  } else if (event.key === 'ArrowRight' || event.key === 'D') {
    positionX += speed;
    rectangle.style.left = positionX + 'px';
  }
});

