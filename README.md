# Engenharia Web 2026 - Época Normal

## Requisitos

- [Node.js] (https://nodejs.org/en)
- [Docker](https://www.docker.com/)
- [MongoDB](https://www.mongodb.com/)

---

## Exercício 1 — API de Jogos de Tabuleiro

### Persistência de dados

- **Base de dados:** MongoDB
- **Nome da BD:** `jogostabuleiro`
- **Coleção:** `jogos`
- O dataset inicial (`ex1/dados/jogos.json`) contém 27 jogos de tabuleiro com campos: `id`, `name`, `year`, `category`, `minPlayers`, `maxPlayers`, `playingTimeMinutes`, `descriptionEN`, `autores`, `editoras`, `mecanicas` e `premios`.
- A importação inicial é feita automaticamente pelo serviço `mongo-seed` no arranque do docker-compose.

### Como executar

```sh
cd ex1
docker compose up --build
```

### Endpoints disponíveis

| Método | Rota                  | Descrição                                                   |
| ------ | --------------------- | ----------------------------------------------------------- |
| GET    | `/jogos`              | Lista todos os jogos (id, name, year, category, minPlayers) |
| GET    | `/jogos?editora=EEEE` | Filtra jogos por editora (id, name, year)                   |
| GET    | `/jogos/:id`          | Informação completa de um jogo                              |
| GET    | `/autores`            | Lista de autores ordenada alfabeticamente                   |
| GET    | `/categorias`         | Lista de categorias ordenada alfabeticamente                |
| POST   | `/jogos`              | Adiciona um novo jogo                                       |
| PUT    | `/jogos/:id`          | Altera um jogo                                              |
| DELETE | `/jogos/:id`          | Elimina um jogo                                             |

### URLs

- **API:** [http://localhost:17000](http://localhost:17000)
- **Swagger:** [http://localhost:17000/api-docs](http://localhost:17000/api-docs)

### Queries MongoDB (ex1/queries.txt)

As queries de warm-up estão registadas em `ex1/queries.txt`.

> O MongoDB não está exposto ao exterior — apenas acessível internamente pela API na rede Docker.

---

## Exercício 2 — Lista de Leituras

### Persistência de dados

- **Base de dados:** MongoDB
- **Nome da BD:** `leituras`
- **Coleção:** `livros`
- O dataset inicial (`ex2/api-dados/dados/livros.json`) contém 7 livros com campos: `titulo`, `autor`, `paginas`, `genero` e `lido` (booleano, `false` por defeito).
- A importação inicial é feita automaticamente pelo serviço `mongo-seed` no arranque do docker-compose.

### Como executar

```sh
cd ex2
docker compose up --build
```

### Endpoints disponíveis

| Método | Rota                   | Descrição                            |
| ------ | ---------------------- | ------------------------------------ |
| GET    | `/api/livros`          | Lista todos os livros                |
| GET    | `/api/livros?search=X` | Filtra por título ou autor           |
| POST   | `/api/livros`          | Adiciona um novo livro               |
| PUT    | `/api/livros/:id`      | Alterna o estado de leitura (`lido`) |
| DELETE | `/api/livros/:id`      | Remove um livro                      |

### URLs

- **Interface:** [http://localhost:19021](http://localhost:19021) (servida por Nginx)
- **API:** [http://localhost:19020/api/livros](http://localhost:19020/api/livros)

> O MongoDB não está exposto ao exterior — apenas acessível internamente pela API na rede Docker.
