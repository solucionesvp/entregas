/* eslint-disable @next/next/no-img-element */
// La raíz no lista clientes a propósito.
export default function Inicio() {
  return (
    <main className="vacio">
      <img src="/marca/allitron-dark.svg" alt="Allitron" />
      <h1>Entregas Allitron</h1>
      <p>Para ver tu entrega, abre el enlace que te compartimos.</p>
      <p>Hecho por <a href="https://somoslazaro.com">somoslazaro.com</a></p>
    </main>
  );
}
