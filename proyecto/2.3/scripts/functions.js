function calcular() {
    let anioNacimiento = parseFloat(document.getElementById("num1").value);
    let anioActual = new Date().getFullYear();

    let edad = anioActual - anioNacimiento;

    document.getElementById("resul").textContent = "La edad es: " + edad + " años";
}