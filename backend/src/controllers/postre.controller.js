import { PostreModel } from "../models/postre.model.js";
import { imagekit } from '../config/imagekit.js';
export const PostreController={

    getPostres:async(req,res)=>{
        try {
            const postres =await PostreModel.findAll();

            res.status(200).json(postres);
        } catch (error) {
            console.error("Error obteniendo los postres",error.message);
            res.status(500).json({error:"Hubo un error al obtener los postres"});
        }
    },

    getPostresById: async(req,res)=>{
        try {

            const { id } = req.params;
            const postre= await PostreModel.findById(id);

            if(!postre){
              return  res.status(404).json({message:"Postre no encontrado"});
            }

            res.status(200).json(postre)


        } catch (error) {
            console.error('❌ Error en getPostreById:', error.message);
            res.status(500).json({error:"Hubo un error al buscar el postre"});
        }
    }, 


   createPostre: async (req, res) => {
    try {
      const { nombre, descripcion, precio, categoria, ingredientes, tamanos,disponible, destacado } = req.body;


      
     if (!nombre || !precio || !categoria || !req.file) {
  return res.status(400).json({ error: 'Faltan campos obligatorios (nombre, precio, categoria e imagen).' });
}

      let finalImageUrl = null;

      
      if (req.file) {
        console.log('📸 Subiendo imagen a ImageKit...');
        
      
        const uploadResponse = await imagekit.upload({
          file: req.file.buffer, 
          fileName: `postre-${Date.now()}-${req.file.originalname}`, 
          folder: '/postres_pasteleria' 
        });

        
        finalImageUrl = uploadResponse.url;
        console.log('✅ Imagen subida con éxito:', finalImageUrl);
      }

     const isDisponible = String(disponible).trim() === 'true';
const isDestacado = String(destacado).trim() === 'true';
  
     
     const nuevoPostre = await PostreModel.create({
      nombre,
      descripcion,
      precio,
      imagen_url: finalImageUrl,
      categoria,
     disponible: isDisponible, 
        destacado: isDestacado,
      ingredientes: ingredientes || '[]', 
      tamanos: tamanos || '[]'
    });
      res.status(201).json({
        message: '¡Postre creado con éxito!',
        data: nuevoPostre
      });
    } catch (error) {
      console.error('❌ Error en createPostre:', error.message);
      res.status(500).json({ error: error.message});
   
    }
  },

  updatePostre: async (req, res) => {
    try {
      const { id } = req.params;
      const datosActualizar = { ...req.body };

      
      if (req.file) {
        console.log('🔄 Reemplazando imagen en ImageKit...');
        const uploadResponse = await imagekit.upload({
          file: req.file.buffer,
          fileName: `postre-${Date.now()}-${req.file.originalname}`,
          folder: '/postres_pasteleria'
        });
        
      
        datosActualizar.imagen_url = uploadResponse.url;
      }

      const postreActualizado = await PostreModel.update(id, datosActualizar);

      if (!postreActualizado) {
        return res.status(404).json({ error: 'No se encontró el postre para actualizar' });
      }

      res.status(200).json({
        message: '¡Postre actualizado con éxito!',
        data: postreActualizado
      });
    } catch (error) {
      console.error('❌ Error en updatePostre:', error.message);
      res.status(500).json({ error: 'Hubo un error al actualizar el postre' });
    }
  },
  deletePostre: async (req, res) => {
    try {
      const { id } = req.params; 
      
      const postreEliminado = await PostreModel.delete(id);

    
      if (!postreEliminado) {
        return res.status(404).json({ error: 'No se encontró el postre que deseas eliminar' });
      }

      res.status(200).json({
        message: `¡El postre "${postreEliminado.nombre}" ha sido eliminado correctamente!`,
        data: postreEliminado
      });
    } catch (error) {
      console.error('❌ Error en deletePostre:', error.message);
      res.status(500).json({ error: 'Hubo un error al intentar eliminar el postre' });
    }
  }

}