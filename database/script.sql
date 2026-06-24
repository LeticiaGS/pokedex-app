CREATE DATABASE IF NOT EXISTS pokedex;

USE pokedex;

DROP TABLE IF EXISTS pokemons;

CREATE TABLE pokemons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero_pokedex INT,
  nome VARCHAR(80) NOT NULL,
  tipo_primario VARCHAR(30) NOT NULL,
  tipo_secundario VARCHAR(30),
  altura_m DECIMAL(4, 1),
  peso_kg DECIMAL(5, 1),
  descricao TEXT,
  url_imagem TEXT,
  favorito TINYINT(1) DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO pokemons
  (numero_pokedex, nome, tipo_primario, tipo_secundario, altura_m, peso_kg, descricao, url_imagem, favorito)
VALUES
  (
    1,
    'Bulbasaur',
    'grass',
    'poison',
    0.7,
    6.9,
    'Uma semente foi plantada em suas costas ao nascer. A planta brota e cresce junto com este Pokemon.',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    1
  ),
  (
    4,
    'Charmander',
    'fire',
    NULL,
    0.6,
    8.5,
    'Prefere lugares quentes. Quando chove, dizem que sai vapor da ponta de sua cauda.',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    0
  ),
  (
    7,
    'Squirtle',
    'water',
    NULL,
    0.5,
    9.0,
    'Esconde a cabeca dentro do casco e dispara jatos de agua a uma distancia surpreendente.',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    0
  ),
  (
    25,
    'Pikachu',
    'electric',
    NULL,
    0.4,
    6.0,
    'Quando varios destes Pokemon se reunem, sua eletricidade pode causar tempestades de raios.',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    1
  ),
  (
    133,
    'Eevee',
    'normal',
    NULL,
    0.3,
    6.5,
    'Possui uma estrutura genetica instavel que lhe permite evoluir para diferentes formas.',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
    0
  ),
  (
    143,
    'Snorlax',
    'normal',
    NULL,
    2.1,
    460.0,
    'Passa o dia comendo e dormindo. So acorda para comer e raramente se move do lugar.',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png',
    0
  );
