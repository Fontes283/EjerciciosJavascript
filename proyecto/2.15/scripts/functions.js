function calcular(){

    let r = parseFloat(document.getElementById("num1").value);

    let i = parseFloat(document.getElementById("num2").value);
    let v = r * i;
    let p = v * i;

    document.getElementById("resul").textContent = "Voltaje: " + v + "Potencia: " + p;

}