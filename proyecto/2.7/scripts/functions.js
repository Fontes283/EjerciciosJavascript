function calcular() {

    let kilometros = parseFloat(document.getElementById("num1").value);
    let costo = parseFloat(document.getElementById("num2").value);
    let total = kilometros * costo;

    document.getElementById("resul").textContent = "El costo del boleto es: $" + total;

}