# 🧪 Testes de API com Playwright - Desafio QA

Este projeto implementa testes automatizados de **API (CRUD + Login)** usando [Playwright Test](https://playwright.dev/docs/test-intro).  
Foi desenvolvido como parte de um desafio técnico para vaga de **Analista de Testes**.

---

## 🚀 Tecnologias
- [Node.js](https://nodejs.org/)  
- [Playwright Test](https://playwright.dev/docs/test-intro)  
- [GitHub Actions](https://docs.github.com/pt/actions) (CI/CD)  

---

## 📂 Estrutura do projeto
```bash
desafio-playwright/
├─ tests/
│  └─ api/
│     ├─ crud.spec.js     # Testes CRUD de usuário
│     ├─ login.spec.js    # Teste de login e captura de token
│     └─ ping.spec.js     # Teste simples de conexão (sanidade)
├─ playwright.config.js   # Configuração do Playwright
├─ package.json
├─ .gitignore
└─ README.md
