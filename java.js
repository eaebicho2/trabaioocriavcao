// ---------------------------
// DESTACAR BOTÕES ATIVOS NO MENU INFERIOR
// ---------------------------
document.addEventListener("DOMContentLoaded", () => {
  const botoes = document.querySelectorAll(".lista li"); // Seleciona todos os itens da lista do menu inferior
  botoes.forEach((botao) => {
    botao.addEventListener("click", () => { // Quando clicar em um botão
      botoes.forEach(b => b.classList.remove("ativo")); // Remove a classe 'ativo' de todos
      botao.classList.add("ativo"); // Adiciona a classe 'ativo' apenas no clicado
    });
  });
});


// ---------------------------
// SISTEMA DE CADASTRO
// ---------------------------
document.addEventListener("DOMContentLoaded", function() {
  const btnCadastrar = document.getElementById("btnCadastrar");
  const email = document.getElementById("email");
  const confirmEmail = document.getElementById("confirmemail");
  const senha = document.getElementById("senha");
  const confirmaSenha = document.getElementById("confirmesenha");

  if (btnCadastrar) { // Garante que está na página de cadastro
    const msg = document.createElement("p"); // Cria um elemento <p> para mensagens de erro/sucesso
    msg.style.marginTop = "10px";
    msg.style.fontWeight = "600";
    msg.style.transition = "0.3s";
    document.querySelector(".cadastro").appendChild(msg); // Adiciona a mensagem abaixo do formulário

    btnCadastrar.addEventListener("click", function() {
      msg.textContent = "";
      msg.style.color = "red";

      // Verifica se todos os campos estão preenchidos
      if (!email.value || !confirmEmail.value || !senha.value || !confirmaSenha.value) {
        msg.textContent = "Preencha todos os campos!";
        return;
      }

      // Valida o formato do e-mail
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexEmail.test(email.value)) {
        msg.textContent = "Digite um e-mail válido!";
        return;
      }

      // Compara se os e-mails coincidem
      if (email.value.trim() !== confirmEmail.value.trim()) {
        msg.textContent = "Os e-mails não coincidem!";
        return;
      }

      // Compara se as senhas coincidem
      if (senha.value !== confirmaSenha.value) {
        msg.textContent = "As senhas não coincidem!";
        return;
      }

      // Impede cadastro duplicado (mesmo e-mail)
      if (localStorage.getItem(email.value.trim())) {
        msg.textContent = "Este e-mail já está cadastrado!";
        return;
      }

      // Cria o objeto do usuário e salva no LocalStorage
      const usuario = {
        email: email.value.trim(),
        senha: senha.value.trim(),
      };
      localStorage.setItem(email.value.trim(), JSON.stringify(usuario));

      // Mostra mensagem de sucesso e redireciona
      msg.style.color = "green";
      msg.textContent = "Cadastro realizado com sucesso!";
      setTimeout(() => {
        window.location.href = "login.html"; // Vai para tela de login
      }, 1500);
    });
  }
});


// ---------------------------
// SISTEMA DE LOGIN
// ---------------------------
document.addEventListener("DOMContentLoaded", function () {
  const botaoEntrar = document.querySelector('input[type="button"]');
  const emailInput = document.getElementById("email");
  const senhaInput = document.getElementById("senha");

  if (botaoEntrar) { // Só executa se o botão existir (evita erro em outras páginas)
    botaoEntrar.addEventListener("click", function () {
      const email = emailInput.value.trim();
      const senha = senhaInput.value.trim();
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      // Validações básicas
      if (email === "" || senha === "") {
        alert("Por favor, preencha todos os campos.");
        return;
      }

      if (!emailValido) {
        alert("Por favor, insira um e-mail válido.");
        return;
      }

      // Busca o usuário no LocalStorage
      const usuarioSalvo = localStorage.getItem(email);
      if (!usuarioSalvo) {
        alert("Usuário não encontrado. Faça o cadastro primeiro!");
        return;
      }

      const usuario = JSON.parse(usuarioSalvo);
      if (usuario.senha !== senha) {
        alert("Senha incorreta!");
        return;
      }

      // Guarda o usuário logado e redireciona
      localStorage.setItem("usuarioAtivo", JSON.stringify(usuario));
      alert("Login realizado com sucesso!");
      window.location.href = "index.html";
    });
  }
});


// ---------------------------
// SISTEMA DE SELEÇÃO DE VIAGEM (página principal de caronas)
// ---------------------------
document.addEventListener("DOMContentLoaded", function () {
  const selectDe = document.getElementById("opcoes");
  const selectPara = document.getElementById("opcao2");
  const selectPassageiros = document.getElementById("passageiro");
  const preco = document.querySelector(".dinheiro");

  // Muda o preço com base no número de passageiros
  selectPassageiros.addEventListener("change", () => {
    if (selectPassageiros.value === "4") {
      preco.textContent = "R$20–118";
    } else {
      preco.textContent = "R$10–59";
    }
  });

  // (obs: o botão "botao" deveria ser definido antes, ou isso causará erro)
  botao.addEventListener("click", () => {
    const de = selectDe.value;
    const para = selectPara.value;
    const passageiros = selectPassageiros.value;

    // Validações
    if (!de || !para || !passageiros) {
      alert("Por favor, preencha todos os campos antes de continuar!");
      return;
    }

    if (de === para) {
      alert("Os locais de origem e destino devem ser diferentes!");
      return;
    }

    alert("Busca realizada com sucesso!");
  });
});


// ---------------------------
// SISTEMA DE CHAT (corrigido para salvar mensagens por página)
// ---------------------------

// Seleciona os elementos principais do chat
const input = document.querySelector(".barradedigitação input");
const botaoAudio = document.querySelector(".audio img");
const botaoImagem = document.querySelector(".imagem img");

// Cria uma chave única para o localStorage, baseada no nome da página
const nomePagina = window.location.pathname.split("/").pop(); // ex: "chat.html"
const chaveMensagens = `mensagens_chat_${nomePagina}`; // ex: "mensagens_chat_chat.html"

// Quando a página carrega, restaura as mensagens específicas dela
window.addEventListener("load", () => {
  const mensagensSalvas = JSON.parse(localStorage.getItem(chaveMensagens)) || [];
  mensagensSalvas.forEach(msg => mostrarMensagem(msg.texto, msg.tipo, false));
});

// Função que mostra as mensagens no chat
function mostrarMensagem(texto, tipo, salvar = true) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add(tipo === "usuario" ? "minhamensagem" : "mensagembluzão");

  if (tipo === "usuario") {
    msgDiv.innerHTML = `
      <div class="actualminhamensagem">
        <p>${texto}</p>
      </div>
      <p class="hora">${horaAtual()}</p>
    `;
  } else {
    msgDiv.innerHTML = `
      <div class="imgblusao">
        <img src="img/_image.webp">
      </div>
      <div class="actualmensagem">
        <p>${texto}</p>
      </div>
      <p class="hora">${horaAtual()}</p>
    `;
  }

  // Insere a nova mensagem antes da barra de digitação
  document.body.insertBefore(msgDiv, document.querySelector(".barradedigitação"));
  if (salvar) salvarMensagem(texto, tipo); // só salva se for uma nova mensagem
  window.scrollTo(0, document.body.scrollHeight);
}

// Detecta Enter no input para enviar mensagem
if (input) {
  input.addEventListener("keypress", e => {
    if (e.key === "Enter" && input.value.trim() !== "") {
      const texto = input.value.trim();
      mostrarMensagem(texto, "usuario");
      input.value = "";

      // Simula resposta automática do "Bluzão"
      setTimeout(() => {
        mostrarMensagem(respostaAleatoria(), "bluzao");
      }, 1000);
    }
  });
}

// Função que retorna a hora atual formatada
function horaAtual() {
  const agora = new Date();
  const hora = agora.getHours().toString().padStart(2, "0");
  const min = agora.getMinutes().toString().padStart(2, "0");
  return `${hora}:${min}`;
}

// Salva mensagens específicas desta página no localStorage
function salvarMensagem(texto, tipo) {
  const mensagens = JSON.parse(localStorage.getItem(chaveMensagens)) || [];
  mensagens.push({ texto, tipo });
  localStorage.setItem(chaveMensagens, JSON.stringify(mensagens));
}

// Gera respostas aleatórias do Bluzão
function respostaAleatoria() {
  const respostas = [
    "Eae mano!",
    "Haha, tá de brincadeira?",
    "Sou um cara simples.",
    "Manda o zap aí!",
    "KKKKKKKKKK",
    "Tô ocupado agora."
  ];
  return respostas[Math.floor(Math.random() * respostas.length)];
}
