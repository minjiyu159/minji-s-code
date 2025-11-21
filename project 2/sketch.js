function setup() {
  createCanvas(600, 400); // 600x400 픽셀
  background(110); // 밝은 회색 배경

  // 모든 도형의 테두리 두께를 얇게 설정
  strokeWeight(1);
  stroke(50); // 어두운 테두리

  
  // --- 1. 얼굴 형태 (타원) ---
  let faceColor = color(255, 224, 189); // 밝은 살구색
  fill(faceColor);
  ellipse(300, 180, 210, 210); // 얼굴 전체 (중심: 300, 200)
  
  
   // --- 귀 그리기 ---
  // 왼쪽 귀 (얼굴 왼쪽 옆에 위치)
  ellipse(170, 200, 40, 70); // (중심 X, 중심 Y, 너비, 높이)

  // 오른쪽 귀 (얼굴 오른쪽 옆에 위치)
  ellipse(430, 200, 40, 70);



// --- 머리카락 스타일 (곡선 옆 머리카락) ---
  let hairColor = color(150, 100, 50); // 갈색 머리
  fill(hairColor);
// --- 왼쪽 옆 머리 (총 10px 오른쪽으로 이동) ---
beginShape();
vertex(185, 150); // 시작점: 180 + 5 = 185
bezierVertex(155, 200, // 제어점 1 X: 150 + 5 = 155
             165, 300, // 제어점 2 X: 160 + 5 = 165
             205, 350); // 끝점 X: 200 + 5 = 205
vertex(205, 150); // 안쪽 라인 X: 200 + 5 = 205
endShape(CLOSE);

// --- 오른쪽 옆 머리 (총 10px 왼쪽으로 이동) ---
beginShape();
vertex(415, 150); // 시작점: 420 - 5 = 415
bezierVertex(445, 200, // 제어점 1 X: 450 - 5 = 445
             435, 300, // 제어점 2 X: 440 - 5 = 435
             395, 350); // 끝점 X: 400 - 5 = 395
vertex(395, 150); // 안쪽 라인 X: 400 - 5 = 395
endShape(CLOSE);
  
 // 3. 중앙머리
arc(300, 150, 230, 230, PI, TWO_PI);
  
    // 4. 중앙 가르마 (피부색으로 채워서 머리카락을 파냄)
  fill(faceColor);
  // 가르마의 시작점을 앞머리 윗부분에 맞춰 조정
  triangle(290, 150,     // 왼쪽 아래 꼭짓점 (앞머리 라인)
         310, 150,     // 오른쪽 아래 꼭짓점 (앞머리 라인)
         300, 100);     // 위쪽 꼭짓점 (머리 상단으로 좁아짐)

  
  // --- 2. 고양이 귀 (총 50px 위로 이동) ---
let earColor = color(150, 75, 0); // 귀 색상
let innerEarColor = color(255, 192, 203, 150); // 연한 분홍색
noStroke(); // 귀는 테두리 없이 그립니다.

// A. 왼쪽 귀 (Y좌표 -20 추가)
fill(earColor);
// Y좌표 80 -> 60, 70 -> 50, 110 -> 90
triangle(170, 60, // 아래 왼쪽 끝점
         250, 50, // 가장 뾰족한 꼭짓점
         200, 100); // 아래 오른쪽 끝점
fill(innerEarColor);
// Y좌표 85 -> 65, 75 -> 55, 100 -> 80
triangle(180, 65,
         240, 55,
         200, 80);

// B. 오른쪽 귀 (Y좌표 -20 추가)
fill(earColor);
// Y좌표 80 -> 60, 70 -> 50, 110 -> 90
triangle(430, 60, // 아래 오른쪽 끝점
         350, 50, // 가장 뾰족한 꼭짓점
         400, 100); // 아래 왼쪽 끝점
fill(innerEarColor);
// Y좌표 85 -> 65, 75 -> 55, 100 -> 80
triangle(420, 65,
         360, 55,
         400, 80);
  
  // --- 4. 얼굴 요소 (이전 코드와 동일한 위치 및 크기) ---

  // --- 4. 눈 (디테일 추가) ---
  let eyeWhite = color(255);
  let pupilColor = color(0);
  let irisColor = color(50, 100, 200); // 파란색 홍채
  let eyeHighlightColor = color(255, 255, 255, 200); // 눈동자 하이라이트

  stroke(50);
  strokeWeight(1);

  // 왼쪽 눈
  fill(eyeWhite);
  ellipse(250, 170, 50, 35); // 눈 흰자
  fill(irisColor); // 홍채
  ellipse(250, 170, 30, 30);
  fill(pupilColor); // 동공
  ellipse(250, 170, 15, 20);
  noStroke();
  fill(eyeHighlightColor); // 눈동자 하이라이트
  ellipse(240, 160, 8, 8);
  ellipse(260, 175, 4, 4);

  // 오른쪽 눈
  stroke(50);
  fill(eyeWhite);
  ellipse(350, 170, 50, 35); // 눈 흰자
  fill(irisColor); // 홍채
  ellipse(350, 170, 30, 30);
  fill(pupilColor); // 동공
  ellipse(350, 170, 15, 20);
  noStroke();
  fill(eyeHighlightColor); // 눈동자 하이라이트
  ellipse(340, 160, 8, 8);
  ellipse(360, 175, 4, 4);


  // 볼 터치
  let blushColor = color(255, 192, 203, 180);
  noStroke();
  fill(blushColor);
  ellipse(220, 205, 60, 40);
  ellipse(380, 205, 60, 40);


  // 코
  stroke(50);
  strokeWeight(2);
  point(300, 215);


  // --- 고양이 입 (J 모양의 곡선) ---
// 왼쪽 입 (bezier 또는 arc 사용 가능, 여기서는 arc로 간결하게 표현)
strokeWeight(3);
arc(290, 215, 20, 15, 0, PI); // 왼쪽 아래로 살짝 쳐진 호 (입꼬리)

// 오른쪽 입
arc(310, 215, 20, 15, 0, PI); // 오른쪽 아래로 살짝 쳐진 호
  
  
   // --- 고양이 코 ---
let noseColor = color(255, 153, 170); // 분홍색 코
fill(noseColor);
noStroke();
  
// 코 (역삼각형)
triangle(300, 210,     // 꼭대기 중심
         290, 200,     // 왼쪽 아래
         310, 200);    // 오른쪽 아래
}