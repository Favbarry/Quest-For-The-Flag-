/*
Game Project 7 - Making it Awesome
*/

// variable declarations
var gameCharX;
var gameCharY;
var floorPosY;

var canyons;
var collectables;
var treesX;
var clouds;
var mountains;


var isLeft;
var isRight;
var isFalling;
var isPlummeting;

var cameraPosX;
var gameScore;
var totalCollectables;
var collectedCount;
var flagpole;
var lives;

var showControls;

var enemies;

var bgMusic;
var musicStart;
var jumpSound;
var collectablePickUp;
var gameOverSound;
var deathScream;
var levelcompleteSound;


function preload() {
  soundFormats('mp3', 'wav');

  //load your sounds here
  bgMusic = loadSound('assets/bgMusic.mp3');
  jumpSound = loadSound('assets/jump.wav');
  collectablePickUp = loadSound('assets/coin.wav');
  gameOverSound = loadSound('assets/gameover.wav');
  deathScream = loadSound('assets/deathscream.wav');
  levelcompleteSound = loadSound('assets/levelcomplete.mp3');
  bgMusic.setVolume(0.2);
  collectablePickUp.setVolume(0.6);
  gameOverSound.setVolume(1.0);
  jumpSound.setVolume(0.6);
}


function setup() {
  createCanvas(1024, 576);
  floorPosY = height * 3 / 4;
  lives = 3;

  startGame();
}


function startGame() {
  if (lives == 3) {
    bgMusic.stop();
    musicStart = false;
  }
  gameCharX = 500;
  gameCharY = floorPosY;

  //Initialize camera position(variable to control background scrolling) to 0
  cameraPosX = 0;

  showControls = true;

  //Total number of collectables in game
  totalCollectables = 6;

  //variable to store number of collectables collected
  collectedCount = 0;

  //Boolean variables for movement of game character
  isLeft = false;
  isRight = false;
  isFalling = false;
  isPlummeting = false;

  // Canyons Array
  canyons = [

    { x_pos: 350, width: 100 },
    { x_pos: 850, width: 120 },
    { x_pos: 1350, width: 150 },
    { x_pos: 1900, width: 100 },
    { x_pos: 2400, width: 130 },
    { x_pos: 2950, width: 110 }
  ];

  // Collectables Array
  collectables = [
    {
      x_pos: 200, y_pos: floorPosY - 20,
      size: 30, isFound: false
    },
    {
      x_pos: 950, y_pos: floorPosY - 120,
      size: 30, isFound: false
    },  // on a platform
    {
      x_pos: 1500, y_pos: floorPosY - 20,
      size: 30, isFound: false
    },
    {
      x_pos: 2100, y_pos: floorPosY - 120,
      size: 30, isFound: false
    }, // on platform
    {
      x_pos: 2600, y_pos: floorPosY - 20,
      size: 30, isFound: false
    },
    {
      x_pos: 3200, y_pos: floorPosY - 20,
      size: 30, isFound: false
    }
  ];

  // Trees xPosition Array
  treesX = [400, 700, 1200, 1600, 2200, 2800, 3400];

  // Cloud Array
  clouds = [
    { x_pos: 200, y_pos: 100, size: 50 },
    { x_pos: 750, y_pos: 120, size: 60 },
    { x_pos: 1300, y_pos: 80, size: 70 },
    { x_pos: 2000, y_pos: 150, size: 60 },
    { x_pos: 2700, y_pos: 110, size: 65 }
  ];

  //  Mountains Array
  mountains = [
    { x_pos: 100, peakHeight: 300, width: 300 },
    { x_pos: 900, peakHeight: 300, width: 250 },
    { x_pos: 1150, peakHeight: 350, width: 300 },
    { x_pos: 1800, peakHeight: 280, width: 320 },
    { x_pos: 2120, peakHeight: 350, width: 300 },
    { x_pos: 2600, peakHeight: 220, width: 270 },
    { x_pos: 2870, peakHeight: 300, width: 350 }
  ];

  // Platforms Array
  platforms = [];
  platforms.push(createPlatforms(900, floorPosY - 60, 100));
  platforms.push(createPlatforms(2000, floorPosY - 60, 120));
  platforms.push(createPlatforms(2150, floorPosY - 120, 100));
  platforms.push(createPlatforms(2700, floorPosY - 100, 140));

  // Initialize gameScore to 0
  gameScore = 0;

  // Flagpole Object 
  flagpole = { isReached: false, x_pos: 3500 };

  //  Enemies Array
  enemies = [];
  enemies.push(new Enemy(600, floorPosY - 10, 100));
  enemies.push(new Enemy(1100, floorPosY - 10, 150));
  enemies.push(new Enemy(1750, floorPosY - 10, 120));
  enemies.push(new Enemy(2250, floorPosY - 10, 150));
  enemies.push(new Enemy(2900, floorPosY - 10, 200));
}

function draw() {
  // Camera to follow character
  cameraPosX = gameCharX - width / 2;

  // Draw Sky and ground here
  background(135, 206, 235);
  noStroke();
  fill(60, 179, 113);
  rect(0, floorPosY, width, height - floorPosY);

  // Scroll the background
  push();
  translate(-cameraPosX, 0);
  // Draw mountains here
  drawMountains();
  // Draw trees
  drawTrees();
  // Draw clouds here
  drawClouds();

  // Draw platforms
  for (var i = 0; i < platforms.length; i++) {
    platforms[i].draw();
  }

  // Collectable
  for (var i = 0; i < collectables.length; i++) {
    if (!collectables[i].isFound) {
      drawCollectable(collectables[i]);
      checkCollectable(collectables[i]);
    }
  }
  // Draw canyons here
  for (var i = 0; i < canyons.length; i++) {
    drawCanyon(canyons[i]);
  }
  // Canyon Interaction 
  for (var i = 0; i < canyons.length; i++) {
    checkCanyon(canyons[i]);
  }

  // Move character
  if (isLeft) gameCharX -= 5;
  if (isRight) gameCharX += 5;

  // Prevent going too far left
  var leftBoundary = -50;
  if (gameCharX < leftBoundary) {
    gameCharX = leftBoundary;
  }

  if (gameCharX > flagpole.x_pos) {
    gameCharX = flagpole.x_pos;
  }
  // Call Back wall function to prevent going too far left
  drawBackWall();

  // Gravity Application
  if (gameCharY < floorPosY) {
    if (!checkIfOnPlatform(gameCharX, gameCharY)) {
      // Falling through air
      gameCharY += 2;
      isFalling = true;
    }
    else {
      // Standing on platform
      isFalling = false;
    }
  }
  else {
    // On ground
    isFalling = false;
  }

  //Display controls at the start of the game
  if (showControls) {
    fill(255);
    textSize(25);
    textAlign(CENTER);
    text("Controls: A - Move Left, D - Move Right, W - Jump", gameCharX, gameCharY - 250);
  }
  //Call game character function
  drawGameChar();
  //call Flagpole function
  drawFlagpole();

  //Conditional to check if flagpole is reached
  if (flagpole.isReached == true) {
    textAlign(CENTER);
    fill(255);
    textSize(30);
    text("Level Complete!!", gameCharX, gameCharY - 200);
    levelcompleteSound.play();
    bgMusic.stop();
    noLoop() // Stop game loop to prevent further interaction
  }
  if (flagpole.isReached == false) {
    checkFlagpole();
  }

  //Draw Enemies
  for (var i = 0; i < enemies.length; i++) {
    enemies[i].draw();

    var isContact =
      enemies[i].checkContact(gameCharX, gameCharY);
    if (isContact) {
      if (lives > 0) {
        lives--;
        deathScream.play();
        startGame();
        break;
      }
    }
  }
  pop();

  fill(0);
  noStroke();
  textSize(12);
  text("Score: " + gameScore, 20, 20);

  //Draw lives as hearts and broken hearts
  for (var i = 0; i < 3; i++) {
    let x = 30 + i * 40;
    let y = 50;
    if (i < lives) {
      // Draw full heart
      fill(255, 0, 0);
      noStroke();
      ellipse(x, y, 20, 20);
      ellipse(x + 10, y, 20, 20);
      triangle(x - 10, y, x + 20, y, x + 5, y + 20);
    }
    else {
      // Draw broken heart
      fill(150, 0, 0);
      noStroke();
      ellipse(x, y, 20, 20);
      ellipse(x + 10, y, 20, 20);
      triangle(x - 10, y, x + 20, y, x + 5, y + 20);
      stroke(255);
      strokeWeight(2);
      //Crack
      line(x + 2, y + 5, x + 8, y + 15);
    }
  }

  if (lives < 1) {
    fill(255, 0, 0);
    textAlign(CENTER);
    textSize(50);
    text("GAME OVER!!", width / 2, height / 2);
    textSize(24);
    fill(255);
    text("Press R to Restart", width / 2, height / 2 + 40);
    bgMusic.stop();
    gameOverSound.play();
    noLoop(); // Stop the game loop
  }
  //Call function to check if player died
  checkPlayerDie();

}

function keyPressed() {
  //Hide controls when a key is pressed
  showControls = false;
  //Start background music when a key is pressed
  if (!musicStart) {
    bgMusic.setLoop(true);
    bgMusic.play();
    musicStart = true;
  }
  //Restart game if R or r is pressed after losing all lives
  if (lives < 1 && (key == "r" || key == "R")) {
    gameOverSound.stop();
    lives = 3;
    gameScore = 0;
    gameCharX = 500;
    startGame();
    isPlummeting = false;
    collectables.isFound = false;
    loop();
    return;
  }

  if (isPlummeting) return;
  if (key == 'a') {
    isLeft = true;
  }
  if (key == 'd') {
    isRight = true;
  }
  if (key == 'w' && !isFalling) {
    gameCharY -= 100;
    jumpSound.play();
  }

}

function keyReleased() {
  if (key == 'a') {
    isLeft = false;
  }
  if (key == 'd') {
    isRight = false;
  }
}

//Function to draw Clouds
function drawClouds() {
  for (var i = 0; i < clouds.length; i++) {
    var c = clouds[i];
    noStroke();
    fill(200, 200, 255, 180); // glowing mist
    ellipse(c.x_pos, c.y_pos, c.size * 2, c.size);
    fill(255, 255, 255, 120);
    ellipse(c.x_pos + 20, c.y_pos + 10, c.size * 1.5, c.size * 0.8);
  }
}

//Function to draw Mountains
function drawMountains() {
  for (var i = 0; i < mountains.length; i++) {
    var m = mountains[i];

    // mountain base with gradient
    for (var j = 0; j < m.peakHeight; j += 5) {
      let inter = map(j, 0, m.peakHeight, 0, 1);
      let c = lerpColor(color(80), color(150), inter);
      fill(c);
      triangle(
        m.x_pos, floorPosY,
        m.x_pos + m.width / 2, floorPosY - (m.peakHeight - j),
        m.x_pos + m.width, floorPosY
      );
    }
    //snowy peak
    fill(255);
    triangle(
      m.x_pos + m.width / 2 - 30, floorPosY - m.peakHeight + 40,
      m.x_pos + m.width / 2, floorPosY - m.peakHeight,
      m.x_pos + m.width / 2 + 30, floorPosY - m.peakHeight + 40
    );
  }
}


//Function to draw Trees
function drawTrees() {
  for (var i = 0; i < treesX.length; i++) {
    var tx = treesX[i];

    // Tree trunk
    fill(101, 67, 33);
    rect(tx, floorPosY - 120, 35, 120);
    stroke(80, 50, 20);
    line(tx + 10, floorPosY - 120, tx + 10, floorPosY);
    line(tx + 25, floorPosY - 120, tx + 25, floorPosY);
    noStroke();

    // Tree leaves
    fill(34, 139, 34);
    ellipse(tx + 20, floorPosY - 140, 110, 90);
    ellipse(tx - 20, floorPosY - 110, 120, 100);
    ellipse(tx + 50, floorPosY - 110, 100, 100);

    // highlight
    fill(50, 205, 50, 100);
    ellipse(tx + 20, floorPosY - 150, 90, 70);
  }
}

//Function To Draw Collectables
function drawCollectable(t_collectable) {
  if (t_collectable.isFound == false) {
    fill(255, 223, 0);
    stroke(255, 255, 100);
    strokeWeight(3);
    ellipse(t_collectable.x_pos, t_collectable.y_pos, t_collectable.size);
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(t_collectable.size / 2);
    text("★", t_collectable.x_pos, t_collectable.y_pos);
  }
}

//Function to Check Collectables
function checkCollectable(t_collectable) {
  if (dist
    (
      gameCharX, gameCharY,
      t_collectable.x_pos,
      t_collectable.y_pos
    ) < 50) {

    t_collectable.isFound = true;
    gameScore += 1;
    collectablePickUp.play();
    collectedCount += 1;
  }
}

//Function to Draw Canyon
function drawCanyon(t_canyon) {
  fill(70, 40, 20);
  beginShape();
  vertex(t_canyon.x_pos, floorPosY);
  vertex(t_canyon.x_pos + t_canyon.width, floorPosY);
  vertex(t_canyon.x_pos + t_canyon.width - 20, height);
  vertex(t_canyon.x_pos + 20, height);
  endShape(CLOSE);
}

//Function to check Canyon
function checkCanyon(t_canyon) {
  if (
    gameCharX > t_canyon.x_pos &&
    gameCharX < t_canyon.x_pos + t_canyon.width &&
    gameCharY >= floorPosY
  ) {
    isPlummeting = true;
  }

  if (isPlummeting) {
    gameCharY += 5;
  }
}

//Back wall function to prevent going too far left
function drawBackWall() {
  noStroke();
  fill(120, 80, 50); // brown cliff
  rect(-300, floorPosY - 300, 300, 300);  // big rock wall

  fill(100, 60, 40);
  rect(-280, floorPosY - 280, 280, 280);  // darker shading
}

function drawGameChar() {
  // Colors (set to variables for easy changing a reuseability)
  let skin = color(188, 135, 109);
  let shirt = color(30, 144, 255);
  let pants = color(0, 0, 128);
  let hair = color(50, 25, 0);

  // Blink logic
  let blink = frameCount % 200; // blink every 200 frames

  // ---- Forward Facing (Idle / Standing Still) ----
  if (!isLeft && !isRight && !isFalling) {
    // Body
    fill(shirt);
    rect(gameCharX - 15, gameCharY - 55, 30, 40, 8);

    // Head
    fill(skin);
    ellipse(gameCharX, gameCharY - 80, 35, 35);

    // Hair if hat is removed
    fill(hair);
    arc(gameCharX, gameCharY - 86, 36, 20, PI, TWO_PI);

    //Hat

    fill(0, 100, 0);
    rect(gameCharX - 20, gameCharY - 95, 40, 8, 3);
    rect(gameCharX - 10, gameCharY - 105, 20, 10, 3);


    // Eyes
    fill(0);
    if (blink < 190) {
      ellipse(gameCharX - 6, gameCharY - 82, 4, 6);
      ellipse(gameCharX + 6, gameCharY - 82, 4, 6);
    }
    else {
      rect(gameCharX - 8, gameCharY - 82, 5, 2);
      rect(gameCharX + 3, gameCharY - 82, 5, 2);
    }

    // Smiling mouth
    noFill();
    stroke(0);
    strokeWeight(2);
    arc(gameCharX, gameCharY - 75, 12, 6, 0, PI);
    noStroke();

    // Arms straight
    stroke(skin);
    strokeWeight(6);
    line
      (
        gameCharX - 18, gameCharY - 50,
        gameCharX - 18, gameCharY - 20
      );
    line
      (
        gameCharX + 18, gameCharY - 50,
        gameCharX + 18, gameCharY - 20
      );

    // Legs straight
    stroke(pants);
    strokeWeight(7);
    line
      (gameCharX - 7, gameCharY - 15,
        gameCharX - 7, gameCharY
      );
    line
      (
        gameCharX + 7, gameCharY - 15,
        gameCharX + 7, gameCharY
      );
    noStroke();
  }

  // Walking Right (Side View) 
  else if (isRight && !isFalling) {
    // Body
    fill(shirt);
    rect
      (
        gameCharX - 10, gameCharY - 55,
        25, 40, 8
      );

    // Head (side view)
    fill(skin);
    ellipse
      (
        gameCharX + 5, gameCharY - 80,
        32, 35
      );

    //Game Character Hair(if hat is removed)
    fill(hair);
    arc
      (
        gameCharX + 5, gameCharY - 86,
        34, 20, PI, TWO_PI
      );

    //Game Character's Hat 
    fill(0, 100, 0);
    rect
      (
        gameCharX - 15, gameCharY - 95,
        35, 8, 3
      );
    rect
      (
        gameCharX - 5, gameCharY - 105,
        15, 10, 3
      );


    // Eye (one visible)
    fill(0);
    if (blink < 190) {
      ellipse(gameCharX + 10, gameCharY - 82, 4, 6);
    }
    else {
      rect(gameCharX + 8, gameCharY - 82, 5, 2);
    }

    // Small smile
    noFill();
    stroke(0);
    strokeWeight(2);
    arc(gameCharX + 5, gameCharY - 75, 8, 6, 0, PI);
    noStroke();

    // Arms straight
    stroke(skin);
    strokeWeight(6);
    line
      (
        gameCharX - 5, gameCharY - 50,
        gameCharX - 5, gameCharY - 20
      );
    line
      (
        gameCharX + 15, gameCharY - 50,
        gameCharX + 15, gameCharY - 20
      );

    // Legs straight
    stroke(pants);
    strokeWeight(7);
    line
      (
        gameCharX, gameCharY - 15,
        gameCharX, gameCharY
      );
    line
      (
        gameCharX + 10, gameCharY - 15,
        gameCharX + 10, gameCharY
      );
    noStroke();
  }

  // Walking Left (Side View) 
  else if (isLeft && !isFalling) {
    // Body
    fill(shirt);
    rect(gameCharX - 15, gameCharY - 55, 25, 40, 8);

    // Head (side view)
    fill(skin);
    ellipse(gameCharX - 5, gameCharY - 80, 32, 35);

    // Hair
    fill(hair);
    arc(gameCharX - 5, gameCharY - 86, 34, 20, PI, TWO_PI);

    // Optional Hat

    fill(0, 100, 0);
    rect(gameCharX - 20, gameCharY - 95, 35, 8, 3);
    rect(gameCharX - 15, gameCharY - 105, 15, 10, 3);


    // Eye (one visible)
    fill(0);
    if (blink < 190) {
      ellipse(gameCharX - 10, gameCharY - 82, 4, 6);
    }
    else {
      rect(gameCharX - 12, gameCharY - 82, 5, 2);
    }

    // Small smile
    noFill();
    stroke(0);
    strokeWeight(2);
    arc(gameCharX - 5, gameCharY - 75, 8, 6, 0, PI);
    noStroke();

    // Arms straight
    stroke(skin);
    strokeWeight(6);
    line
      (
        gameCharX - 15, gameCharY - 50,
        gameCharX - 15, gameCharY - 20
      );
    line
      (
        gameCharX + 5, gameCharY - 50,
        gameCharX + 5, gameCharY - 20
      );

    // Legs straight
    stroke(pants);
    strokeWeight(7);
    line
      (
        gameCharX, gameCharY - 15,
        gameCharX, gameCharY
      );
    line
      (
        gameCharX - 10, gameCharY - 15,
        gameCharX - 10, gameCharY
      );
    noStroke();
  }

  //  Jumping / Falling 
  else if (isFalling) {
    // Body
    fill(shirt);
    rect(gameCharX - 15, gameCharY - 55, 30, 40, 8);

    // Head
    fill(skin);
    ellipse(gameCharX, gameCharY - 80, 35, 35);

    // Hair
    fill(hair);
    arc(gameCharX, gameCharY - 86, 36, 20, PI, TWO_PI);

    // Optional Hat

    fill(0, 100, 0);
    rect(gameCharX - 20, gameCharY - 95, 40, 8, 3);
    rect(gameCharX - 10, gameCharY - 105, 20, 10, 3);

    // Eyes wide
    fill(0);
    ellipse(gameCharX - 6, gameCharY - 82, 4, 6);
    ellipse(gameCharX + 6, gameCharY - 82, 4, 6);

    // Open mouth 
    noFill();
    stroke(0);
    strokeWeight(2);
    ellipse(gameCharX, gameCharY - 75, 8, 10);
    noStroke();

    // Arms up
    stroke(skin);
    strokeWeight(6);
    line
      (
        gameCharX - 15, gameCharY - 55,
        gameCharX - 25, gameCharY - 80
      );
    line
      (
        gameCharX + 15, gameCharY - 55,
        gameCharX + 25, gameCharY - 80
      );

    // Legs bent up
    stroke(pants);
    strokeWeight(7);
    line
      (
        gameCharX - 7, gameCharY - 20,
        gameCharX - 7, gameCharY - 5
      );
    line
      (
        gameCharX + 7, gameCharY - 20,
        gameCharX + 7, gameCharY - 5
      );
    noStroke();
  }
}

//Function to draw Flagpole
//Function to draw Flagpole
function drawFlagpole() {
  push();
  stroke(180);
  strokeWeight(5);
  line(flagpole.x_pos, floorPosY, flagpole.x_pos, floorPosY - 250);
  noStroke();

  if (flagpole.isReached) {
    fill(0, 200, 0);
    rect(flagpole.x_pos, floorPosY - 250, 80, 50);  // flag at top
  }
  else {
    fill(200, 0, 0);
    rect(flagpole.x_pos, floorPosY - 50, 80, 50);   // flag near bottom
  }
  pop();
}





//Function to Check Flagpole
// Function to Check Flagpole
function checkFlagpole() {
  var d = abs(gameCharX - flagpole.x_pos);

  if (d < 20)  // close enough to flag
  {
    if (collectedCount >= totalCollectables) {
      flagpole.isReached = true;
    }
    else {
      // Show message if not all coins collected
      fill(255, 0, 0);
      textAlign(CENTER);
      textSize(20);
      text("Collect all 6 coins before finishing!", flagpole.x_pos, floorPosY - 260);
    }
  }
}

//Function to check if player has died
function checkPlayerDie() {
  if (gameCharY > height) {
    lives--;
    deathScream.play();

    if (lives > 0) {
      gameScore = 0;
      startGame();
      isPlummeting = false;
    }
  }
}

//Function for Platform creation
function createPlatforms(x, y, length) {
  var p =
  {
    x: x,
    y: y,
    length: length,
    draw: function () {
      fill(101, 67, 33);
      rect(this.x, this.y, this.length, 20);
    },
    checkContact: function (gc_x, gc_y) {
      if (gc_x >= this.x && gc_x < this.x + this.length) {
        var d = this.y - gc_y;
        if (d >= 0 && d < 5) {
          return true;
        }
      }
      return false;
    }
  }
  return p;
}
//Function to check if character is on a platform
function checkIfOnPlatform(gc_x, gc_y) {
  for (let i = 0; i < platforms.length; i++) {
    let p = platforms[i];
    if (
      gc_x > p.x && gc_x < p.x + p.length &&
      gc_y == p.y
    ) {
      return true;
    }
  }
  return false;
}

//Function for Game Enemies
function Enemy(x, y, range) {
  this.x = x;
  this.y = y;
  this.range = range;

  this.currentX = x;
  this.inc = 1;

  this.update = function () {
    this.currentX += this.inc;

    if (this.currentX >= this.x + this.range) {
      this.inc = -1;
    }
    else if (this.currentX < this.x) {
      this.inc = 1;
    }
  },
    this.draw = function () {
      this.update();

      push();
      translate(this.currentX, this.y);

      // Enemy Body
      fill(200, 0, 0);
      ellipse(0, 0, 40, 40);

      // Enemy Horns/Ears
      fill(150, 0, 0);
      triangle(-15, -20, -5, -35, -2, -20);
      triangle(15, -20, 5, -35, 2, -20);

      // Enemy Eyes
      fill(255);
      ellipse(-8, -5, 10, 12);
      ellipse(8, -5, 10, 12);

      fill(0);
      ellipse(-8, -5, 5, 5);
      ellipse(8, -5, 5, 5);

      // Angry brow
      stroke(0);
      strokeWeight(2);
      line(-12, -12, -4, -8);
      line(12, -12, 4, -8);

      // Enemy Weapon (spiky club)
      stroke(80, 30, 0);
      strokeWeight(5);
      line(12, 10, 25, 25);  // handle
      noStroke();
      fill(180, 0, 0);
      ellipse(30, 30, 15, 15); // weapon head
      fill(255, 50, 50);
      triangle(28, 25, 32, 25, 30, 15); // spike

      pop();
    },

    this.checkContact = function (gc_x, gc_y) {
      var d = dist(gc_x, gc_y, this.currentX, this.y)
      if (d < 20) {
        return true;
      }
      return false;
    }
}
