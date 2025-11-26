let btnEle = document.querySelector(".btn")
let imgEle=document.getElementById("qr-img")
let boxEle=document.getElementById("img-box")
let textEle=document.getElementById("qr-text")


btnEle.addEventListener("click",()=>{
    if(textEle.value.length > 0)
    {
        imgEle.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${textEle.value}`

        boxEle.classList.add("show-img")
    }



})


