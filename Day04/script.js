let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currMode = "Light";                                  // dark -> -< Light //

modeBtn.addEventListener("click", () => {
   // console.log("you are trying to change mode")
  if(currMode ==="light"){
    currMode ="dark";

    body.classList.add("dark");
    body.classList.remove("light");

   // document.querySelector("body").style.backgroundColor ="black";

  }else{
    currMode = "light";
    //document.querySelector("body").style.backgroundColor ="white";
    body.classList.add("light");
    body.classList.remove("dark");
  }
  console.log(currMode);

});