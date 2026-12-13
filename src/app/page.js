import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export const instant = false;

export default async function Home() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims ?? null;

  async function signOut() {
    'use server';

    const supabase = await createClient();

    await supabase.auth.signOut();

    redirect('/');
  }

  return (
    <main className="home-page">
      <header>
        <h1>Postales Digitales</h1>

        {claims ? (
          <form action={signOut}>
            <span>¡Hola, {claims.email}!</span>
            <button type="submit">Cerrar sesión</button>
          </form>
        ) : (
          <nav>
            <Link href="/login">Iniciar sesión</Link>
            {' | '}
            <Link href="/register">Crear cuenta</Link>
          </nav>
        )}
      </header>

      <section>
        <h2>¡Comparte felicidad y recuerdos!</h2>
        <p>Crea una postal digital y envíala a un ser querido.</p>

        <Link href="/create">Crear una postal</Link>
      </section>

      {claims && (
        <section>
          <h2>Tus postales</h2>
          <Link href="/collection">Ver mi colección</Link>
        </section>
      )}
    </main>
  );
}



