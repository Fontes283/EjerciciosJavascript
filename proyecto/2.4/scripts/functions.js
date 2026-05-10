function calcular() {
    let horas = parseFloat(document.getElementById("num1").value);
    let costoHora = parseFloat(document.getElementById("num2").value);

    horas = Math.ceil(horas);

    let total = horas * costoHora;

    document.getElementById("resul").textContent = "El total a pagar es: $" + total;
}