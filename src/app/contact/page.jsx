'use client'


import { useState } from 'react'
import FsLightbox from 'fslightbox-react'
import ContactFrom from './ContactForm'

import dynamic from 'next/dynamic'
const Maps = dynamic(()=> import('../../Components/ui/Maps/Maps'),{
     ssr: false,
})


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPhone, } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { motion } from 'framer-motion'



export default function Contact(){
const [toggler1, setToggler1] = useState(false);
const lightbox = ["https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251418/2_mjbnww.jpg"]

return(
<div className='bg-[#FFF2F8] z-0'>

<div className='pt-40 xl:pt-20'>


<div className="cursor-pointer w-full">
  <div className="flex justify-center items-center">
    <p className="text-5xl font-semibold text-[#114]">Contact Us</p>
  </div>
</div>




<motion.div
initial={{opacity: 0, y:50}}
whileInView={{opacity:1, y:0}}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
className='p-10 flex flex-col lg:flex-row gap-20 xl:justify-center'
>

<motion.div
 whileHover={{ scale: 1.02 }}
onClick={()=> setToggler1(!toggler1)}
className='flex justify-center items-center shadow-lg shadow-blue-400 lg:w-150  rounded-lg' >

<img  src="https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251418/2_mjbnww.jpg" alt="" className='rounded-lg flex justify-center items-center'/>
</motion.div>
<FsLightbox  toggler={toggler1} sources={lightbox}/> 


<div className="pt-20 flex flex-col gap-10">
{[
     {title: 'Call us', item: [
          {text: '+8801602084187', icon: faWhatsapp, href: 'https://wa.me/8801602084187'},
          {text: '+8801611236444', icon: faPhone, href: 'https://wa.me/8801611236444'},
     ]},
     {title: 'Email us', item: [
          {text: 'kawsar158464@gmail.com', icon: faEnvelope, href: "#" }]},

     {title: 'Find us', item: [
          {text: 'Kawsar Shop, Mirzapur, Tangail, Bangladesh', icon: faLocationDot }
     ]},
     {title: 'Customer Care Hotline', item: [
          {text: '+8801602084187 (Available from 8 AM To 12 AM)', icon: faPhone}
     ]}
].map((section, index) => (
     <motion.div key={index}
initial={{ opacity: 0, x: -20 }}
whileInView={{ opacity: 1, x: 0 }}
transition={{ duration: 0.6, delay: index * 0.2 }}
viewport={{ once: true }}>

 <p className='font-black uppercase text-2xl'>{section.title}</p>
<div className='pb-5 flex flex-col gap-5'>
     {section.item.map((item, i)=>(
<a key={i} className='text-gray-500 font-bold hover:text-blue-500 flex items-center justify-between cursor-pointer' 
target='_blank' href={item.href || '#'} >
     {item.text} <FontAwesomeIcon icon={item.icon} />
</a>
     ))}
</div>
<hr className='my-5'/>
     </motion.div>
))
}
</div>




</motion.div>

<div className=''>
<div className='pt-20'>

<ContactFrom />

</div>




</div>





<div className='pt-20 z-0'>
<Maps />
</div>




</div>

          </div>
     )
}