import { describe, expect, it } from 'vitest';
import {
  filterProfessionals,
  type Professional,
} from './professionalFilters';

const professionals: Professional[] = [
  {
    id: '1',
    name: 'João Silva',
    profession: 'Eletricista',
    category: 'Reformas',
    city: 'Dois Vizinhos',
    description: 'Instalações elétricas residenciais',
    services: ['Instalação', 'Manutenção'],
    phone: '(46) 99999-1111',
    email: 'joao@email.com',
    image_url: '',
    rating: 4.8,
    sponsored: false,
  },
  {
    id: '2',
    name: 'Maria Souza',
    profession: 'Designer Gráfica',
    category: 'Design',
    city: 'Francisco Beltrão',
    description: 'Criação de artes e identidade visual',
    services: ['Logotipos', 'Artes para redes sociais'],
    phone: '(46) 99999-2222',
    email: 'maria@email.com',
    image_url: '',
    rating: 4.9,
    sponsored: true,
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    profession: 'Encanador',
    category: 'Reformas',
    city: 'Dois Vizinhos',
    description: 'Serviços hidráulicos',
    services: ['Consertos', 'Instalações'],
    phone: '(46) 99999-3333',
    email: 'carlos@email.com',
    image_url: '',
    rating: 4.5,
    sponsored: false,
  },
];

describe('Filtros e ordenação de profissionais', () => {
  it('deve pesquisar ignorando acentos', () => {
    const result = filterProfessionals(professionals, 'eletricista', '', '');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('deve pesquisar também pelos serviços', () => {
    const result = filterProfessionals(professionals, 'logotipos', '', '');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('deve filtrar por categoria', () => {
    const result = filterProfessionals(professionals, '', 'Reformas', '');
    expect(result).toHaveLength(2);
  });

  it('deve filtrar por cidade', () => {
    const result = filterProfessionals(professionals, '', '', 'Dois Vizinhos');
    expect(result).toHaveLength(2);
  });

  it('deve combinar pesquisa, categoria e cidade', () => {
    const result = filterProfessionals(
      professionals,
      'eletricista',
      'Reformas',
      'Dois Vizinhos',
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('deve ordenar por nome em ordem crescente', () => {
    const result = filterProfessionals(professionals, '', '', '', 'asc');
    expect(result.map((item) => item.name)).toEqual([
      'Carlos Oliveira',
      'João Silva',
      'Maria Souza',
    ]);
  });

  it('deve ordenar por nome em ordem decrescente', () => {
    const result = filterProfessionals(professionals, '', '', '', 'desc');
    expect(result.map((item) => item.name)).toEqual([
      'Maria Souza',
      'João Silva',
      'Carlos Oliveira',
    ]);
  });

  it('deve retornar lista vazia quando não encontrar resultados', () => {
    const result = filterProfessionals(professionals, 'médico', '', '');
    expect(result).toHaveLength(0);
  });
});

