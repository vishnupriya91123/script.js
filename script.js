function change(){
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

}