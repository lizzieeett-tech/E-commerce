# Checkout E-commerce

## Descrição
Sistema desenvolvido em Javascript para gerenciar o fluxo de finalização de compra de um e-commerce. O projeto resolve o cálculo automatizado de itens no carrinho, validação e aplicação de regras de cupons promocionais (percentuais, descontos fixos, valor mínimo e trava para evitar valores negativos) e geração do resumo final do do pedido.

## Integrantes
* Eloiza Sutilli Mello
* Gracielli Cristini Pinheiro
* Luana Aparecida do Carmo

## Funcionalidades 
* **Cálculo de Carrinho(Seção 1)**: Cálculo do subtotal da compra (calcularSubtotal) e contagem total de unidades no carrinho (contarItens).
* **Cupons de Desconto(Seção 2)**: Aplicação de regras de desconto conforme o código informado (DESC10 para 10%, DESC20 para 20% com valor mínimo, FRETEGRATIS para  desconto fixo de R$15,00), tratamento de cupons inválidos e trava de segurança para impedir que o total fique menor que R$0,00.
* **Finalização da Compra(Seção 3)**: Consolidação do resumo do pedido (finalizarCompra), retornando quantidade de itens, subtotal, valor do desconto aplicado e total final.
* **Testes Automatizados via Console (Seção 4)**: Validação dos 6 cenários de negócio obrigatórios utilizando console.log.

## Tecnologias 
* JavaScipt
* Node.js
* Git
* GitHub

## Estrutura do Projeto 
```text 
E-commerce/
- .gitignore
- checkout.js
- README.md
```

## Como executar 
1. Certifique-se de ter o **Node.js** instalado em sua máquina.
2. Clone este repositório para o seu computador:
    git clone https://github.com/lizzieeett-tech/E-commerce.git

3. Acesse a pasta do projeto pelo terminal:
    cd E-commerce

4. Execute o arquivo principal com o Node.js:
    node checkout.js

## Organização das Branches
* main: Branch principal contendo a versão estável e testada do sistema.
* feature/carrinho: Desenvolvimento das funções de cálculo e contagem de itens do carrinho.
* feature/cupons: Implementação das regras de negócio e validações dos cupons de desconto.
* checkout: Integração dos cálculos na função finalizarCompra.
* feature/testes: Adição dos cenários de teste obrigatórios na Seção 4.
* docs/readme: Elaboração da documentação (README.md) e configuração do .gitignore.

## Organização das Tarefas
O planejamento e a divisão do trabalho foram gerenciados através da aba **Issues** do GitHub. Cada funcionalidade, bateria de testes e entrega de documentação foi registrado como Issue individual com critérios de aceitação definidos e atribuída ao integrante responsável. Ao concluir cada tarefa em sua respectiva branch, a integraçãp com a **main** foi realizada via Merge , vinculando e encerrando automaticamente a Issue correspondente.

### Como a utilização do Git e do GitHub, juntamente com boas práticas de versionamento e colaboração, poderia ter evitado o incidente apresentado na situação-problema?

* A utilização do Git e do GitHub, aliada as boas práticas de versionamento e colaboração, teria evitado o incidente ao impedir alterações diretas e simultâneas no código de produção **main**. Com o uso de **branches isoladas** para cada funcionalidade, cada desenvolvedor trabalha em seu próprio ambiente sem sobrescrever o código do colega. Além disso, a exigência de Merge, com revisão de código antes do *merge* garante que erros de lógica ou conflitos sejam identificados previamente , enquanto o histórico de *commits* permite rastrear qualquer modificação e reverter o sistema rapidamente para uma versão estável caso ocorra alguma falha.
