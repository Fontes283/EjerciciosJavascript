function calcular(){

    let pesos = parseFloat(document.getElementById("num1").value);
    let tipoCambio = parseFloat(document.getElementById("num2").value);

    let dolares = pesos / tipoCambio;

    document.getElementById("resul").textContent = "Se pueden comprar " + dolares.toFixed(2) + " dólares";

}