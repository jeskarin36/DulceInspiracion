import FormPostre from '@/components/FormPostre'
import React from 'react'

function UpdatePostre() {
  return (

        <div className='py-6' style={{
           backgroundColor: '#F7E1EC',
            backgroundImage: 'radial-gradient(rgba(229, 0, 126, 0.4) 1.5px, transparent 1.5px)',
               backgroundSize: '24px 24px',
            backgroundAttachment: 'fixed' /* 📌 Esto congela los puntitos al hacer scroll */
          }} >
     <FormPostre/>
        </div>
   
  )
}

export default UpdatePostre