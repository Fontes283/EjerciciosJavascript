function calcular(){
    let precio = parseFloat(document.getElementById("num1").value);
    
    let descuento = precio * 0.20;

    let precioDescuento = precio - descuento;

    let iva = precioDescuento * 0.15;

    let total = precioDescuento + iva;
    
    document.getElementById("resul").textContent = "El precio con descuento $" + precioDescuento + "precio final $" + total;

}