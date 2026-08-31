/* DM3008 Generative Art
 * Week 3 - Modulo
    * Micro Animations 
    * Assignment 
*/

//s=900,i=j=0;function setup(){createCanvas(s,s);stroke(255,9);fill(9,3)}function draw(){quad(i++,j++,j,i,s-i,i-50,s-j,j);i=(i<<j%4)%1200;j=j%s}

s=900,i=j=4;     //s is the canva size, 
                //i and j are the variables that will be used to create the animation

function setup(){
    createCanvas(s,s);
    stroke(255,100);    //stroke is the color of the outline of the shape, 
                        //255 is white and 100 is the alpha value (transparency) 
                        // (in my example, I turned the alpha value up to 100 to make the outline more visible)
    fill(9,3)   //fill is the color of the shape, 
                //9 is black and 3 is the alpha value (transparency)
}

function draw(){
    quad(i++,j++,j,i,s-i,i-50,s-j,j);   //quad is a function that draws a quadrilateral shape, 
                                        //the parameters are the x and y coordinates of the four corners of the shape
    i=(i<<j%15)%340;j=j%s   //i is incremented by 1, 
                            //j is incremented by 1, 
                            // i is shifted left by j%4(in my example: 15), 
                            // and then i is taken modulo 1200(in my example: 340)
                            // j is taken modulo s 
}

/* What i find interesting about this animation is that it creates a dynamic and ever-changing pattern on the canvas.
 * The use of modulo creates a sense of symmetry. 
 * The use of opacity in the stroke and fill colours creates layering, which adds depth to the animation. 
 * The quad function also creates a sense of fluidity, adding randomness to the rigidness of the shapes.
 * Overall, I was mesmerised by the movement and the energy that was created.
*/