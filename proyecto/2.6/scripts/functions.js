function calcular() {

    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let hipotenusa = Math.sqrt((a * a) + (b * b));

    document.getElementById("resul").textContent = "La hipotenusa es: " + hipotenusa;

}