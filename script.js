function calculo(){
    //Entrada
    const peso = document.getElementById("peso").value;
    const altura = document.getElementById("altura").value;

    // Verificação
    if (peso === "" || altura === "") {
        alert("Por favor, preencha os campos de peso e altura corretamente.");
        return; // para a execução da função aqui
    }

    // Conversão para números
    const pesoNum = Number(peso);
    const alturaNum = Number(altura);

    //Processamento
    const imc = pesoNum / (alturaNum * alturaNum);

    //Saída Valor do IMC
    document.getElementById("resultado").textContent = "O valor do seu IMC é: " + imc;

    // Saída Classificação do IMC
    if(imc < 18.5) {
        document.getElementById("classificacao").textContent = "Você está abaixo do peso!";
    } else if (imc >= 18.5 && imc < 25) {
        document.getElementById("classificacao").textContent = "Seu peso é normal";
    } else if (imc >= 25 && imc < 30) {
        document.getElementById("classificacao").textContent = "Você está com sobrepeso";
    } else {
        document.getElementById("classificacao").textContent = "Você está com obesidade!"; 
    }
}

