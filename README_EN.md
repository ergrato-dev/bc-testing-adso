<p align="center">
  <img src="assets/bootcamp-header.svg" alt="ADSO Testing Bootcamp" width="800">
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/🇨🇴_Español-0969DA?style=for-the-badge&logoColor=white" alt="Versión en español"></a>
</p>

# ADSO Testing Bootcamp

A software testing bootcamp built around the **capstone project** of SENA's **Software Analysis and Development (ADSO)** program in Colombia. It targets 6th-term apprentices who already have a project in progress and have **one term (9–11 weeks, 8 h/week)** to give it a real test suite.

Each week covers **one shared topic** with **recipes per stack**, so every team applies it to its own project:

| Layer | Stacks | Test tools |
|---|---|---|
| Frontend | React (Vite) | Vitest + React Testing Library |
| Backend | FastAPI | pytest + `TestClient` |
| Backend | Express | Vitest + supertest |
| Backend | Spring Boot | JUnit 5 + MockMvc + AssertJ |
| Database | PostgreSQL or MySQL | Docker Compose |
| E2E | Any combination | Playwright |

## Syllabus

| Wk | Topic |
|:---:|---|
| 1 | Why test + **first Playwright E2E** on your project |
| 2 | Unit tests with AAA + **coverage threshold in CI** |
| 3 | React components with React Testing Library |
| 4 | API tests: status codes, validation, errors |
| 5 | Test doubles: mocks and stubs |
| 6 | Integration with a real DB (Docker Compose) |
| 7 | Playwright in depth: critical flows and test data |
| 8 | Full CI (DB, integration, E2E) and suite quality |
| 9 | **Capstone**: full suite and oral defense |
| 10 | *(Optional)* TDD on a new user story |
| 11 | *(Optional)* Load and stress testing with k6 |
| 🧟 | **Final challenge**: Mutant Hunters, individual and gamified (3.5 h) |

<!-- uso-ia:inicio -->
## 🤖 AI Use and Academic Integrity

> [!IMPORTANT]
> **You may use AI, but you must disclose and cite it.** Every submission includes a `USO-IA.md` file,
> even if you did not use AI. Submissions without it are not graded. Concealing AI use is treated as
> plagiarism.

- 📜 [AI use policy](docs/uso-de-ia.md) (in Spanish): what to disclose, how to cite it and how it affects grading.
- 📝 [`USO-IA.md` template](docs/plantillas/USO-IA.md) (in Spanish): copy it into every submission.

This material was developed with the assistance of generative AI. The commit history records the participation of Claude (Anthropic). The bootcamp author is responsible for its content.
<!-- uso-ia:fin -->

## Quality is mandatory

Coverage is measured from week 1. From week 2 on, GitHub Actions rejects any PR below the weekly threshold, which rises to **80%** of business logic and never goes down.

## Team learning

Teams of 3–5 tend to split roles, leaving some members without key skills. Four mechanisms prevent that: **layer rotation**, **per-person commit evidence**, a **random spokesperson** at each weekly review, and **cross-layer PR review**. See [docs/guia-instructor.md](docs/guia-instructor.md) (Spanish).

Course content is in Spanish. License: [CC BY-NC-SA 4.0](LICENSE).

---

## Navigation

| ← Previous | Home | Next → |
|---|---|---|
| — | ADSO Testing Bootcamp | [Week 1 (Spanish)](bootcamp/week-01-por_que_probar_y_primer_e2e/README.md) · [Study plan (Spanish)](docs/plan-estudios.md) |
