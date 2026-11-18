# Task Master - MVVM Edition

Projeto desenvolvido para a atividade prática de implementação do padrão de arquitetura **MVVM (Model-View-ViewModel)**.

## O que mudou?

Na arquitetura moderna desacoplada:
- **Model**: Permanece em PHP (`src/Model/Task.php`), com persistência no SQLite e regras de negócio, mas agora é servido exclusivamente como uma API REST em JSON através do `api.php`. O PHP não renderiza mais HTML.
- **View**: Arquivo HTML estático puro (`index.html`), sem código PHP embutido, contendo apenas as âncoras e a estrutura semântica onde os dados são inseridos pelo JavaScript. O design é customizado através de `style.css`.
- **ViewModel**: Script JavaScript (`js/TaskViewModel.js`) que atua como o cérebro da interface. Gerencia o estado da aplicação (tasks), observa as ações do usuário (cliques, digitação), comunica-se de forma assíncrona com o Model (`api.php`) via `fetch`, e atualiza o DOM (Data Binding manual).

## Estrutura do Projeto

```text
├── api.php                # API JSON do backend (Model Provider)
├── index.html             # View estática (HTML puro)
├── style.css              # Estilização da interface
├── js/
│   └── TaskViewModel.js   # ViewModel em JavaScript
├── src/
│   ├── Model/
│   │   └── Task.php       # Model SQLite
│   ├── Presenter/         # (Legado da refatoração MVP)
│   └── View/              # (Legado da refatoração MVP)
├── tests/
│   ├── ApiTest.php        # Teste de integração da API JSON
│   └── TaskPresenterTest.php
└── tasks.sqlite           # Banco de dados SQLite
```

## Como Executar Localmente

1. No terminal, inicie o servidor web embutido do PHP na raiz do projeto:
   ```bash
   php -S localhost:8000
   ```
2. Acesse a aplicação no navegador:
   [http://localhost:8000](http://localhost:8000)

## Como Executar no GitHub Codespaces

1. Suba o código para o repositório no GitHub.
2. Na página inicial do repositório, clique em **<> Code** -> aba **Codespaces** -> **Create codespace on main**.
3. No terminal integrado do VS Code na nuvem, execute:
   ```bash
   php -S localhost:8000
   ```
4. Clique no pop-up ou na aba de portas para abrir a porta 8000 no navegador.

## Testes Automatizados

Com o PHPUnit instalado, execute o teste de integração da API:

```bash
phpunit tests/ApiTest.php
```

## Reflexão Arquitetural

1. **Facilidade de leitura**:
   - Comparando o `index.php` da Semana 1 (código Spaghetti) com o `api.php` da Semana 4 (MVVM), o `api.php` é exponencialmente mais limpo, previsível e fácil de manter. Ele possui uma única responsabilidade: receber parâmetros de requisição e entregar dados no formato JSON padronizado.
2. **Reaproveitamento para Mobile (Android/iOS)**:
   - Com o padrão Spaghetti, o backend e o HTML estavam firmemente acoplados, tornando impossível reutilizar o backend para um aplicativo móvel sem reescrever quase tudo.
   - Com o padrão MVVM e o `api.php` funcionando como uma API JSON desacoplada, a mesma API pode alimentar diretamente qualquer cliente — um aplicativo nativo Android (Kotlin), iOS (Swift), Flutter, React Native ou aplicação web moderna.
