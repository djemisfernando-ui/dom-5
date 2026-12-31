
 
let btn= document.getElementById("btn")


let caxa1=[document.querySelector(".caxa1")]
let array =[...caxa1]
array.forEach((el)=>{
  el.addEventListener("click",(el)=>{
  let v= el.target.closest(".btn")
  v.classList.toggle("x")
 
  })
})
