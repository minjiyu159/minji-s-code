// --- 전역 변수 설정 ---
let eyeBlinkRatio = 0; // 눈 깜빡임 애니메이션
let isKeySurprised = false; // 키보드 눌림 상태

// 머리카락 색상 변화
let hairColor1; // (고동색)
let hairColor2; // (검정색)

function setup() {
  createCanvas(600, 400); 
  
  // 모든 도형의 테두리 두께를 얇게
  strokeWeight(1);
  stroke(50); 
  
  // 머리카락 색상 초기화
  hairColor1 = color(100, 50, 0); // 고동색
  hairColor2 = color(0, 0, 0);     // 검정색
  
  saveGif('my_caricature_animation', 10); 
}

function draw() {
 
  background(255, 255, 240); 
  
  // 애니메이션
  
  // A. 애니메이션: 눈 깜빡임
  eyeBlinkRatio = sin(frameCount * 0.05); 
  
  // B. 키보드: 표정 변화
  isKeySurprised = keyIsPressed; 

  // C. 머리카락 색상 변화
  let colorLerpFactor = map(sin(frameCount * 0.0125), -1, 1, 0, 1);
  let currentHairColor = lerpColor(hairColor1, hairColor2, colorLerpFactor);
  
  // 3. 캐릭터 그리기
  push();
  
  // 캐릭터의 중심이 마우스의 X, Y 좌표 따라가게
  translate(mouseX, mouseY);
  
  // 캐릭터 그리는 함수 호출
  drawCharacter(eyeBlinkRatio, isKeySurprised, currentHairColor);
  pop();
}



function drawCharacter(blinkRatio, isSurprised, currentHairC) {
  // --- 색상 및 고정 설정 ---
  let faceColor = color(255, 224, 189);
  let earColor = color(150, 75, 0); 
  let innerEarColor = color(255, 192, 203, 150);
  let eyeWhite = color(255);
  let pupilColor = color(0);
  let irisColor = color(50, 100, 200);
  let eyeHighlightColor = color(255, 255, 255, 200);
  let blushColor = color(255, 192, 203, 180);
  let noseColor = color(255, 153, 170);

  
  // --- 1. 얼굴 형태 (타원) ---
  fill(faceColor);
  stroke(50);
  strokeWeight(1);
  ellipse(0, 0, 210, 210);
  
  // --- 귀 그리기 ---
  fill(faceColor);
  ellipse(-130, 20, 40, 70); 
  ellipse(130, 20, 40, 70); 
  
  // --- 머리카락 스타일 (옆머리 및 중앙) ---
  fill(currentHairC);
  // 왼쪽 옆 머리 
  beginShape();
  vertex(-115, -30); 
  bezierVertex(-145, 20, -135, 120, -95, 170); 
  vertex(-95, -30); 
  endShape(CLOSE);

  // 오른쪽 옆 머리 
  beginShape();
  vertex(115, -30); 
  bezierVertex(145, 20, 135, 120, 95, 170); 
  vertex(95, -30); 
  endShape(CLOSE);
  
  // 중앙머리
  arc(0, -30, 230, 230, PI, TWO_PI);
  
  // 중앙 가르마
  fill(faceColor);
  triangle(-10, -30, 10, -30, 0, -80); 
  
  // --- 2. 고양이 귀 ---
  noStroke();
  
  // A. 왼쪽 귀
  fill(earColor);
  triangle(-130, -120, -50, -130, -100, -80); 
  fill(innerEarColor);
  triangle(-120, -115, -60, -125, -100, -100);

  // B. 오른쪽 귀
  fill(earColor);
  triangle(130, -120, 50, -130, 100, -80); 
  fill(innerEarColor);
  triangle(120, -115, 60, -125, 100, -100);
  
  // --- 4. 눈 (애니메이션 적용) ---
  let eyeCurrentHeight = map(blinkRatio, -1, 1, 5, 35);
  let isEyeOpen = eyeCurrentHeight > 10;
  
  stroke(50);
  strokeWeight(1);

  // 왼쪽 눈
  fill(eyeWhite);
  ellipse(-50, -10, 50, eyeCurrentHeight); 
  if (isEyeOpen) {
    fill(irisColor); 
    ellipse(-50, -10, 30, 30); 
    fill(pupilColor);
    ellipse(-50, -10, 15, 20); 
    noStroke();
    fill(eyeHighlightColor); 
    ellipse(-60, -20, 8, 8); 
    ellipse(-40, -5, 4, 4); 
  }

  // 오른쪽 눈
  stroke(50);
  fill(eyeWhite);
  ellipse(50, -10, 50, eyeCurrentHeight); 
  if (isEyeOpen) {
    fill(irisColor); 
    ellipse(50, -10, 30, 30); 
    fill(pupilColor);
    ellipse(50, -10, 15, 20); 
    noStroke();
    fill(eyeHighlightColor);
    ellipse(40, -20, 8, 8);
    ellipse(60, -5, 4, 4); 
  }

  // 볼 터치
  noStroke();
  fill(blushColor);
  ellipse(-80, 25, 60, 40); 
  ellipse(80, 25, 60, 40); 

  // --- 코 ---
  stroke(50);
  strokeWeight(2);
  point(0, 35); 

  // --- 고양이 코 ---
  fill(noseColor);
  noStroke();
  triangle(0, 30, -10, 20, 10, 20); 
  
  // --- 입 (인터랙션) ---
  if (isSurprised) {
    fill(255, 100, 150);
    stroke(180, 50, 50);
    strokeWeight(2);
    ellipse(0, 50, 80, 60); 
  } else {
    stroke(50);
    strokeWeight(3);
    noFill(); 
    arc(-10, 35, 20, 15, 0, PI); 
    arc(10, 35, 20, 15, 0, PI);
  }
}