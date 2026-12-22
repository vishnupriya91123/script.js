/*function change(){
	var head=document.getElementById("heading");
	console.log("button clicked");
	if(head.textContent=="Web development"){ 
	   head.textContent="welcome java";
	   head.style.color="blue";
	   head.style.fontFamily="Century Gothic";
	}
	else{
		head.textContent="Web development";
		head.style.color="red";
		head.style.fontFamily="arial";

         }
    }*/
function change(){
	var input=document.getElementById("user input");
	var list=document.createElementById("Name List");
	var item=document.createElement("li");
	item.textContent=input.value;
	list.append(item);
	input.value="";
}
function change(){
  let size = 20;

    function zoomIn() {
        size += 2;
        document.getElementById("text").style.fontSize = size + "px";
    }

    function zoomOut() {
        size -= 2;
        document.getElementById("text").style.fontSize = size + "px";
    }
}

								
									
