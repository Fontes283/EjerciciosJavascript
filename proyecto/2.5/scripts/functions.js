function calcular() {

    let metros = parseFloat(document.getElementById("num1").value);
    let costo = parseFloat(document.getElementById("num2").value);
    let total = metros * costo;

    document.getElementById("resul").textContent = "El presupuesto es $" + total;

}