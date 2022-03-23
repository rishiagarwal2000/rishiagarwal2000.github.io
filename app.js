const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".my-nav-links");
const links = document.querySelectorAll(".my-nav-links li");
const body = document.body;
var about = document.getElementById("about")


 // To disable scrolling when opening Navbar
 function disableScroll() { 
  // Get the current page scroll position 
  scrollTop = window.pageYOffset || document.documentElement.scrollTop; 
  scrollLeft = window.pageXOffset || document.documentElement.scrollLeft, 

      // if any scroll is attempted, set this to the previous value 
      window.onscroll = function() { 
          window.scrollTo(scrollLeft, scrollTop); 
      }; 
} 

function enableScroll() { 
  window.onscroll = function() {}; 
} 

hamburger.addEventListener("click", () => {
  body.classList.toggle("stop");
  navLinks.classList.toggle("open");
  links.forEach(link => {
    link.classList.toggle("fade");
  });
});

links.forEach(link => {
  link.addEventListener("click", () => {
    body.classList.remove("stop");
    navLinks.classList.remove("open");
    links.forEach(link => {
      link.classList.remove("fade");
    });
    // sleep(3000)
    // about.scrollIntoView();
  });
});

function sleep(milliseconds) {
  const date = Date.now();
  let currentDate = null;
  do {
    currentDate = Date.now();
  } while (currentDate - date < milliseconds);
}