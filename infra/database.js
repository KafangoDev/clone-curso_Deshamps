import { Client } from "pg";

// Com DATABASE_URL (ex.: Neon na Vercel), usa a URL com SSL; senão, as credenciais locais.
function configuracaoDoCliente() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a fecha no fim, mesmo em caso de erro.
async function query(consulta) {
  const cliente = new Client(configuracaoDoCliente());

  try {
    await cliente.connect();
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;
