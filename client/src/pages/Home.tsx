import { useMemo, useState } from 'react';
import { Search, MapPin, Star, MessageCircle, Briefcase, BadgeCheck } from 'lucide-react';
import { professionals } from '@/data/professional';
import {
  filterProfessionals,
  type SortOrder,
} from '@/lib/professionalFilters';

export default function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const categories = useMemo(
    () => Array.from(new Set(professionals.map((item) => item.category))).sort(),
    [],
  );

  const cities = useMemo(
    () => Array.from(new Set(professionals.map((item) => item.city))).sort(),
    [],
  );

  const filteredProfessionals = filterProfessionals(
    professionals,
    search,
    selectedCategory,
    selectedCity,
    sortOrder,
  );

  const featuredProfessionals = filteredProfessionals.filter(
    (professional) => professional.sponsored,
  );

  const regularProfessionals = filteredProfessionals.filter(
    (professional) => !professional.sponsored,
  );

  const whatsappLink = (phone: string) =>
    `https://wa.me/55${phone.replace(/\D/g, '')}`;

  const ProfessionalCard = ({
    professional,
  }: {
    professional: (typeof professionals)[number];
  }) => (
    <article
      key={professional.id}
      className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all"
    >
      <div className="relative h-52 bg-secondary/20">
        <img
          src={professional.image_url}
          alt={professional.profession}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {professional.sponsored && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
            Destaque
          </span>
        )}
      </div>

      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary">
          {professional.category}
        </span>

        <h3 className="text-xl font-bold text-foreground mt-1">
          {professional.name}
        </h3>

        <p className="text-sm font-medium text-muted-foreground">
          {professional.profession}
        </p>

        <div className="flex items-center gap-1 mt-3 text-sm">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{professional.rating.toFixed(1)}</span>
          <span className="text-muted-foreground">
            Avaliação demonstrativa
          </span>
        </div>

        <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          {professional.city}
        </div>

        <p className="text-sm text-muted-foreground mt-4 line-clamp-3">
          {professional.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {professional.services.map((service) => (
            <span
              key={service}
              className="text-xs bg-secondary/50 text-foreground px-2 py-1 rounded-md"
            >
              {service}
            </span>
          ))}
        </div>

        <a
          href={whatsappLink(professional.phone)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg py-3 font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Entrar em contato
        </a>
      </div>
    </article>
  );

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/70 text-primary-foreground py-20 md:py-28">
        <div className="container max-w-5xl text-center relative z-10">
          <div className="flex justify-center mb-5">
            <Briefcase className="w-12 h-12" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Conecta Profissionais
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Encontre profissionais e serviços na sua região.
            Conectamos você a quem pode ajudar.
          </p>

          <div className="mt-10 max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="O que você está procurando?"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full pl-12 pr-5 py-4 rounded-xl bg-white text-gray-900 placeholder:text-gray-500 shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>
      </section>

      <main className="container py-12">
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <BadgeCheck className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">
              Encontre o profissional ideal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Categoria
              </label>
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="w-full p-3 rounded-lg border border-border bg-card text-foreground"
              >
                <option value="">Todas as categorias</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Cidade
              </label>
              <select
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value)}
                className="w-full p-3 rounded-lg border border-border bg-card text-foreground"
              >
                <option value="">Todas as cidades</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Ordenar por nome
              </label>
              <select
                value={sortOrder}
                onChange={(event) =>
                  setSortOrder(event.target.value as SortOrder)
                }
                className="w-full p-3 rounded-lg border border-border bg-card text-foreground"
              >
                <option value="asc">A a Z</option>
                <option value="desc">Z a A</option>
              </select>
            </div>
          </div>

          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('');
              setSelectedCity('');
              setSortOrder('asc');
            }}
            className="mt-4 text-sm text-primary hover:underline"
          >
            Limpar filtros
          </button>
        </section>

        <p className="text-muted-foreground mb-8">
          {filteredProfessionals.length}{' '}
          {filteredProfessionals.length === 1
            ? 'profissional encontrado'
            : 'profissionais encontrados'}
        </p>

        {featuredProfessionals.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Profissionais em destaque
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProfessionals.map((professional) => (
                <ProfessionalCard
                  key={professional.id}
                  professional={professional}
                />
              ))}
            </div>
          </section>
        )}

        {regularProfessionals.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Todos os profissionais
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularProfessionals.map((professional) => (
                <ProfessionalCard
                  key={professional.id}
                  professional={professional}
                />
              ))}
            </div>
          </section>
        )}

        {filteredProfessionals.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold text-foreground">
              Nenhum profissional encontrado
            </h3>
            <p className="text-muted-foreground mt-2">
              Tente alterar os termos da pesquisa ou os filtros.
            </p>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center mt-12">
          Projeto acadêmico demonstrativo. Profissionais, contatos e avaliações
          apresentados são fictícios.
        </p>
      </main>
    </div>
  );
}

