# Checklist Digital de EPI e Manutenção

Ferramenta web para controle de entrega de **EPIs** (Equipamentos de Proteção Individual) e **checklists de manutenção**, construída com **HTML, CSS e JavaScript puro** — sem frameworks, sem servidor, sem dependências.

## Sobre o projeto

Aplicação 100% front-end que digitaliza uma rotina comum em áreas industriais: o registro de entrega de EPIs para colaboradores e a verificação de itens de manutenção. Os dados são salvos no `localStorage` do navegador, então o progresso não se perde ao fechar a página.

## Demonstração

![Tela do Checklist](prints/tela_checklist.png)
*Abas EPI/Manutenção, barra de progresso e checklist por colaborador*

## Como rodar

```bash
# Clonar o repositório
git clone https://github.com/zarth12/checklist-epi.git
cd checklist-epi

# Abrir direto no navegador (não precisa de servidor)
start index.html        # Windows
open index.html         # Linux/Mac
```

**Ou** simplesmente arraste `index.html` para qualquer navegador.

## Funcionalidades

- **Duas abas**: EPI e Manutenção (alterna entre os modos)
- **4 colaboradores** com 6 itens cada (24 checkboxes no total)
- **Contador em tempo real**: "X de Y itens concluídos"
- **Barra de progresso** com mudança de cor ao completar 100%
- **Status por colaborador**: badge verde quando completo
- **Gerar resumo**: texto organizado para copiar e colar em relatório
- **Botão copiar**: copia o resumo para a área de transferência
- **Limpar tudo**: zera as marcações (com confirmação)
- **localStorage**: salva o estado automaticamente
- **Responsivo**: funciona bem no celular e no desktop

## Estrutura do projeto

```
checklist-epi/
├── index.html        # Estrutura da página
├── style.css         # Estilos (paleta azul/cinza/verde)
├── script.js         # Lógica (contagem, localStorage, resumo)
├── README.md
├── LICENSE
└── prints/           # Screenshots para o README
```

## Paleta de cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Profundo | `#0B1D33` | Cabeçalho, títulos |
| Azul Médio | `#1A3A5C` | Botões primários, barra |
| Cinza Fundo | `#F0F2F5` | Fundo da página |
| Verde | `#059669` | Itens concluídos, barra completa |
| Laranja | `#E87722` | Alertas (reservado) |

## Tecnologias

- **HTML5** — semântica e estrutura
- **CSS3** — custom properties, flexbox, responsivo
- **JavaScript ES6+** — sem framework, com comentários em português

## O que o JavaScript faz

| Função | Responsabilidade |
|--------|-----------------|
| `carregarEstado()` | Lê dados do localStorage |
| `salvarEstado()` | Grava dados no localStorage |
| `renderizarLista()` | Cria os cards de colaboradores |
| `criarCardColaborador()` | Monta HTML de 1 colaborador |
| `alternarItem()` | Marca/desmarca um item |
| `atualizarProgresso()` | Calcula e atualiza barra |
| `gerarResumo()` | Monta texto para copiar |
| `trocarModo()` | Alterna entre EPI e Manutenção |

## Licença

MIT — veja [LICENSE](LICENSE).

## Autor

**Bruno Gabriel Schuster Zarth** — [@zarth12](https://github.com/zarth12)
