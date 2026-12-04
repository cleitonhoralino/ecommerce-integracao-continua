export interface Professional {
  id: string;
  name: string;
  profession: string;
  category: string;
  city: string;
  description: string;
  services: string[];
  phone: string;
  email: string;
  image_url: string;
  rating: number;
  sponsored: boolean;
}

export type SortOrder = 'asc' | 'desc';

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterProfessionals(
  professionals: Professional[],
  search: string,
  selectedCategory: string,
  selectedCity: string,
  sortOrder: SortOrder = 'asc',
): Professional[] {
  const normalizedSearch = normalizeText(search);

  return professionals
    .filter((professional) => {
      const searchableText = normalizeText(
        `${professional.name} ${professional.profession} ${professional.description} ${professional.services.join(' ')}`,
      );

      const matchesSearch = searchableText.includes(normalizedSearch);

      const matchesCategory = selectedCategory
        ? professional.category === selectedCategory
        : true;

      const matchesCity = selectedCity
        ? normalizeText(professional.city) === normalizeText(selectedCity)
        : true;

      return matchesSearch && matchesCategory && matchesCity;
    })
    .sort((a, b) => {
      const difference = a.name.localeCompare(b.name, 'pt-BR', {
        sensitivity: 'base',
      });

      return sortOrder === 'asc' ? difference : -difference;
    });
}
