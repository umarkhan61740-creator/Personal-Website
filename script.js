// Smooth scroll animation

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

window.scrollTo({
top: target.offsetTop - 50,
behavior: "smooth"
});

});

});

// Welcome message

window.onload = function(){

setTimeout(function(){

alert("Welcome to Umar Khan Personal Website 🚀");

},1000);

};