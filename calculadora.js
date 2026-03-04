function digitar(caractere) {

  let visor = document.getElementById("visor");

  if (visor.value === "0") {

    if (caractere === ".") {
      visor.value = "0.";
    } 
    else if (!isNaN(caractere)) {
      visor.value = caractere;
    } 
    else {
      visor.value += caractere;
    }

  } else {
    visor.value += caractere;
  }
}
     function limpar() {
    visor.value = "0";
   // document.getElementById("visor").value = "0";//
}

 //function apagar() {
    
  //  document.getElementById("visor").value = "0";
 //}
 function apagar() {
  visor.value = visor.value.slice(0, -1);
  if (visor.value === "") visor.value = "0";
}
    // function calcular() {
       //  let visor = document.getElementById("visor");

      //   let resultado = eval(visor.value);

     //    let expressao = visor.value; 
    
     //    adicionarHistorico(expressao, resultado);
      // }     
     
       //      if (resultado == Infinity) {

      // }
function calcular() {
    try {
        // Troca a vírgula por ponto antes de calcular
        let expressao = visor.value.replace(/,/g, '.');
        let resultado = eval(expressao);
        
        adicionarHistorico(visor.value, resultado);
        visor.value = resultado;
    } catch {
        visor.value = "Erro";
    }
}
    
     
 
function raiz() {
  try {
    let valor = parseFloat(visor.value.replace(',', '.'));
    let resultado = Math.sqrt(valor);

    adicionarHistorico("√" + valor, resultado);

    visor.value = resultado;
  } catch {
    visor.value = "Erro";
  }
}

function porcentagem() {
  try {
    let visor = document.getElementById("visor");
    let expressao = visor.value.replace(',', '.');

    let operadores = ['+', '-', '*', '/'];
    let operadorEncontrado = null;

    for (let op of operadores) {
      if (expressao.includes(op)) {
        operadorEncontrado = op;
        break;
      }
    }

    if (operadorEncontrado) {
      let partes = expressao.split(operadorEncontrado);

      if (partes.length < 2) return;

      let numeroBase = parseFloat(partes[0]);
      let numeroPorcentagem = parseFloat(partes[1]);

      if (isNaN(numeroBase) || isNaN(numeroPorcentagem)) return;

      let valorPorcentagem = (numeroBase * numeroPorcentagem) / 100;

      visor.value = numeroBase + operadorEncontrado + valorPorcentagem;

    } else {
      let valor = parseFloat(expressao);
      if (isNaN(valor)) return;

      visor.value = valor / 100;
    }

  } catch (erro) {
    console.log("Erro na porcentagem:", erro);
  }
}


function adicionarHistorico(expressao, resultado) {
  let item = document.createElement("li");
  item.textContent = expressao + " = " + resultado;
  listaHistorico.prepend(item);

}

function adicionarHistorico(expressao, resultado) {

  let listaHistorico = document.getElementById("listaHistorico");

  let item = document.createElement("li");
  item.textContent = expressao + " = " + resultado;

  if (expressao.includes("+")) {
    item.classList.add("soma");
  } else if (expressao.includes("-")) {
    item.classList.add("subtracao");
  } else if (expressao.includes("*")) {
    item.classList.add("multiplicacao");
  } else if (expressao.includes("/")) {
    item.classList.add("divisao");
  } else if (expressao.includes("%")) {
    item.classList.add("porcentagem");
  } else if (expressao.includes("√")) {
    item.classList.add("raiz");
  }

  listaHistorico.prepend(item);
}
function toggleHistorico() {
  document.getElementById("historico").classList.toggle("fechado");
}
    