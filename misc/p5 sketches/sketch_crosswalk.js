//crosswalk
//Amogh Dwivedi
//amoghdwivedi.com

let gridSize = 36;
let dotSize = 10;
let walk = false;
let counter = 0;

function setup() {
  // Create a canvas that fills the entire browser window
  // print('hi');
  let canvas = createCanvas(500, 500);
  canvas.parent('sketch-holder');
  gridSize++;
  frameRate(12);
}

function draw() {
    // print('hoi');
background(1, 100);
// drawGrid();
if (walk==false) drawStop();
else drawWalk();

drawCrissCross();
drawFrame();

counter++;

// text("counter: " + counter, width * 0.8, height * 0.99);

if(counter <  50) {
  dotSize = map(counter, 0, 50, 0, 20, true);
  walk = false;
 
}
else{
  dotSize = map(counter, 50, 100, 20, 8, true);
  walk = true;

}

}

function drawGrid(){

    for (let j = 1; j < gridSize; j++){
      for(let i = 1; i < gridSize; i ++){
        fill(12);
        circle(width*(i/gridSize), (height)*(j/gridSize), 5);
      }
    }

}

function drawStop(){

  push();
  noStroke();

  translate(random(-0.5, 0.5), random(-0.1, 0.1))

  fill((233) + random(-20, 10), 0, 0);
  // stroke(255);
  // strokeWeight(0.25);

  // dotSize = map(counter, 0, 50, 3, 10);
  //pinky
  for(let i = 9; i < 17; i++){
    circle(width*(5/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }

  //ring
  for(let i = 7; i < 17; i++){
    circle(width*(7/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }

  //middle
  for(let i = 6; i < 17; i++){
    circle(width*(9/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }

  //index
  for(let i = 8; i < 17; i++){
    circle(width*(11/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }

  //thumb
  for(let i = 16; i < 20; i++){
    circle(width*((16 - (i-15))/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }
  for(let i = 17; i < 21; i++){
    circle(width*((17 - (i-15))/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }
  for(let i = 18; i < 24; i++){
    circle(width*((18 - (i-15))/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }
    for(let i = 18; i < 24; i++){
    circle(width*((18 - (i-15))/gridSize), (height)*(i/gridSize), dotSize + random(5));
  }


  //palm
  for(let j = 17; j < 25; j++){
    for (let i = 5; i < 12; i++){
      circle(width*((i)/gridSize), (height)*(j/gridSize), dotSize + random(5));
    }
  }

  //wrist

  for(let j = 25; j < 30; j++){
    for (let i = 6; i < 11; i++){
      circle(width*((i)/gridSize), (height)*(j/gridSize), dotSize + random(5));
    }
  }



  pop();


}

function drawWalk(){
  push();
  fill(random(200, 255));
  noStroke();
  translate(random(-0.5, 0.5), random(-0.1, 0.1))

  // stroke(0);
  // strokeWeight(2);
  //head

  circle(width*(27/gridSize), (height)*(7/gridSize), dotSize + random(5));
  circle(width*(28/gridSize), (height)*(7/gridSize), dotSize + random(5));
  circle(width*(28/gridSize), (height)*(6/gridSize), dotSize + random(5));
  circle(width*(29/gridSize), (height)*(7/gridSize), dotSize + random(5));
  circle(width*(28/gridSize), (height)*(8/gridSize), dotSize + random(5));

  //neck
    circle(width*(28/gridSize), (height)*(9/gridSize), dotSize + random(5));

  //torso
  for(let j = 0; j < 9; j++){
    for(let i = 27; i < 30; i++){
      circle(width*(i/gridSize), (height)*((10+j)/gridSize), dotSize + random(5));
      circle(width*((i-1)/gridSize), (height)*((10+j)/gridSize), dotSize + random(5));
      circle(width*((i+1)/gridSize), (height)*((10+j)/gridSize), dotSize + random(5));


    }
  }

  //left arm (rather, arm on the left)
  for (let i = 0; i < 4; i++){
    circle(width*((26 - i)/gridSize), (height)*((10 + i)/gridSize), dotSize + random(5));
    circle(width*((26-i)/gridSize), (height)*((11 + i)/gridSize), dotSize + random(5));

  }

  for (let i = 0; i < 3; i ++){
      circle(width*(23/gridSize), (height)*((15+i)/gridSize), dotSize + random(5));
      circle(width*(24/gridSize), (height)*((13+i)/gridSize), dotSize + random(5));
  }

  //right arm (the other one)
  for(let i = 0; i < 4; i++){
    circle(width*((30+i)/gridSize), (height)*((10+i)/gridSize), dotSize + random(5));
    circle(width*((30+i)/gridSize), (height)*((11+i)/gridSize), dotSize + random(5));

  }

  for(let i =0; i <3; i++){
    circle(width*((34)/gridSize), (height)*((12+i)/gridSize), dotSize + random(5));

  }

  //leg on LEFT
  for(let i = 0; i < 6; i++){
    circle(width*((26)/gridSize), (height)*((19 + i)/gridSize), dotSize + random(5));
    circle(width*((27)/gridSize), (height)*((19 + i)/gridSize), dotSize + random(5));
  }
  for(let i = 0; i < 5; i++){
    circle(width*((27 - i)/gridSize), (height)*((23 + i)/gridSize), dotSize + random(5));
    circle(width*((27 - i)/gridSize), (height)*((24 + i)/gridSize), dotSize + random(5));
    circle(width*((27 - i)/gridSize), (height)*((25 + i)/gridSize), dotSize + random(5));
  }

  //COCK
  for(let i = 0; i < 3; i++){
    circle(width*((28)/gridSize), (height)*((19 + i)/gridSize), dotSize + random(5));
  }

  //other leg
    for(let i = 0; i < 3; i++){
    circle(width*((29)/gridSize), (height)*((19 + i)/gridSize), dotSize + random(5));
    circle(width*((30)/gridSize), (height)*((19 + i)/gridSize), dotSize + random(5));
  }

  for(let i = 0; i < 3; i++){
    circle(width*((30+i)/gridSize), (height)*((22 + i)/gridSize), dotSize + random(5));
    circle(width*((29+i)/gridSize), (height)*((22 + i)/gridSize), dotSize + random(5));
  }
  for(let i = 0; i < 5; i++){
    circle(width*((31)/gridSize), (height)*((25 + i)/gridSize), dotSize + random(5));
    circle(width*((32)/gridSize), (height)*((25 + i)/gridSize), dotSize + random(5));
  }
    // circle(width*((30)/gridSize), (height)*((29)/gridSize), dotSize + random(5));



  pop();

}

function drawFrame(){
  push();

  let yellow = map(counter, 0, 50, 150, 255, true);
  stroke(yellow, yellow, random(3));
  strokeWeight(37);
  noFill();
  rectMode(CENTER);
  rect(width*0.5, height*0.5, 505, 505, 51);

  pop();
}

function drawCrissCross(){
  push();
  stroke(255, 5);
  for(let i = 0; i < 66; i++){

   line(0 + ((i-33)*15), 0,
    width+ ((i-33)*15), height);
  }
    for(let i = 0; i < 66; i++){
    line(0 + ((i-33)*15), height,
      width+ ((i-33)*15), 0);
  }

  pop();
}

function mouseMoved(){
  counter = 0;
}