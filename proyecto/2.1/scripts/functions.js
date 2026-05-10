function calcular() {

    let base = parseFloat(document.getElementById("num1").value);
    let altura = parseFloat(document.getElementById("num2").value);
    let area = (base * altura) / 2;

    document.getElementById("resul").textContent = "El área del triángulo es: " + area;

}