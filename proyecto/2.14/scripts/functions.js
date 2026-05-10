function calcular(){

    let dias = parseFloat(document.getElementById("num1").value);

    let hotel = parseFloat(document.getElementById("num2").value);

    let comida = parseFloat( document.getElementById("num3").value);

    let otros = 100;
    let totalHotel = dias * hotel;
    let totalComida = dias * comida;
    let totalOtros = dias * otros;
    let total = totalHotel + totalComida + totalOtros;

    document.getElementById("resul").textContent = "Hotel: $" + totalHotel + "Comida: $" + totalComida + "Otros: $" + totalOtros + "Total cheque: $" + total;

}