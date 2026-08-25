import * as sql from 'mssql/msnodesqlv8';

const config = {
  connectionString:
    'Driver={ODBC Driver 18 for SQL Server};Server=localhost;Database=NestJSDB;Trusted_Connection=Yes;TrustServerCertificate=Yes;',
};

let pool: sql.ConnectionPool;

export async function connectDB() {
  if (!pool) {
    pool = await sql.connect(config);
    console.log('SQL Server Connected');
  }
  return pool;
}

export{sql}