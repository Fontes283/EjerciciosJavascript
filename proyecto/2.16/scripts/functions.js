function calcular(){

    let lado = parseFloat(document.getElementById("num1").value);

    const result = lado * lado;

    document.getElementById("resul").textContent = "El área del cuadrado es: " + result;

}