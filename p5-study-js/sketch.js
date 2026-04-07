function setup() {
    createCanvas(600, 600);
}

function draw() {
    // background("aqua");
    background(135, 206, 235);

    //when mouse button is pressed, circles turn black
    if (mouseIsPressed === true) {
        fill(0);
    } else {
        fill(255);
    }
    stroke("orange");
    strokeWeight(4);
    //white circles drawn at mouse position
    circle(mouseX, mouseY, 100);

    stroke("black");
    strokeWeight(1);
    fill("green");
    rect(0, 300, 600, 300);

    textSize(75);
    text("🌸", 100, 300);
    text("🐞", 300, 300);
}
