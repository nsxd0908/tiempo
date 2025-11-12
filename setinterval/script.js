const Inicio = document.getElementById("inicio")
const Fin = document.getElementById("fin")

const Boton =  document.getElementById("Buton")
const spanDias = document.getElementById("Dia")
const spanHor = document.getElementById("Horas")
const spanMin = document.getElementById("Minutos")
const spanSeg = document.getElementById("Segundos")




function tiempoRestante(){
   

    const diferencia = new Date ( Fin.value).getTime() - new Date( Inicio.value).getTime()

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24))
    
    const horas = Math.floor((diferencia / (1000 * 60 *60 )) % 24)
    
    const minutos = Math.floor((diferencia / (1000 * 60) % 60))
    
    const segundos = Math.floor ((diferencia / (1000)) % 60)
    

    spanDias.textContent = dias

    spanHor.textContent = horas
    
    spanMin.textContent = minutos
    
    spanSeg.textContent = segundos
}


Boton.addEventListener ("click", tiempoRestante )

tiempoRestante()
