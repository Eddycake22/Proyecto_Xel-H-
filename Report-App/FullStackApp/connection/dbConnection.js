import 'dotenv/config';
import pg from 'pg';

export const pool = new pg.Pool({
    /* port: process.env.PORT, */
    connectionString: process.env.CONNECTION_STRING,
    /* pb_key: process.env.SUPABASE_PUBLISHABLE_KEY,
    sc_key: process.env.SUPABASE_SECRET_KEY,
    jwks_url: process.env.SUPABASE_JWKS_URL */
})

pool.on('error', (err, client) => {
  console.error('Error inesperado en un cliente inactivo de PostgreSQL', err);
});
