function updateDate(){
   const now=new Date();
   let hours=now.getHours();
   let mins=now.getMinutes();
   let sec=now.getSeconds();
   let ampm=hours>= 12 ? "PM" : "AM";
   hours=hours%12;
   hours=hours===0 ? 12:hours;
   hours=hours<10 ? "0"+hours:hours;
   mins=mins<10 ? "0"+mins:mins;
   sec=sec<10 ? "0"+sec:sec;
   document.getElementById("hours").textContent=hours;
   document.getElementById("mins").textContent=mins;
   document.getElementById("sec").textContent=sec;
   
}
updateDate();
setInterval(updateDate,1000);