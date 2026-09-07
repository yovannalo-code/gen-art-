/* DM3008 Generative Art, Ashley Hi 2026
 * Week 4 - Waves & Distribution
 * Wave Composition A
*/

var frequency = 12; // how many times the sin wave draws
var rad = 30;
var amp = 20;
var rotation = 1;

function setup() {
  createCanvas(800, 500);
}

function draw() {
    background(0);
    stroke(200,67,random(0,255,130,203),255);
    strokeWeight(random(0.44,3));
    noFill(0);
    frameRate(random (9,45));

    rotation = map(frameCount / 0.2, 0, height, 0.2,0);
    
    push();
    translate(width/2, height/2);
    
    beginShape();
    
    for (var i = 0; i < 360; i++) {
        var p = createVector(0, 0);
        var a = rad + sin(radians(i * frequency)) * amp;
        
        p.y = sin(radians(i + frameCount) + frameCount/50 / frameCount/ 500) * 2*a;
        p.x = cos(radians(i + 4) ^ frameCount/10 + frameCount/50) * a;
        
        vertex(p.x, p.y);
        rotate(rotation*i*0.0002);
    }
    
    endShape();
    pop();
}