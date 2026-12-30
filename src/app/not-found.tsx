import { plex } from "./fonts";

export default function NotFound() {
  return (
    <html lang="en" className={plex.variable}>
      <body>
        <main className="wrap not-found">
          <h1>Page not found</h1>
          <p>
            <a href="/en">Go to the English version</a> or <a href="/pt" lang="pt-BR">ver a versão em português</a>.
          </p>
        </main>
      </body>
    </html>
  );
}
