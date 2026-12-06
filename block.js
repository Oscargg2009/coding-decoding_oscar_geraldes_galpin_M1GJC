function Change_d1(){ 
   let d1 = document.getElementById("d1"); 
   let b1 = document.getElementById("b1"); 
    
   if(getComputedStyle(d1).display != "none"){ 
    d1.style.display = "none"; 
    b1.value="Come on reveal the charts !"; 
    }  
   else { 
    d1.style.display = "block"; 
    b1.value="Let's focus on the graph first no ?"; 
    } 
  }