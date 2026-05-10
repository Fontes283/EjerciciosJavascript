function calcular() {

    let distancia = parseFloat(document.getElementById("num1").value);
    let velocidad = parseFloat(document.getElementById("num2").value);
    let tiempo = distancia / velocidad;

    document.getElementById("resul").textContent = "El tiempo de viaje es: " + tiempo + " horas";

}