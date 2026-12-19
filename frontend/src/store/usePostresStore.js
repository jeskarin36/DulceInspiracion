import { create } from "zustand";
import { createPostreReq, deletePostreReq, getPostresReq, updatePostreReq } from "../api/postres.api";

export const usePostresStore=create((set,get)=>({
    postres: [],
  loading: false,
  error: null,

  fetchPostres:async()=>{
        try {
            set({loading:true,error:null})
            const res= await getPostresReq();
            set({postres:res.data,loading:false});
        } catch (error) {
            console.error(error)
            set({loading:false,error:"No se pudieron cargar los postres"})
        }
  },


  addPostres:async(formData)=>{
     try {

        set({loading:true,error:null});
        const res=await createPostreReq(formData);
         set((state)=>({postres:[...state,res.data],loading:false}));
         return {success:true,message:res.data.message};
     } catch (error) {
        console.error(error);
        set({loading:false,error:"No se pudo agregar el postre"});
        return {success:false};
     }
  },


  updatePostres:async(id,formData)=>{
    try {
        set({loading:true,error:null});

        const res= await updatePostreReq(id,formData);
        const postreactualizado=res.data.data;

        set((state)=>({
            postres:state.postres.map((p)=>p.id===Number(id)? postreactualizado: p ),loading:false
        }))

        return {success:true,message:"Postre Actualizado"};
    } catch (error) {
        console.error(error)
        set({loading:true,error:"No se pudo actualizar el postre"});
        return {success:false};
    }
  },


  removePostres:async(id)=>{
    try {
        set({loading:true,error:null});

        await deletePostreReq(id);

        set((state)=>({
            postres:state.postres.filter(p=>p.id !== id), loading:false
        }))

         return {success:true};
    } catch (error) {
        console.error(error);
        set({loading:false,error:"No se pudo eliminar el postre"});
        return {success:false};
    }
  }

}))

