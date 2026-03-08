let title = document.querySelector(".title");
let leaf1 = document.querySelector(".leaf1");
let leaf2 = document.querySelector(".leaf2");
let bush2 = document.querySelector(".bush2");
let mount1 = document.querySelector(".mount1");
let mount2 = document.querySelector(".mount2");

document.addEventListener("scroll", () => {
  let scrollValue = window.scrollY;
  title.style.marginTop = scrollValue + "px";
  leaf1.style.marginLeft = -scrollValue + "px"; //Leaf in left
  leaf2.style.marginLeft = scrollValue + "px"; //Leaf in left
  bush2.style.marginBottom = -scrollValue + "px";
  mount1.style.marginBottom = -scrollValue + "px";
});
