const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
document.body.classList.toggle("dark");
};

document.querySelectorAll("a[href^='#']").forEach(link => {
link.onclick = function(e){
e.preventDefault();
document.querySelector(this.getAttribute("href"))
.scrollIntoView({behavior:"smooth"});
};
});