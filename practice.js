
document.getElementById("btn").addEventListener("click",function(e){
e.preventDefault()
let phone=12;
let password=22;

let mobileValue=parseInt(document.getElementById("number-id").value)
let passValue=parseInt(document.getElementById("password-id").value)
console.log(typeof mobileValue);



if(phone===mobileValue && password===passValue){
window.location.href="./home/home.html"
    
}else{
    alert("please provide correct phone and password")
}

})