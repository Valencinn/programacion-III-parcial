'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Main } from 'next/document';

export default function AboutPage() {
  // PUNTO 4: PÁGINA ABOUT
  // Completar la presentación personal, la interacción de la imagen
  // y el listado de personajes favoritos solicitado en la consigna.
  const [showImage, setShowImage] = useState(false);

  const personajes = [
    {
      name: "Rick", veces: 1,
      name:"Morty", veces: 7,
      name: "Arturito", veces: 14
    }
  ];

  return (
    <main className ="max-w-[1200px] mx-auto px-6 py-12">
      <section className = "grid md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center ">
          {!showImage ? (
            <button onClick={()=> setShowImage(true)} className='text-white px-6 py-3 rounded-lg hover:opacity-80 transition'>
              Ver imagen
            </button> ):(
              <Image src="/artulenguita.jpg" width = {400} height={500} className="rounded-xl object-cover shadowing"/>
          )}
        </div>

        <div className = "space-y-6">
          <header>
          <h1 className = "text-4xl font-bold mb-4">
            Arturito
          </h1>
          <p className ="text-white leading-relaxed">
            Arturito (inspirado en R2D2) es un gato con poderes extraterrestres proveniente
            de una galaxia muy muy lejana, puede programar sin IA en el año 3300!
          </p>
          </header>
          <nav>
            <a href = "https://es.wikipedia.org/wiki/Felis_catus" className ="text-blue-600 underline hover:text-blue-800">
            Gato
            </a>
          </nav>
          <section>
            <h2 className ="text-2xl font-semibold mb-4">
              Personajes favoritos
            </h2>
            <ul className="space-y-2">
              {personajes.filter((personaje) => personaje.veces > 10)
              .map((personaje, index) => (
                <li key={index} className='border p-3 rounded-md'>
                  {personaje.name} : {personaje.veces} veces visto
                </li>
              ))
              
              
              }
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
