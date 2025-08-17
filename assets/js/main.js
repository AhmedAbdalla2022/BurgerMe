/* side Bar */
function showSidebar(){
    document.getElementById('sideBar').style.display ='flex'
    document.getElementById('sideBar').style.width ='150px'
    document.getElementById('sideBar').style.width ='150px'
    document.getElementById('sideBar').style.alignItems ='end'
    document.getElementById('showBtn').style.display ='none'
    document.getElementById('logo').style.alignSelf ='start'
    
};
function hideSidebar(){
    document.getElementById('sideBar').style.display ='none'
    document.getElementById('showBtn').style.display='flex'
}
/* all btn */
document.getElementById('all-btn').addEventListener('click', function(){
  const burger= document.querySelectorAll(['.burger' ,'.drinks' ,'.dessert'])
  burger.forEach(burger => {
    burger.style.display ="grid"
  })  
})
/* burger btn */
document.getElementById('burger-btn').addEventListener('click', function(){
  const hideDD= document.querySelectorAll(['.drinks' ,'.dessert'])
  const showBurger = document.querySelectorAll(['.burger'])
  hideDD.forEach(hideDD => {
    hideDD.style.display ="none"
  });  
  showBurger.forEach(showBurger => {
    showBurger.style.display ="grid"
  });  
})

/* desert btn */
document.getElementById('deserts-btn').addEventListener('click', function(){
  const hideDD= document.querySelectorAll(['.drinks' ,'.burger'])
  const showDessert= document.querySelectorAll(['.dessert'])
  hideDD.forEach(hideDD => {
    hideDD.style.display ="none"
  })  
  showDessert.forEach(showDessert => {
    showDessert.style.display ="grid"
  })  
})

/* drinks-btn */
document.getElementById('drinks-btn').addEventListener('click', function(){
  const hideDD= document.querySelectorAll(['.dessert' ,'.burger'])
  const showDessert= document.querySelectorAll(['.drinks'])
  hideDD.forEach(hideDD => {
    hideDD.style.display ="none"
  })  
  showDessert.forEach(showDessert => {
    showDessert.style.display ="grid"
  })  
})

/* Count Down */

let countDownDate = new Date("Dec 31, 2025 23:59:59").getTime();
let counter = setInterval(() => {
  let dateNow = new Date().getTime();
  let dateDiff = countDownDate - dateNow;
  let days = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((dateDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((dateDiff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((dateDiff % (1000 * 60)) / 1000);

  document.querySelector("#days").innerHTML = days < 10 ? `0${days}` : days;
  document.querySelector("#hours").innerHTML = hours < 10 ? `0${hours}` : hours;
  document.querySelector("#minutes").innerHTML = minutes < 10 ? `0${minutes}` : minutes;
  document.querySelector("#seconds").innerHTML = seconds < 10 ? `0${seconds}` : seconds;

  if (dateDiff < 0) {
    clearInterval(counter);
  }
}, 1000);

/* testimonials */
var myIndex = 0;
carousel();
function carousel() {
  var i;
  var x = document.getElementsByClassName("person");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  myIndex++;
  if (myIndex > x.length) {myIndex = 1}    
  x[myIndex-1].style.display = "flex";  
  setTimeout(carousel, 5000); // Change image every 2 seconds
}