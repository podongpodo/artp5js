let img;

function preload() {
    img = loadImage('assets/slugcat.png');
}

function setup() {
    createCanvas(750, 840);
}

function draw(){
    background(220);
    image(img, 0, 0);
}