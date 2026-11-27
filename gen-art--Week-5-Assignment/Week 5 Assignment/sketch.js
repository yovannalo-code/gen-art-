/* DN3008 Generative Art, Ashley Hi 2026
 * Week 5 - Randomness & Noise
 * Noise Shapes
 */

var squareSize = 200;

function setup() {
  createCanvas(512, 512);
  frameRate(100);
  noFill();
  frameRate(21);
}

function draw() {
  background(50, random(2,67), 255);

  //=== 1 - drifting square ===
  stroke(255);
  var centerX = noise(frameCount * 0.004) * width;
  var centerY = noise(frameCount * 0.004 + 1000) * height;

  for (var i = 0; i < 6000; i++) {
    var x = biasedRandom(centerX - squareSize / 2, centerX + squareSize / 2);
    var y = random(centerY - squareSize / 2, centerY + squareSize / 2);
    point(x, y);
  }

  //=== 2 - vertical line ===
  stroke(random(255), 0,0)
  var lineWidth = 40
  for (var i = 0; i < 5000; i++) {
    var centerX = width / 2 + sin(frameCount * 0.02) * 150;
    var x = random(centerX - lineWidth / 2, centerX + lineWidth / 2);
    var y = random(0, height);
    point(x, y);
  }

  //=== 3 - small static square 1 ===
  stroke(255);
  var smallSquareX = 400; 
  var smallSquareY = 100; 
  var smallSquareSize = 80; 

  for (var i = 0; i < 1000; i++) {
    var x = biasedRandomLow(smallSquareX - smallSquareSize / 2, smallSquareX + smallSquareSize / 2);
    var y = biasedRandomHigh(smallSquareY - smallSquareSize / 2, smallSquareY + smallSquareSize / 2);
    point(x, y);
  }

   //=== 4 - small static square 2 ===
  stroke(255);
  var smallSquare2X = 100; 
  var smallSquare2Y = 430; 
  var smallSquare2Size = 80; 

  for (var i = 0; i < 1000; i++) {
    var x = biasedRandomHigh(smallSquare2X - smallSquare2Size / 2, smallSquare2X + smallSquare2Size / 2);
    var y = biasedRandomLow(smallSquare2Y - smallSquare2Size / 2, smallSquare2Y + smallSquare2Size / 2);
    point(x, y);
  }
}

function biasedRandom(min, max) {
  var r = random(0, 1) * random(0, 1);
  return min + r * (max - min);
}

function biasedRandomLow(min, max) {
  var r = random(0, 1) * random(0, 1); // skews toward 0 (min)
  return min + r * (max - min);
}

function biasedRandomHigh(min, max) {
  var r = 1 - random(0, 1) * random(0, 1); // skews toward 1 (max)
  return min + r * (max - min);
}