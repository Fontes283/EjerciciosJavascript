function calcular() {

    let minutos = parseFloat(document.getElementById("num1").value);

    let costo = parseFloat(document.getElementById("num2").value);

    let total = minutos * costo;

    document.getElementById("resul").textContent = "El costo de la llamada es: $" + total;

}