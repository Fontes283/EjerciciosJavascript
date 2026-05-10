function calcular() {

    let dias = parseFloat(document.getElementById("num1").value);

    let costo = parseFloat(document.getElementById("num2").value);

    let total = dias * costo;

    document.getElementById("resul").textContent = "El costo total de la estancia es: $" + total;

}