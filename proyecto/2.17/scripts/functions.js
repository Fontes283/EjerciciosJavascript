function calcular() {

    let examen1 = parseFloat(document.getElementById("num1").value);

    let examen2 = parseFloat(document.getElementById("num2").value);

    let examen3 = parseFloat(document.getElementById("num3").value);

    let promedio = (examen1 * 0.25) + (examen2 * 0.25) + (examen3 * 0.50);

    document.getElementById("resul").textContent = "El promedio final es: " + promedio;

}