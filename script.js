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
    let zoom = 1;

    function zoomIn() {
        zomm += 0.2;
        document.getElementById("image 2")
		.style.transform =
		"scale(" + zoom + ")";

    function zoomOut() {
		if(zoom >0.2) {
			zoom -= 0.2;
		}

        document.getElementById("image 2").style.transform=
		  "scale(" + zoom + ")";
    }
	}	

    
								
									
