const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");
 

document.addEventListener("click", (e) => {
    if (e.target.closest(".sobre")||
    e.target.matches(".solapa-derecha") ||
    e.target.matches(".solapa-derecha") ||
    e.target.matches(".corazon")){
        envoltura.classList.toggle("abierto");
     
        if (!carta.classList.contains("abierta")){
            setTimeout(()=>{
                carta.classList.add("mostrar-carta");

                 setTimeout(()=>{
                carta.classList.remove("mostrar-carta");
                carta.classList.add("abierta");
            }, 500);
            }, 1000);
    }
    else {
    if (carta.classList.contains("abierta")) {

        carta.classList.add("cerrando-carta");

        setTimeout(() => {
            carta.classList.remove("abierta");
            carta.classList.remove("cerrando-carta");
            envoltura.classList.remove("abierto");
        }, 500);
        }
        }
    }
})