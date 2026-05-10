function calcular() {

    let edad = parseFloat(document.getElementById("num1").value);
    let meses = edad * 12;
    let semanas = edad * 52;
    let dias = edad * 365;
    let horas = dias * 24;

    document.getElementById("resul").textContent = "Meses: " + meses + "Semanas: " + semanas +"Dias: " + dias + " Horas: " + horas;

}