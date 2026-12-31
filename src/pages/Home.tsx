import { Link } from "react-router";
import { games } from "../games";

function HomePage() {
  return (
    <div className="min-h-dvh bg-linear-to-b from-hex-900 to-hex-950 text-gold-light">
      <main className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <header className="border-b border-gold-dark/80 pb-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 border border-gold bg-hextech/30 shadow-[0_0_10px_rgba(10,200,185,0.45)] animate-diamond"
            />
            <h1 className="text-4xl font-bold tracking-wider text-gold-light uppercase sm:text-5xl">
              Rift Puzzles
            </h1>
          </div>
          <p className="mt-2 text-sm tracking-wide text-gold/80">
            Daily League-inspired puzzles and deduction games
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {games.map((game) => (
            <Link
              to={game.path}
              key={game.path}
              className="group relative flex flex-col justify-between border border-gold-dark bg-hex-900/90 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-hex-800 hover:shadow-[0_0_20px_rgba(200,170,110,0.2)] focus-visible:border-hextech focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hextech/50 active:translate-y-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-semibold tracking-wide text-gold-light transition-colors group-hover:text-gold">
                    {game.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs text-gold-dark transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-hextech-light"
                  >
                    →
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gold-light/65 transition-colors group-hover:text-gold-light/85">
                  {game.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-gold-dark/40 pt-3 text-[11px] font-medium tracking-widest text-gold uppercase transition-colors group-hover:border-hextech-dark/60 group-hover:text-hextech-light">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-dark transition-colors group-hover:bg-hextech" />
                Play
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}

export default HomePage;
