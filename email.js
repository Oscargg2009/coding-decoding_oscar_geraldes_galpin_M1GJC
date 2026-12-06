function ValidateEmail(input) { 
 var validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/; 
 if (input.value.match(validRegex)) { 
  alert("I share you these informations right now!"); 
  document.form1.text1.focus(); 
 return true; 
 } else { 
  alert("I think it is not your email adress... retry !"); 
  document.form1.text1.focus(); 
 return false; 
 } 
} 