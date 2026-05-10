function calcular(){

    let sueldo = parseFloat(document.getElementById("num1").value);

    let ahorroSemanal = sueldo * 0.15;

    let ahorroMensual = ahorroSemanal * 4;

    let ahorroAnual = ahorroMensual * 12;

    document.getElementById("resul").textContent = "El ahorro anual es $" + ahorroAnual;

}