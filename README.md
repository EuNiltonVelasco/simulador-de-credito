🛒 Simulador de Crédito 1.0

Projeto de simulador de crédito interativo desenvolvido com HTML, CSS e JavaScript puro, 
com foco em lógica de programação, UX e manipulação avançada do DOM.

🚀 Demonstração do fluxo

O sistema funciona em 4 etapas:

1. Cadastro do cliente
Nome
Salário
Validação automática

2. Análise de crédito
Cálculo automático de:
Limite de crédito
Parcela mínima permitida
Parcela máxima permitida
Feedback visual com simulação de "IA analisando perfil"

3. Simulação de empréstimo
Usuário escolhe valor desejado
Sistema gera automaticamente várias opções de parcelamento
Ranking inteligente das melhores opções

4. Contrato final
Exibe resumo completo:
Cliente
Parcelas escolhidas
Valor da parcela
Custo total
Opção de reiniciar simulação

🧠 Lógica implementada
Cálculo dinâmico de limite com base no salário
Geração automática de faixas de parcelas
Sistema de juros progressivo (2% por parcela)
Ranking das melhores opções (menor parcela primeiro)
Validação de entrada do usuário
Fluxo em “carrossel” com transição de telas

🎨 UX / Interface
Interface em layout full screen (100vw por etapa)
Transições suaves entre telas
Feedback visual durante análise (loading + animação)
Destaque automático da melhor proposta
Layout responsivo (mobile friendly)
Cards organizados em grid

⚙️ Tecnologias
HTML5
CSS3 (Flexbox + Grid)
JavaScript Vanilla (DOM puro)
Animações com CSS + JS

📂 Estrutura do projeto
/simulador-credito
│
├── index.html
├── css/
│   └── style.css
├── js/
  └── script.js

    
💡 Melhorias futuras (versão 2.0)
🔊 Sistema de som completo (feedback auditivo)
📊 Gráfico de comparação de parcelas
💾 Salvamento de simulações (localStorage)
🔐 Sistema de login de usuário
📱 Versão PWA (instalável no celular)
🧠 IA mais avançada para recomendação de crédito
🌙 Dark/Light mode toggle

🧑‍💻 Autor: Nilton Velasco

Projeto desenvolvido para estudo de:

lógica de programação
manipulação do DOM
UX interativo
simulação de sistemas financeiros

📌 Status
✔️ Versão 1.0 funcional
🚧 Preparado para evolução (2.0 / IA / backend)