const { Pool } = require('pg');

// Aquí las credenciales para entrar a la base de datos
const pool = new Pool({
  user: 'postgres',          
  host: 'localhost',         
  database: 'postgres',       
  password: 'aqui-va-la-credencial',  // cambiar el texto por la clave de acceso a postgre local
  port: 5432,                
});


const probarConexion = async () => {
  try {
    const cliente = await pool.connect(); // Intenta conectar
    console.log("¡Lograste conectar! :)) La base de datos respondió.");
    cliente.release(); 
  } catch (error) {
    console.log("Hubo un error al conectar, inténtalo nuevamente:");
    console.error(error.message); 
  } finally {
    await pool.end(); 
  }
};

probarConexion();