var screen=document.getElementById("screen");
function btnclick(value){
      screen.value+=value;


}
function clearScreen(){
    screen.value="";
}
function findresult(){
    var result=eval(screen.value)
    screen.value=result;
}
var btn=document.getElementsByName("button clear");
btn.addEventlistener("click",changecolor);
function changecolor(){
    btn.style.color="yellow";
}
