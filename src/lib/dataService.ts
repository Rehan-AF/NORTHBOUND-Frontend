import { Tour, BlogPost } from '../types';
import { TOURS_DATA, BLOGS_DATA } from '../data/toursData';

/**
 * Data Service layer to retrieve tours and blog posts.
 * Currently uses local static data; in future backend API integration, 
 * these methods can easily be swapped with `fetch()` calls.
 */

export async function getAllTours(): Promise<Tour[]> {
  return TOURS_DATA;
}

export async function getFeaturedTours(limit: number = 6): Promise<Tour[]> {
  return TOURS_DATA.slice(0, limit);
}

export async function getTourById(id: string): Promise<Tour | undefined> {
  return TOURS_DATA.find(t => t.id === id);
}

export async function getToursByRegion(region: string): Promise<Tour[]> {
  return TOURS_DATA.filter(t => t.region.toLowerCase() === region.toLowerCase());
}

export async function getBlogs(): Promise<BlogPost[]> {
  return BLOGS_DATA;
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  return BLOGS_DATA.find(b => b.slug === slug || b.id === slug);
}
