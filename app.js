let image = document.getElementById("image");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {

    if (btn.innerText === "ON") { 
        image.src = "anime_light.png"; 
        btn.innerText = "OFF";
    } else {
        image.src = "anime_dark.png";
        btn.innerText = "ON";
    }

});