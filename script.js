//Move the catcher with the left and right arrow keys to catch the falling objects. 

/* VARIABLES */
let catcher, firstFallingObject, secondFallingObject;
let score = 0;
let backgroundImg, catcherImg, firstFallingObjectImg, secondFallingObjectImg;
/* PRELOAD LOADS FILES */
function preload(){
  backgroundImg = loadImage('assets/Libary.jpg');
  catcherImg = loadImage('assets/Think.jpg');
  firstFallingObjectImg = loadImage('assets/book.png');
  secondFallingObjectImg = loadImage('assets/pile.png');
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400,400);

  //Resize images
  catcherImg.resize(80, 0);
  firstFallingObjectImg.resize(60, 0);
  secondFallingObjectImg.resize(60, 0);
  
  //Create catcher 
  catcher = new Sprite(catcherImg, 200,370,
  'k');
  catcher.color = color(95,158,160);
  
  //Create first falling object
  firstFallingObject = new Sprite(firstFallingObjectImg, 500,0);
  firstFallingObject.color = color(0,128,128);
  firstFallingObject.vel.y = 2;
  firstFallingObject.rotationLock = true;

  //Create second falling object
  secondFallingObject = new Sprite(secondFallingObjectImg, 300,0);
  secondFallingObject.color = color(255,0,0);
  secondFallingObject.vel.y = 3;
  secondFallingObject.rotationLock = true;
}

/* DRAW LOOP REPEATS */
function draw() {
  background(224,224,224);
  
  //Draw background image
  image(backgroundImg, 0, 0, width, height);
  
  // Draw directions to screen
  fill(255);
  textFont('Lobster');
  textSize(16);
  text("Move the catcher with the \nleft and right arrow keys \nto catch the falling books \nto pass a \n magic exam \ntoday.", width/2 + 15, 20);

  //If firstFallingObject reaches bottom, move back to top
  if (firstFallingObject.y >= height) {
    firstFallingObject.y = 0;
    firstFallingObject.x = random(width);
    firstFallingObject.vel.y = random(1,5);
    score = score - 1;
  }

  //If secondFallingObject reaches bottom, move back to top
  if (secondFallingObject.y >= height) {
    secondFallingObject.y = 0;
    secondFallingObject.x = random(width);
    secondFallingObject.vel.y = random(1,5);
    score = score + 1;
  }

  //Move catcher
  if (kb.pressing('left')) {
    catcher.vel.x = -3;
    
  } else if (kb.pressing('right')) {
    catcher.vel.x = 3;
  } else {
    catcher.vel.x = 0;
  }
  //Stop catcher at edges of screen
  if (catcher.x < 50) {
    catcher.x = 50;
  } else if (catcher.x > 350) {
    catcher.x = 350;
  }
 
  
   //If firstFallingObject collides with catcher, move back to random position at top
  if (firstFallingObject.collides(catcher)) {
    firstFallingObject.y = 0;
    firstFallingObject.x = random(width);
    firstFallingObject.vel.y = random(1,5);
    firstFallingObject.direction = 'down';
    score = score + 1;
  }

  //If secondFallingObject collides with catcher, player loses a point
  if (secondFallingObject.collides(catcher)) {
    secondFallingObject.y = 0;
    secondFallingObject.x = random(width);
    secondFallingObject.vel.y = random(1,5);
    secondFallingObject.direction = 'down';
    score = score - 1;
  }

  //If firstFallingObject collides with secondFallingObject
  if (firstFallingObject.collides(secondFallingObject)) {
    firstFallingObject.direction = 'down';
    secondFallingObject.direction = 'down';
    firstFallingObject.vel.y = Math.abs(firstFallingObject.vel.y);
    secondFallingObject.vel.y = Math.abs(secondFallingObject.vel.y);
  }


  //Draw the score to screen
  fill(255, 5, 5);
  textFont('Lobster');
  textSize(25);
  text('Score = ' + score, 10, 30);

  //If score reaches -5, show game over message
  if (score <= -5) {
    gameOver();
  }

  //If score reaches 5, show you win message
  if (score >= 5) {
    youWin();
  }
}

//Function to handle game over state
function gameOver() {
  //Draw sprites off screen
  catcher.x = -100;
  catcher.y = -100;
  firstFallingObject.x = -100;
  firstFallingObject.y = -100;
  secondFallingObject.x = -100;
  secondFallingObject.y = -100;

  //Display game over message
  fill(255, 0, 0);
  textAlign(CENTER, CENTER);
  textSize(35);
  text('YOU FAILED!', width/2, height/2);
  textSize(20);
  text('Click to restart', width/2, height/2 + 50);

  //Check for mouse press to restart
  if (mouseIsPressed) {
    restart();
  }
}

//Function to handle winning state
function youWin() {
  //Draw sprites off screen
  catcher.x = -100;
  catcher.y = -100;
  firstFallingObject.x = -100;
  firstFallingObject.y = -100;
  secondFallingObject.x = -100;
  secondFallingObject.y = -100;

  //Display win message
  fill(0, 255, 0);
  textAlign(CENTER, CENTER);
  textSize(35);
  text('YOU WIN!', width/2, height/2);
  textSize(20);
  text('Click to restart', width/2, height/2 + 50);

  //Check for mouse press to restart
  if (mouseIsPressed) {
    restart();
  }
}

//Function to restart the game
function restart() {
  //Reset score to zero
  score = 0;

  //Place catcher at original position
  catcher.x = 200;
  catcher.y = 370;

  //Reset first falling object
  firstFallingObject.y = 0;
  firstFallingObject.x = random(width);
  firstFallingObject.vel.y = random(1, 5);

  //Reset second falling object
  secondFallingObject.y = 0;
  secondFallingObject.x = random(width);
  secondFallingObject.vel.y = random(1, 5);

  //Resume the game loop
  loop();
}