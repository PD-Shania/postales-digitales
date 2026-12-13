'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function CreatePage() {
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');

  
useEffect(() => {
  return () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
  };
}, [imagePreview]);


  
function handleFileChange(event) {
  const file = event.target.files[0] ?? null;

  setSelectedFile(file);
  setImagePreview(file ? URL.createObjectURL(file) : null);
  setSelectedDesign(null);
}


  return (
    <main>
      <header>
        <h1>Postales Digitales</h1>
        <Link href="/">Mi cuenta</Link>
      </header>

      <section>
        <h2>Crea tu postal</h2>

        <nav>
          <span>Imagen</span>
          <span>Mensaje</span>
          <span>Enviar</span>
        </nav>

        <section>
          <h3>Elige un diseño:</h3>

          <div className="designs">
            {[1, 2, 3, 4, 5, 6].map((design) => (
              <button
                key={design}
                type="button"
                onClick={() => {
                  setSelectedDesign(design);
                  setSelectedFile(null);
                }}
                aria-pressed={selectedDesign === design}
              >
                Diseño {design}
              </button>
            ))}
          </div>

          {selectedDesign && (
            <p>Has seleccionado el diseño {selectedDesign}.</p>
          )}

          <p>
            <label htmlFor="image">O sube tu propia imagen:</label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
          </p>

          {imagePreview && (
            <section>
              <p>Vista previa:</p>
              <Image
                src={imagePreview}
                alt="Vista previa de la postal"
                width={300}
                height={300}
                unoptimized
/>
              <p>{selectedFile.name}</p>
            </section>
          )}
        </section>

        <form>
          <fieldset>
            <legend>Datos de la postal</legend>

            <p>
              <label htmlFor="senderName">Nombre del remitente:</label>
              <input
                id="senderName"
                type="text"
                placeholder="Introduce tu nombre"
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
              />
            </p>

            <p>
              <label htmlFor="recipientName">Nombre del destinatario:</label>
              <input
                id="recipientName"
                type="text"
                placeholder="¿A quién quieres enviar esta postal?"
                value={recipientName}
                onChange={(event) => setRecipientName(event.target.value)}
              />
            </p>

            <p>
              <label htmlFor="recipientEmail">Email del destinatario:</label>
              <input
                id="recipientEmail"
                type="email"
                placeholder="Introduce el correo electrónico del destinatario"
              />
            </p>

            <p>
              <label htmlFor="message">Tu mensaje:</label>
              <textarea
                id="message"
                placeholder="Escribe un pequeño mensaje para ese alguien especial..."
                rows="5"
              />
            </p>
          </fieldset>
        </form>
      </section>
    </main>
  );
}



