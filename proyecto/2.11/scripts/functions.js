function calcular(){
    let KW = parseFloat(document.getElementById("num1").value);
    
    let costo = parseFloat(document.getElementById("num2").value);
    
    const result = KW * costo;
    
    document.getElementById("resul").textContent = "El pago total es $" + result;

}