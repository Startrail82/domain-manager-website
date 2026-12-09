import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Juridische teksten, een map per taal. De app linkt naar deze pagina's; de site is de enige bron.
const juridisch = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/juridisch' }),
});

export const collections = { juridisch };
