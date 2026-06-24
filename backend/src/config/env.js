require("dotenv").config();

const env = {
  port: process.env.PORT || 3001,
  dbHost: process.env.DB_HOST || "localhost",
  dbPort: process.env.DB_PORT || 3306,
  dbUser: process.env.DB_USER || "root",
  dbPassword: process.env.DB_PASSWORD || "",
  dbName: process.env.DB_NAME || "pokedex",
  pokeApiUrl: process.env.POKEAPI_URL || "https://pokeapi.co/api/v2"
};

module.exports = env;
