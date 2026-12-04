import { Link } from "wouter";
import { Menu, X, Users } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <div className="container mx-auto flex min-h-16 items-center justify-between px-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2 text-xl font-bold text-primary"
        >
          <Users className="h-7 w-7" />
          <span>Conecta Profissionais</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="font-medium text-foreground transition-colors hover:text-primary">
            Início
          </Link>
          <Link href="/about" className="font-medium text-foreground transition-colors hover:text-primary">
            Sobre
          </Link>
          <Link href="/contact" className="font-medium text-foreground transition-colors hover:text-primary">
            Contato
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-foreground hover:bg-secondary md:hidden"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border bg-card p-4 md:hidden">
          <Link href="/" onClick={closeMenu} className="rounded-lg px-3 py-2 font-medium hover:bg-secondary">
            Início
          </Link>
          <Link href="/about" onClick={closeMenu} className="rounded-lg px-3 py-2 font-medium hover:bg-secondary">
            Sobre
          </Link>
          <Link href="/contact" onClick={closeMenu} className="rounded-lg px-3 py-2 font-medium hover:bg-secondary">
            Contato
          </Link>
        </nav>
      )}
    </header>
  );
}
