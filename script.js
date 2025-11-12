const spanDias = document.getElementById("dias")
const spanHor = document.getElementById("horas")
const spanMin = document.getElementById("minutos")
const spanSeg = document.getElementById("segundos")


function tiempoRestante(){
    const ahora = Date.now()
    const newyear = new Date("Jan 01 2026").getTime()

    const diferencia = newyear - ahora

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24))
    const horas = Math.floor((diferencia / (1000 * 60 *60 )) % 24)
    const minutos = Math.floor((diferencia / (1000 * 60) % 60))
    const segundos = Math.floor ((diferencia / (1000)) % 60)
    
    spanDias.textContent = dias
    spanHor.textContent = horas
    spanMin.textContent = minutos
    spanSeg.textContent = segundos
}



tiempoRestante()