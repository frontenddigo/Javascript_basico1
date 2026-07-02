/*cadastro de filmes e series*/
const form = document.getElementById("formlista");
const listafilme = document.getElementById("listafs");
const contador = document.getElementById("contador");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nomefs = document.getElementById("nome").value;
    let genero = document.getElementById("genero").value;
    let ano = document.getElementById("ano").value;

    listafilme.innerHTML += `
        <div class="listafs">
            <h2>🎞️${nomefs}</h2>
            <p>🍿Gênero:${genero}</p>
            <p>📅Ano:${ano}</p>
             <button class="btnex" onclick="this.parentElement.remove(), atualizarContador()">
                Excluir
            </button>
    </div>
       
    `;
    atualizarContador();
});



function atualizarContador() {
    let total = document.querySelectorAll(".listafs").length;
    contador.textContent = total;
}

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("tema");
});

/*
  function alterarTitulo() {
            document.getElementById("titulo").innerText = 'Titulo alterado com javacript!';
        }

function mostrarMensagem(){
        alert(" A unica luta que se perde é a que se abandona ");
        }

function mostrarNome(){
    let nome= document.getElementById("nome").value;
    document.getElementById("resultado").innerText="Ola,"+nome+"!"
}

function verificarIdade(){
    let idade= Number(document.getElementById("idade").value);

    if (idade >=18){
        document.getElementById("resultado1").innerText = "voçe é maior de idade";
    }else{
        document.getElementById("resultado1").innerText = "voçe é de menor";
    }
    }

function trocarImagem(){
    document.getElementById("imagem").src="img/mao.jpg";
}

function esconderTexto(){
    document.getElementById("texto").style.display="none";
}function mostrarTexto(){
    document.getElementById("texto").style.display="block";
}

function criarParagrafo(){
    let novoParagrafo = document.createElement("p");
    novoParagrafo.innerText= "Do nada apareci aqui, culpa do javascript";
    document.getElementById("area").appendChild(novoParagrafo);
}

function removerAviso(){
    document.getElementById("aviso").remove();
}

 function calcularIMC() {
            let peso = Number(document.getElementById("peso").value);
            let altura = Number(document.getElementById("altura").value);

            let imc = peso / (altura * altura);

            document.getElementById("resultadoimc").innerText = "Seu IMC é: " + imc.toFixed(2);
        }

function adicionarTarefa(){
    let textoTarefa = document.getElementById("tarefa").value;
    if(textoTarefa===""){
        alert("digite uma tarefa antes de adicionar");
        return;
    }
    let item = document.createElement("li");
    item.innerText = textoTarefa;
    document.getElementById("lista").appendChild(item);
    document.getElementById("tarefa").value = "";
    
}       */