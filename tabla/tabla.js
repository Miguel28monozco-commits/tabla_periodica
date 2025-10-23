// const imagen=document.getElementById('prueva');
// // const imagen1=document.getElementById('imagen1');
// const oxigeno=document.getElementById('');
 const gota=document.getElementById('gota');
  const glovito=document.getElementById('gglobo');
//  const globo=dicument.getElementById('globo');

//  imagen.addEventListener("click",()=>{  
//     gota.style.animationName="animaciongota";
//     gota.style.animationDuration="3s";
//     gota.style.animationTimingFunction=" ease-in-out";
//     gota.style.animationIterationCount="infinite";


//     globo.style.animationName="animaciongota";
//     globo.style.animationDuration="3s";
//     globo.style.animationTimingFunction=" ease-in-out";
//     globo.style.animationIterationCount="infinite";
// });
// imagen1.addEventListener("click",()=>{
//     gota.style.animationIterationCount="0";
// });

// function deteneranimaciongota(){
//     gota.style.animationIterationCount="0";
//     globo.style.animationIterationCount="0";
// }

const liquidos= document.getElementsByClassName('prueva');

// const gaseoso= document.getElementByIdClassName('gaseoso');

for (let i = 0; i < liquidos.length; i++) {
    liquidos[i].addEventListener("click", () => {
        alert("hola");
        gota.style.animation = "animaciongota";
        gota.style.animationDuration = "2s";
        gota.style.animationIterationCount = "infinite";
        gota.style.animationTimingFunction = "ease-in-out";
     });
 }

const gases= document.getElementsByClassName('gaseoso');

for (let i = 0; i < gases.length; i++) {
    gases[i].addEventListener("click", () => {
        alert("hola");
        globo.style.animation = "animacionglobo";
        globo.style.animationDuration = "2s";
        globo.style.animationIterationCount = "infinite";
        globo.style.animationTimingFunction = "ease-in-out";
     });
 }

document.getElementById('botonSubida').addEventListener("click", detenerGotaYSubirGlobo);


  




