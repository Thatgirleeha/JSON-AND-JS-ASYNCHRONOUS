//create an object store the order
var order={
    'item' : "FRIES",
    'price' : 10,
    'shop' : "Andisa Revale"
};
//function-save order
function saveorder(){
    //convert the object to JSON
    var jsontext=JSON.stringify(order);
    //sent to the server for processing
    var Loaded=JSON.parse(jsontext); //converting the txt into an object to display it on the screen
    document.getElementById("json-text").innerHTML=jsontext;
    document.getElementById("Loaded-item").innerHTML=Loaded.item;
    document.getElementById("Loaded-price").innerHTML="﷼"+Loaded.price;

}
//function-delay
function delay(ms){
    //promise-a code will not run until another code is executed
    return new Promise(function(resolve){
        setTimeout(resolve,ms);
    });
}
//update the progressbar
function setprogress(percentage){
    document.getElementById("progress-bar").style.width=percentage+"%";
}
//move the truck
function movetruck(positionpercentage){
    document.getElementById("truck").style.left=positionpercentage +"%";
}
//async delivery
async function startdelivery(){
    document.getElementById("result").innerHTML="";
    setprogress(0);
    movetruck(0);
    document.getElementById("status").innerHTML="Order has been recieved";
    setprogress(10);
    movetruck(10);
    await delay(1800);
    document.getElementById("status").innerHTML="Kitchen is preparing your order";
    setprogress(30);
    await delay(3000);
    document.getElementById("status").innerHTML="Out for delivery";
    setprogress(60);
    movetruck(50);
    await delay(3800);
    setprogress(80);
    movetruck(70);
    await delay(1500);
    setprogress(100);
    movetruck(100);
    document.getElementById("status").innerHTML="DELIVERED";
    document.getElementById("result").innerHTML="Order delivered SUCCESSFULLY!"
}