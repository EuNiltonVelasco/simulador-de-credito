document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // ELEMENTOS DA TELA
  // =========================
  const track = document.getElementById("track");

  const inputNome = document.getElementById("nome");
  const inputSalario = document.getElementById("salario");

  const btnAnalisar = document.getElementById("btn-analisar");
  const btnIrSimulacao = document.getElementById("btn-ir-simulacao");
  const btnSimular = document.getElementById("btn-simular");

  const mensagem = document.getElementById("mensagem");
  const msgEmprestimo = document.getElementById("msg-emprestimo");

  const inputEmprestimo = document.getElementById("emprestimo");

  const resNome = document.getElementById("res-nome");
  const resLimite = document.getElementById("res-limite");
  const resMin = document.getElementById("res-min");
  const resMax = document.getElementById("res-max");

  const tabela = document.getElementById("tabela");

  const contratoInfo = document.getElementById("contrato-info");
  const resumoFinal = document.getElementById("resumo-final");

  // =========================
  // ESTADO
  // =========================
  let state = {
    nome: "",
    salario: 0,
    limite: 0,
    min: 0,
    max: 0
  };

  // =========================
  // FUNÇÕES BASE
  // =========================
  function goTo(step) {
    track.style.transform = `translateX(-${step * 100}vw)`;
  }

  function money(v) {
    return v.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  // =========================
  // INPUTS
  // =========================
  inputNome.addEventListener("keydown", (e) => {
    if (e.key === "Enter") inputSalario.focus();
  });

  inputSalario.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btnAnalisar.click();
  });

  // =========================
  // ANÁLISE DE CRÉDITO
  // =========================
  btnAnalisar.addEventListener("click", () => {

    const nome = inputNome.value.trim();
    const salario = Number(inputSalario.value);

    mensagem.textContent = "";

    if (!nome) return mensagem.textContent = "Digite seu nome.";
    if (!salario || salario < 1000)
      return mensagem.textContent = "Salário mínimo R$ 1.000.";

    state.nome = nome;
    state.salario = salario;

    state.min = salario * 0.05;
    state.max = salario * 0.30;
    state.limite = salario * 12 * 0.333;

    // limites de parcelas
    state.nMinParcelas = Math.max(
      6,
      Math.floor(state.limite / (state.max - (state.limite * 0.02)))
    );

    state.nMaxParcelas = Math.min(
      36,
      Math.floor(state.limite / state.min)
    );

    // =========================
    // UI RESULTADO
    // =========================
    resNome.textContent = state.nome;
    resLimite.textContent = money(state.limite);
    resMin.innerHTML = `Parcela mínima exigida: <strong>${money(state.min)}</strong>`;
    resMax.innerHTML = `Parcela máxima permitida: <strong>${money(state.max)}</strong>`;

    // =========================
    // IA ANALISANDO (LOADING)
    // =========================
    mensagem.style.color = "#a855f7";

    let dots = 0;
    let progresso = 0;

    mensagem.textContent = "IA analisando seu perfil financeiro";

    let barra = document.getElementById("barra");

    // fallback seguro (não trava fluxo)
    if (!barra) {
      barra = { style: { width: "0%" } };
    }

    const loadingDots = setInterval(() => {
      dots = (dots + 1) % 4;
      mensagem.textContent = `IA analisando seu perfil financeiro${'.'.repeat(dots)}`;
    }, 400);

    const loadingBar = setInterval(() => {
      progresso = Math.min(progresso + 2, 100);
      barra.style.width = progresso + "%";
    }, 100);

    setTimeout(() => {

      clearInterval(loadingDots);
      clearInterval(loadingBar);

      barra.style.width = "100%";

      mensagem.textContent = "Análise concluída com sucesso. Redirecionando...";

      setTimeout(() => {
        goTo(1);
      }, 900);

    }, 5000);

  });

  // =========================
  // SIMULAÇÃO
  // =========================
  btnIrSimulacao.addEventListener("click", () => {
    goTo(2);
  });

  btnSimular.addEventListener("click", () => {

    const valor = Number(inputEmprestimo.value);

    msgEmprestimo.textContent = "";
    tabela.innerHTML = "";

    if (!valor || valor <= 0)
      return msgEmprestimo.textContent = "Digite um valor válido.";

    if (valor > state.limite)
      return msgEmprestimo.textContent =
        `Máximo permitido: ${money(state.limite)}`;

    let resultados = [];

    for (let i = state.nMinParcelas; i <= state.nMaxParcelas; i++) {

      const totalComJuros = valor * (1 + (0.02 * i));
      const parcela = totalComJuros / i;

      if (parcela >= state.min && parcela <= state.max) {
        resultados.push({ i, totalComJuros, parcela });
      }
    }

    resultados.sort((a, b) => a.parcela - b.parcela);

    if (resultados.length === 0) {
      return msgEmprestimo.textContent =
        "Nenhuma parcela disponível para seu perfil.";
    }

    let melhor = resultados[0];

    resultados.forEach(item => {

      const div = document.createElement("div");

      div.className =
        item.parcela === melhor.parcela
          ? "card-resultado melhor"
          : "card-resultado";

      div.innerHTML = `
        <div>
          <strong>${item.i}x</strong>
          <strong>${money(item.parcela)}</strong>
          <small>Total: ${money(item.totalComJuros)}</small>
        </div>
        <button onclick="escolher(${item.i}, ${item.totalComJuros}, ${item.parcela})">
          Escolher
        </button>
      `;

      tabela.appendChild(div);
    });

  });

  // =========================
  // CONTRATO FINAL
  // =========================
  window.escolher = function (parc, total, parcela) {

    contratoInfo.innerHTML = `
      <div style="background:#222;padding:20px;border-radius:10px;margin-top:20px;text-align:left;">
        <p><strong>Titular:</strong> ${state.nome}</p>
        <p><strong>Plano:</strong> ${parc} parcelas</p>
        <p><strong>Valor da Parcela:</strong> ${money(parcela)}</p>
        <p><strong>Custo Total:</strong> ${money(total)}</p>
        <p style="color:#4ade80;margin-top:10px;">✓ Crédito Aprovado!</p>
      </div>
    `;

    resumoFinal.innerHTML = `
      <button onclick="location.reload()" style="margin-top:20px;background:#444;">
        Nova Simulação
      </button>
    `;

    goTo(3);
  };

});