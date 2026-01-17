let firstName=document.getElementById('fname')
let lastName=document.getElementById('lname')
let userEmail=document.getElementById('uemail')
let userPassword=document.getElementById('upass')



function claim(){

const inputs=document.querySelectorAll('.input-group');
inputs.forEach((group)=>{
const input=group.querySelector('input')
const errorIcon=group.querySelector('i')
const errorLabel=group.querySelector('label')
const inputWrapper=group.querySelector('.input-wrapper')
if(input.value.trim()==''){
  errorIcon.style.setProperty('display','block','important');
  errorLabel.style.display='block';
  inputWrapper.classList.add('error')
}else{
    errorIcon.style.display='none';
  errorLabel.style.display='none';
  inputWrapper.classList.remove('error')
}

})
}