let bubbleY = [200, 180, 150, 150, 130]; // 기포의 위치
let seaweedOffset = []; // 해초 흔들림

function setup() {
  createCanvas(600, 400);
  noStroke();
  colorMode(HSB, 360, 100, 100); 
  
   // 용량 다이어트 설정
  pixelDensity(1); 
  frameRate(22);

     saveGif('mySketch', 10); 

  for (let i = 0; i < 5; i++) {
    seaweedOffset.push(random(100));
  }
}

function draw() {
  // 기본 애니메이션
  let time = frameCount * 0.05; 
  let currentHue = (frameCount * 2) % 360;
  
  let pulse = (sin(time) + 1) / 2; 

  // 바닷속 배경
  background(220, 100, 20);

  //  물고기 애니메이션 (움직임, 색상 변화, 크기 변화)
  
  // 물고기 1 (주황색)
  let fish1X = 200 + sin(time * 1.5) * 100;
  let fish1ColorHue = (currentHue + 30) % 360; 

  fill(fish1ColorHue, 100, 100); 
  ellipse(fish1X, 100, 80, 50);
  triangle(fish1X + 40, 100, fish1X + 80, 80, fish1X + 80, 120);

  // 물고기 2 (노란색)
  let fish2Y = 250 + cos(time * 0.8) * 50; 
  let fish2Size = map(pulse, 0.0, 1.0, 50, 70); 

  fill(60, 100, 100); // 노란색 (HSB)
  ellipse(400, fish2Y, fish2Size, fish2Size * 0.67);
  triangle(400 + fish2Size * 0.5, fish2Y, 400 + fish2Size * 0.9, fish2Y - fish2Size * 0.3, 400 + fish2Size * 0.9, fish2Y + fish2Size * 0.3);

  // 물고기 3 (분홍색)
  let fish3X = 50 + cos(time * 2) * 40; 
  let fish3Y = 200 + sin(time) * 80; 

  let colorA = color(330, 90, 100); // Hot Pink
  let colorB = color(180, 70, 100); // Light Blue
  let lerpedColor = lerpColor(colorA, colorB, pulse);

  fill(lerpedColor);
  ellipse(fish3X, fish3Y, 70, 45);
  triangle(fish3X + 35, fish3Y, fish3X + 65, fish3Y - 20, fish3X + 65, fish3Y + 20);

  //  해초 애니메이션 (흔들림)
  
  fill(120, 70, 70); 
  rect(100 + sin(time + seaweedOffset[0]) * 5, 300, 20, 150); 
  rect(150 + cos(time + seaweedOffset[1]) * 8, 280, 20, 120); 
  rect(400 + sin(time + seaweedOffset[2]) * 4, 320, 20, 80);
  rect(300 + cos(time + seaweedOffset[3]) * 6, 300, 30, 150);
  rect(350 + sin(time + seaweedOffset[4]) * 7, 260, 20, 170);

  
  // 기포 애니메이션 (상승)
  
  fill(0, 0, 100, 30); 
  
  let bubbleSpeed = [1, 1.5, 0.8, 1.2, 0.7]; // 기포 속도
  let bubbleX = [450, 470, 440, 180, 160]; // 기포 위치

  for (let i = 0; i < bubbleY.length; i++) {
    bubbleY[i] = (bubbleY[i] - bubbleSpeed[i] + height) % height;
    

    if (i === 0) ellipse(bubbleX[i], bubbleY[i], 15, 15);
    if (i === 1) ellipse(bubbleX[i], bubbleY[i], 10, 10);
    if (i === 2) ellipse(bubbleX[i], bubbleY[i], 8, 8);
    if (i === 3) ellipse(bubbleX[i], bubbleY[i], 12, 12);
    if (i === 4) ellipse(bubbleX[i], bubbleY[i], 9, 9);
  }
  
}