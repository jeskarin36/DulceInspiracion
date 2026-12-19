import { pool } from "../config/db.js";

export const PostreModel = { 

  findAll: async()=>{
      const query = "SELECT * FROM postres";
      const { rows }= await pool.query(query);
      return rows;
  },

  findById:async(id)=>{
       const query= "SELECT * FROM postres WHERE id = $1";
       const { rows } = await pool.query(query,[id]);
       return rows[0];
  },

  create: async (postreData) => {
    const { 
      nombre, 
      descripcion, 
      precio, 
      imagen_url, 
      categoria, 
      ingredientes, 
      tamanos,
      disponible, // 1. Recíbelos aquí
      destacado   // 1. Recíbelos aquí
    } = postreData;

    // 2. Añade las columnas a la consulta SQL
    const query = `
      INSERT INTO postres 
      (nombre, descripcion, precio, imagen_url, categoria, ingredientes, tamanos, disponible, destacado) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
      RETURNING *
    `;

    // 3. Añade los valores correspondientes en el array en el mismo orden ($8 y $9)
    const values = [
      nombre, 
      descripcion, 
      precio, 
      imagen_url, 
      categoria, 
      JSON.stringify(ingredientes || []), 
      JSON.stringify(tamanos || []),
      disponible, // $8
      destacado   // $9
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  update:async(id,postreData)=>{
const { 
      nombre, 
      descripcion, 
      precio, 
      imagen_url, 
      categoria, 
      ingredientes, 
      tamanos,
      disponible, 
      destacado  
    } = postreData;

     const values = [
      nombre,
      descripcion,
      precio,
      imagen_url,
      categoria,
      ingredientes,
      tamanos ? JSON.stringify(tamanos) : null,
      disponible,
      destacado,
      id
    ];

     const query= `
      UPDATE postres 
      SET 
        nombre = COALESCE($1, nombre),
        descripcion = COALESCE($2, descripcion),
        precio = COALESCE($3, precio),
        imagen_url = COALESCE($4, imagen_url),
        categoria = COALESCE($5, categoria),
        ingredientes = COALESCE($6, ingredientes),
        tamanos = COALESCE($7, tamanos),
        disponible = COALESCE($8, disponible),
        destacado = COALESCE($9, destacado),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $10
      RETURNING *;
    `;

const { rows } = await pool.query(query, values);
    return rows[0]; 


  },

  delete:async(id)=>{
     const quey= "DELETE FROM postres WHERE id = $1 RETURNING *";
     const { rows }= await pool.query(quey,[id]);
     return rows[0]; 

  }



}