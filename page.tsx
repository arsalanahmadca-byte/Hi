
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
export default function Home(){
 return(
 <main className="bg-[#F6F5F2] text-[#1F1F1F]">
  <header className="flex items-center justify-between px-6 py-4 md:px-20">
    <Image src="/logo.png" alt="Optimal" width={120} height={60} />
  </header>
  <section className="min-h-screen flex flex-col justify-center px-6 md:px-20">
   <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:1}} className="text-5xl md:text-7xl font-serif mb-6">
    Designing Spaces That Define Lifestyles
   </motion.h1>
   <p className="text-lg md:text-xl max-w-xl mb-10">
    Architecture and interior design studio crafting timeless residential and commercial spaces.
   </p>
   <div className="flex gap-6">
    <a href="#projects" className="bg-[#F1E51D] px-8 py-4 font-semibold">View Projects</a>
    <a href="#contact" className="border px-8 py-4">Contact Studio</a>
   </div>
  </section>
  <section id="projects" className="px-6 md:px-20 py-24">
   <h2 className="text-4xl font-serif mb-12">Selected Works</h2>
   <div className="grid md:grid-cols-3 gap-10">
    {[1,2,3].map(i=>(<div key={i} className="h-64 bg-gray-300" />))}
   </div>
  </section>
  <section className="px-6 md:px-20 py-24 bg-white">
   <h2 className="text-4xl font-serif mb-6">Our Services</h2>
   <div className="grid md:grid-cols-4 gap-8 text-xl">
    <div>Architecture</div><div>Interior Design</div><div>Consultation</div><div>Renovation</div>
   </div>
  </section>
  <section id="contact" className="px-6 md:px-20 py-32 text-center">
   <h2 className="text-4xl font-serif mb-6">Let’s design something exceptional</h2>
   <a className="inline-block mt-6 bg-[#F1E51D] px-10 py-4 font-semibold">Start a Conversation</a>
  </section>
 </main>
 );
}
