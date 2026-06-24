# Pokedex

Sistema web que permite explorar Pokemon a partir da PokeAPI e montar uma colecao pessoal. O projeto possui front-end em React, back-end em Node.js com Express, banco MySQL e consumo da API publica PokeAPI.

## Funcionalidades

- Explorar Pokemon consumidos diretamente da PokeAPI.
- Buscar um Pokemon por nome ou numero.
- Adicionar Pokemon a colecao pessoal.
- Cadastrar Pokemon manualmente.
- Listar todos os Pokemon da colecao.
- Filtrar Pokemon favoritos.
- Consultar um Pokemon individual com estatisticas da PokeAPI.
- Editar Pokemon da colecao.
- Excluir Pokemon da colecao.
- Interface responsiva.

## Tecnologias

- React JS
- Vite
- Node.js
- Express
- MySQL
- PokeAPI

## Estrutura

```txt
pokedex/
  backend/
  frontend/
  database/
  README.md
```

## Banco de dados

1. Inicie o MySQL pelo XAMPP (modulo MySQL) e abra o MySQL Workbench.
2. Execute o arquivo `database/script.sql`.
3. O banco criado sera `pokedex` e ja vem populado com alguns Pokemon de exemplo.

Configuracao padrao usada pelo projeto:

```txt
host: localhost
porta: 3306
usuario: root
senha: vazia
banco: pokedex
```

## Back-end

Entre na pasta do back-end:

```bash
cd backend
```

Instale as dependencias:

```bash
npm install
```

Crie o arquivo `.env` com base no `.env.example`:

```txt
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=pokedex
```

Execute o servidor:

```bash
npm run dev
```

URL da API:

```txt
http://localhost:3001
```

## Front-end

Entre na pasta do front-end:

```bash
cd frontend
```

Instale as dependencias:

```bash
npm install
```

Execute o React:

```bash
npm run dev
```

URL do sistema:

```txt
http://localhost:5173
```

## Endpoints

### Pokemons (colecao)

| Metodo | Endpoint | Finalidade |
| --- | --- | --- |
| GET | `/api/pokemons` | Lista todos os Pokemon da colecao |
| GET | `/api/pokemons/:id` | Busca um Pokemon pelo id |
| POST | `/api/pokemons` | Adiciona um Pokemon a colecao |
| PUT | `/api/pokemons/:id` | Atualiza um Pokemon |
| DELETE | `/api/pokemons/:id` | Remove um Pokemon da colecao |

Exemplo de cadastro:

```json
{
  "numero_pokedex": 25,
  "nome": "Pikachu",
  "tipo_primario": "electric",
  "tipo_secundario": null,
  "altura_m": 0.4,
  "peso_kg": 6.0,
  "descricao": "Pokemon do tipo eletrico.",
  "url_imagem": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  "favorito": true
}
```

Exemplo de resposta:

```json
{
  "sucesso": true,
  "mensagem": "Pokemon adicionado a Pokedex.",
  "dados": {
    "id": 1,
    "nome": "Pikachu",
    "tipo_primario": "electric"
  }
}
```

### PokeAPI

| Metodo | Endpoint | Finalidade |
| --- | --- | --- |
| GET | `/api/pokeapi/pokemons?limit=24&offset=0` | Lista Pokemon da PokeAPI |
| GET | `/api/pokeapi/pokemons/:idOuNome` | Busca um Pokemon pela PokeAPI |
