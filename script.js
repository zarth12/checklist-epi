// ═══════════════════════════════════════════════════════════════
// script.js — Checklist EPI e Manutenção
//
// Funcionalidades:
//   - Duas abas: EPI e Manutenção
//   - Checkboxes com contagem em tempo real
//   - Barra de progresso visual
//   - Geração de resumo em texto para copiar
//   - Salvar estado no localStorage (não perde ao fechar)
// ═══════════════════════════════════════════════════════════════

// ── Dados dos colaboradores e itens ──────────────────────────────
// Em um projeto real, isso viria de um banco de dados.
// Aqui é fixo no código para manter simples e sem servidor.

const COLABORADORES = [
    { nome: "João Silva", setor: "Produção" },
    { nome: "Maria Santos", setor: "Manutenção" },
    { nome: "Pedro Oliveira", setor: "Produção" },
    { nome: "Ana Costa", setor: "Almoxarifado" },
];

// Itens de EPI que cada colaborador precisa receber
const ITENS_EPI = [
    "Capacete de segurança",
    "Luvas de proteção",
    "Óculos de proteção",
    "Botas de segurança",
    "Protetor auricular",
    "Colete refletivo",
];

// Itens de checklist de manutenção
const ITENS_MANUTENCAO = [
    "Verificar lubrificação",
    "Verificar correias",
    "Verificar parafusos",
    "Limpar filtros",
    "Testar sistema de parada",
    "Inspecionar cabeçotes",
];

// ── Estado da aplicação ──────────────────────────────────────────
// Guarda quais itens estão marcados para cada modo.
// Formato: { "epi": { "João Silva": [0, 2, 5], ... }, ... }

let estado = {
    epi: {},
    manutencao: {},
    modoAtual: "epi",
};

// ── Inicialização ────────────────────────────────────────────────
// Carrega dados do localStorage (se existirem) e renderiza a tela.

document.addEventListener("DOMContentLoaded", () => {
    carregarEstado();
    renderizarLista();
    atualizarProgresso();
    configurarEventos();
});

// ── Carregar estado do localStorage ──────────────────────────────
// O localStorage guarda dados como string (JSON).
// Precisamos converter de volta para objeto.

function carregarEstado() {
    const salvo = localStorage.getItem("checklist_estado");
    if (salvo) {
        try {
            estado = JSON.parse(salvo);
            // Garantir que todas as chaves existem
            if (!estado.epi) estado.epi = {};
            if (!estado.manutencao) estado.manutencao = {};
            if (!estado.modoAtual) estado.modoAtual = "epi";
        } catch (e) {
            console.warn("Erro ao carregar estado salvo. Usando padrão.", e);
        }
    }
}

// ── Salvar estado no localStorage ────────────────────────────────
// Chamada toda vez que um checkbox é marcado/desmarcado.

function salvarEstado() {
    localStorage.setItem("checklist_estado", JSON.stringify(estado));
}

// ── Renderizar lista de itens ────────────────────────────────────
// Cria os cards de colaboradores com checkboxes para cada item.

function renderizarLista() {
    const modo = estado.modoAtual;
    const itens = modo === "epi" ? ITENS_EPI : ITENS_MANUTENCAO;
    const container = document.getElementById(`lista-${modo}`);
    const outroContainer = document.getElementById(
        modo === "epi" ? "lista-manutencao" : "lista-epi"
    );

    // Esconder a lista do outro modo
    outroContainer.style.display = "none";
    container.style.display = "flex";

    // Limpar conteúdo anterior
    container.innerHTML = "";

    // Criar um card para cada colaborador
    COLABORADORES.forEach((colab) => {
        const card = criarCardColaborador(colab, itens, modo);
        container.appendChild(card);
    });
}

// ── Criar card de colaborador ────────────────────────────────────
// Monta o HTML de um colaborador com seus itens.

function criarCardColaborador(colab, itens, modo) {
    const card = document.createElement("div");
    card.className = "colaborador";

    // Verificar quantos itens já estão marcados
    const marcados = estado[modo][colab.nome] || [];
    const total = itens.length;
    const feitos = marcados.length;
    const completo = feitos === total;

    // Cabecalho com nome e status
    const cabecalho = document.createElement("div");
    cabecalho.className = "colaborador__cabecalho";
    cabecalho.innerHTML = `
        <span class="colaborador__nome">${colab.nome}</span>
        <span class="colaborador__status ${completo ? "completo" : ""}">
            ${feitos}/${total} ${completo ? "✓" : ""}
        </span>
    `;
    card.appendChild(cabecalho);

    // Lista de itens com checkboxes
    const listaItens = document.createElement("div");
    listaItens.className = "colaborador__itens";

    itens.forEach((item, index) => {
        const itemEl = document.createElement("label");
        itemEl.className = "item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "item__checkbox";
        checkbox.checked = marcados.includes(index);

        // Quando o checkbox muda, salvar estado e atualizar UI
        checkbox.addEventListener("change", () => {
            alternarItem(colab.nome, index, checkbox.checked, modo);
        });

        const texto = document.createElement("span");
        texto.className = "item__texto";
        texto.textContent = item;

        itemEl.appendChild(checkbox);
        itemEl.appendChild(texto);
        listaItens.appendChild(itemEl);
    });

    card.appendChild(listaItens);
    return card;
}

// ── Alternar item marcado/desmarcado ─────────────────────────────
// Adiciona ou remove o index do array de marcados.

function alternarItem(colaborador, index, marcado, modo) {
    if (!estado[modo][colaborador]) {
        estado[modo][colaborador] = [];
    }

    const marcados = estado[modo][colaborador];

    if (marcado) {
        // Adicionar se não existir
        if (!marcados.includes(index)) {
            marcados.push(index);
        }
    } else {
        // Remover se existir
        const posicao = marcados.indexOf(index);
        if (posicao > -1) {
            marcados.splice(posicao, 1);
        }
    }

    salvarEstado();
    atualizarProgresso();
    renderizarLista(); // Re-renderizar para atualizar status dos cards
}

// ── Atualizar barra de progresso ─────────────────────────────────
// Calcula o total de itens marcados vs. total de itens possíveis.

function atualizarProgresso() {
    const modo = estado.modoAtual;
    const itens = modo === "epi" ? ITENS_EPI : ITENS_MANUTENCAO;

    let totalMarcados = 0;
    let totalPossiveis = 0;

    COLABORADORES.forEach((colab) => {
        const marcados = estado[modo][colab.nome] || [];
        totalMarcados += marcados.length;
        totalPossiveis += itens.length;
    });

    const percentual = totalPossiveis > 0
        ? Math.round((totalMarcados / totalPossiveis) * 100)
        : 0;

    // Atualizar texto do contador
    document.getElementById("contador").textContent =
        `${totalMarcados} de ${totalPossiveis} itens concluídos`;

    // Atualizar percentual
    document.getElementById("percentual").textContent = `${percentual}%`;

    // Atualizar barra de progresso
    const barra = document.getElementById("barra-progresso");
    barra.style.width = `${percentual}%`;

    // Mudar cor da barra para verde quando completo
    if (percentual === 100) {
        barra.classList.add("completa");
    } else {
        barra.classList.remove("completa");
    }
}

// ── Gerar resumo em texto ────────────────────────────────────────
// Monta um texto organizado mostrando o que falta para cada pessoa.

function gerarResumo() {
    const modo = estado.modoAtual;
    const itens = modo === "epi" ? ITENS_EPI : ITENS_MANUTENCAO;
    const tituloModo = modo === "epi" ? "EPI" : "Manutenção";

    let resumo = `CHECKLIST DE ${tituloModo.toUpperCase()}\n`;
    resumo += `Data: ${new Date().toLocaleDateString("pt-BR")}\n`;
    resumo += `${"=".repeat(40)}\n\n`;

    COLABORADORES.forEach((colab) => {
        const marcados = estado[modo][colab.nome] || [];
        const pendentes = itens.filter((_, i) => !marcados.includes(i));
        const total = itens.length;

        if (pendentes.length === 0) {
            resumo += `${colab.nome}: COMPLETO (${total}/${total})\n`;
        } else {
            resumo += `${colab.nome}: faltam ${pendentes.join(", ")}\n`;
            resumo += `  (${marcados.length}/${total} concluídos)\n`;
        }
    });

    resumo += `\n${"=".repeat(40)}\n`;
    resumo += `Gerado automaticamente por Checklist Operacional`;

    return resumo;
}

// ── Configurar eventos dos botões ────────────────────────────────
// Liga os botões às suas funções.

function configurarEventos() {
    // Trocar abas
    document.getElementById("tab-epi").addEventListener("click", () => {
        trocarModo("epi");
    });

    document.getElementById("tab-manutencao").addEventListener("click", () => {
        trocarModo("manutencao");
    });

    // Gerar resumo
    document.getElementById("btn-resumo").addEventListener("click", () => {
        const texto = gerarResumo();
        document.getElementById("texto-resumo").value = texto;
        document.getElementById("caixa-resumo").style.display = "block";
    });

    // Copiar resumo
    document.getElementById("btn-copiar").addEventListener("click", () => {
        const texto = document.getElementById("texto-resumo");
        texto.select();
        navigator.clipboard.writeText(texto.value).then(() => {
            const btn = document.getElementById("btn-copiar");
            btn.textContent = "Copiado!";
            btn.classList.add("copiado");
            setTimeout(() => {
                btn.textContent = "Copiar";
                btn.classList.remove("copiado");
            }, 2000);
        });
    });

    // Limpar tudo
    document.getElementById("btn-limpar").addEventListener("click", () => {
        if (confirm("Tem certeza que deseja limpar todas as marcações?")) {
            estado[estado.modoAtual] = {};
            salvarEstado();
            renderizarLista();
            atualizarProgresso();
            document.getElementById("caixa-resumo").style.display = "none";
        }
    });
}

// ── Trocar modo (EPI / Manutenção) ───────────────────────────────
// Atualiza as abas ativas e re-renderiza a lista.

function trocarModo(novoModo) {
    estado.modoAtual = novoModo;
    salvarEstado();

    // Atualizar visual das abas
    document.getElementById("tab-epi").classList.toggle(
        "tab--active",
        novoModo === "epi"
    );
    document.getElementById("tab-manutencao").classList.toggle(
        "tab--active",
        novoModo === "manutencao"
    );

    // Re-renderizar lista e progresso
    renderizarLista();
    atualizarProgresso();

    // Esconder resumo ao trocar de modo
    document.getElementById("caixa-resumo").style.display = "none";
}
