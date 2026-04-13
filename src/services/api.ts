import axios from 'axios';
import { z } from 'zod';

export const ApiProductCategorySchema = z.object({
  id: z.number().catch(0),
  name: z.string().catch('Uncategorized'),
  image: z.string().catch(''),
  slug: z.string().catch(''),
});

export const ApiProductSchema = z.object({
  id: z.number(),
  title: z.string().catch('Item'),
  price: z.number().positive().catch(0),
  description: z.string().catch('No description available'),
  images: z.array(z.string()).catch([]),
  category: ApiProductCategorySchema,
});

export type ApiProduct = z.infer<typeof ApiProductSchema>;
export type ApiCategory = z.infer<typeof ApiProductCategorySchema>;

export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    thumbnail: string;
    description: string;
    rating: number; 
}

export interface ProductFilters {
  offset?: number;
  limit?: number;
  price?: number;
  price_min?: number;
  price_max?: number;
  categoryId?: number;
}

export const cleanImageUrl = (urls: string[]) => {
   if (!urls || urls.length === 0) return 'https://placehold.co/600x400';
   let url = urls[0];
   try {
     if (typeof url === 'string' && url.startsWith('["')) {
       url = JSON.parse(url)[0];
     }
   } catch(e) {}
   return url || 'https://placehold.co/600x400';
}

export const mapApiProductToAppProduct = (apiProduct: ApiProduct): Product => ({
  id: String(apiProduct.id),
  name: apiProduct.title,
  price: apiProduct.price,
  category: apiProduct.category.name,
  thumbnail: cleanImageUrl(apiProduct.images),
  description: apiProduct.description,
  rating: parseFloat(((apiProduct.price % 3) + 3 + Math.random()).toFixed(1)) > 5 ? 4.9 : parseFloat(((apiProduct.price % 3) + 3 + Math.random()).toFixed(1))
});

const apiClient = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
  timeout: 10000,
});

export const fetchProducts = async (filters: ProductFilters = {}): Promise<Product[]> => {
  const { data } = await apiClient.get('/products', { params: filters });
  const validated = z.array(ApiProductSchema).parse(data);
  return validated.map(mapApiProductToAppProduct);
};

export const fetchProduct = async (id: string): Promise<Product> => {
  const { data } = await apiClient.get(`/products/${id}`);
  const validated = ApiProductSchema.parse(data);
  return mapApiProductToAppProduct(validated);
};

export const fetchCategories = async (): Promise<ApiCategory[]> => {
  const { data } = await apiClient.get(`/categories`, { params: { limit: 12 } });
  return z.array(ApiProductCategorySchema).parse(data);
};
