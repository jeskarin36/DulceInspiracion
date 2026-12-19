import {pool} from '../config/db.js'; // Ajusta la ruta a tu conexión

export const User = {
  // Buscar usuario por correo electrónico
  async findByEmail(email) {
    const query = 'SELECT * FROM usuarios WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  },

  // Crear un nuevo usuario en la base de datos
  async create({ nombre, email, hashedPassword }) {
    const query = `
      INSERT INTO usuarios (nombre, email, password) 
      VALUES ($1, $2, $3) 
      RETURNING id, nombre, email, created_at
    `;
    const result = await pool.query(query, [nombre, email, hashedPassword]);
    return result.rows[0];
  }
};