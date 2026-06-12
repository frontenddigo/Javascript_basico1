
/*## 1. Maior entre dois números

let numero1 = Number(prompt("informe um numero de 1 a 10 "));
let numero2 = Number(prompt("informe um numero de 1 a 10 "));
if (numero1 >numero2)
{ 
    alert(numero1);
}
else{
    alert(numero2);
}

/*## 2. Número positivo ou negativo
let numero = Number(prompt("informe um numero"));
if (numero > 0){
    alert("positivo");
}
else{
    alert("negativo");
}

/*## 3. Identificação de sexo

let sexo = prompt("informe seu sexo (M ou F)").toLowerCase();
if (sexo ==="m"){
    alert("Masculino")
}
else if (sexo ==="f"){
    alert("Feminino")
}   
else{
    alert("Sexo inválido")
}

## 4. Vogal ou consoante
let letra = prompt("informe uma letra").toLowerCase();
if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u")
    
    alert("Vogal");
    else {
        alert("Consoante");
    }

    
## 5. Média de notas

 let nota = Number(prompt("informe a nota:"))

    if(nota >=7){
        alert("Aluno aprovado")
    }
    else if(nota >=10){
      alert("Aluno aprovado com maestria")
    }
    else (nota <7);
    {
        alert("Aluno aprovado")
    }

## 6. Maior de três números
let numero1 = Number(prompt("informe um numero de 1 a 10 "));
let numero2 = Number(prompt("informe um numero de 1 a 10 "));
let numero3 = Number(prompt("informe um numero de 1 a 10 "));           
if (numero1 > numero2 && numero1 > numero3){
    alert(numero1);
}               
else if (numero2 > numero1 && numero2 > numero3){
    alert(numero2);
}   
else {
    alert(numero3);
}   

## 7. Maior e menor de três números*/
let numero1 = Number(prompt("informe um numero de 1 a 10 "));
let numero2 = Number(prompt("informe um numero de 1 a 10 "));
let numero3 = Number(prompt("informe um numero de 1 a 10 "));           
let maior = numero1;
let menor = numero1;     
if (numero2 > maior){
    maior = numero2;
}   
if (numero3 > maior){
    maior = numero3;
}
if (numero2 < menor){
    menor = numero2;
}   
if (numero3 < menor){
    menor = numero3;
}           
alert("Maior: " + maior);
alert("Menor: " + menor);
