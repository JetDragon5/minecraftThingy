//I'm a scary gargolye on a tower that you made with plastic power.
//Your rhinestopne eyes are like factories far away
//When the paralytic dreams that we all seem to keep
//Drive on engines till they weep
var canvas = new fabric.Canvas("myCanvas");



roverX = 20;
roverY = 20;

var player_object = "";
var block_image_object = "";

roverImage = "steve.png";
roverW = 100;
roverH = 90;
blockImageW = 20;
blockImageH = 20;
bSizeCap = 500;





function update(){
    fabric.Image.fromURL("steve.png", function(Img){
    player_object = Img;
    player_object.scaleToWidth(150);
    player_object.scaleToHeight(140);
    player_object.set({
        top:roverY,
        left:roverX
    });
    canvas.add(player_object);
   });
}

function new_image(get_image){
    fabric.Image.fromURL(get_image, function(Img) {
    block_image_object = Img;

    block_image_object.scaleToWidth(blockImageW);
    block_image_object.scaleToHeight(blockImageH);
    block_image_object.set({
        top:roverY,
        left:roverX
    });
    canvas.add(block_image_object)
    });
}


window.addEventListener("keydown", myKeyDown);

function myKeyDown(e){
    keyPressed = e.keyCode;
    console.log(keyPressed);

    if(e.shiftKey == true && keyPressed == "81")
    {
        if (blockImageH > 10){
        console.log("shrink");
        blockImageH = blockImageH - 10;
        blockImageW = blockImageH;
        document.getElementById("currentWidth").innerHTML = blockImageW;
        document.getElementById("currentHeight").innerHTML = blockImageH;
    }
    }
    if(e.shiftKey == true && keyPressed == "69")
    {
        if (blockImageH < bSizeCap){
        console.log("grow");
        blockImageH = blockImageH + 10;
        blockImageW = blockImageH;
        document.getElementById("currentWidth").innerHTML = blockImageW;
        document.getElementById("currentHeight").innerHTML = blockImageH;
    }
    }










    if(keyPressed == "38" || keyPressed == "87")
    {
        up();
        console.log("up");
    }
    if(keyPressed == "40" || keyPressed == "83")
    {
        down();
        console.log("down");
    }
    if(keyPressed == "37" || keyPressed == "65")
    {
        left();
        console.log("left");
    }
    if(keyPressed == "39" || keyPressed == "68")
    {
        right();
        console.log("right");
    }
    if(keyPressed == "48" )
    {
        zero();
        console.log("zero");
        console.log("0");
    } 
    if(keyPressed == "49" )
    {
        one();
        console.log("one");
        console.log("1");
    }   
    if(keyPressed == "50")
    {
        two();
        console.log("two");
        console.log("2");
    }    
    if(keyPressed == "51")
    {
        three();
        console.log("three");
        console.log("3");
    }     
    if(keyPressed == "52")
    {
        four();
        console.log("four");
        console.log("4");
    }    
    if(keyPressed == "53")
    {
        five();
        console.log("five");
        console.log("5");
    }  
    if(keyPressed == "54")
    {
        six();
        console.log("six");
        console.log("6");
    }      
    if(keyPressed == "55")
    {
        seven();
        console.log("seven");
        console.log("7");
    }    
    if(keyPressed == "56")
    {
        eight();
        console.log("eight");
        console.log("8");
    }    
    if(keyPressed == "57")
    {
        nine();
        console.log("nine");
        console.log("9");
    }    
    

}

function up(){
if (roverY >= 10){
    roverY = roverY - 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();
}
}
function down(){
if (roverY <= 490){
    roverY = roverY + 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();

}
}
function left(){
if (roverX >= 10){
    roverX = roverX - 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();
}
}
function right(){
if (roverX <= 890){
    roverX = roverX + 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();
}
}
function one(){
    
    console.log("log");
    new_image("bbLog.png");
}
function two(){
    
    console.log("planks");
    new_image("bbPlanks.png");
}
function three(){
    
    console.log("cobble");
    new_image("bbCobble.png");
}
function four(){
    
    console.log("grass");
    new_image("bbGrass.png");
}
function five(){
    
    console.log("stone");
    new_image("bbStone.png");
}
function six(){
    
    console.log("leaves");
    new_image("bbLeaves.png");
}
function seven(){
    
    console.log("wall");
    new_image("bbWall.png");
}
function eight(){
    
    console.log("glowstone");
    new_image("bbGlowstone.png");
}
function nine(){
    
    console.log("books");
    new_image("bbBooks.png");
}
function zero(){
    
    console.log("tnt");
    new_image("bbTnt.png")
}
