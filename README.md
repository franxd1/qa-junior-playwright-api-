# Automação de Testes de API - GoRest

Este projeto contém a automação de testes para os endpoints da API pública GoRest, desenvolvido como parte de uma avaliação técnica para vaga de QA.  
Os testes foram implementados utilizando o Playwright Test com TypeScript.

---

## Tecnologias utilizadas

- Node.js
- Playwright Test
- TypeScript
- Dotenv

---

## Endpoints Cobertos

Foram automatizados testes para os seguintes recursos:

| Recurso | Métodos |
|--------|---------|
| `/users` | GET, POST, PUT, DELETE |
| `/posts` | GET, POST, DELETE |
| `/comments` | GET, POST, PUT, DELETE |

As validações incluem:
- Status code
- Estrutura dos dados retornados
- Fluxo completo de CRUD

---

## Estrutura do Projeto

```
config/
 └─ index.ts
tests/
 ├─ CN1 - users/
 │   └─ users.spec.ts
 ├─ CN2 - posts/
 │   └─ posts.spec.ts
 └─ CN3 - comments/
     └─ comments.spec.ts
.env
package.json
playwright.config.ts
README.md
```

Observação: normalmente o arquivo `.env` não deve ser commitado, porém por se tratar de uma prova técnica, ele foi incluído no repositório para facilitar a execução dos testes sem necessidade de configuração adicional.

---

## Como executar os testes

### 1. Instalar dependências

```bash
npm install
```

### 2. Executar os testes

Nenhuma configuração adicional é necessária, pois o `.env` já está configurado para esta prova técnica.

```bash
npx playwright test
```

### 3. Visualizar relatório

```bash
npx playwright show-report
```

---

Projeto desenvolvido por Francisco Alves para fins de avaliação técnica para vaga de QA Júnior.
