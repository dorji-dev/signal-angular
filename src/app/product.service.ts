import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { queryOptions, mutationOptions, QueryClient } from '@tanstack/angular-query-experimental';
import { lastValueFrom } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface AddProductRequest {
  title: string;
  description: string;
  price: number;
  brand: string;
  category: string;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private baseUrl = 'https://dummyjson.com/products';
  private queryClient = inject(QueryClient);

  getProducts = (limit: number = 5, query: string = '') =>
    queryOptions<ProductsResponse, Error, ProductsResponse>({
      queryKey: ['products', limit, query],
      queryFn: () =>
        lastValueFrom(this.http.get<ProductsResponse>(`${this.baseUrl}?limit=${limit}&q=${query}`)),
      staleTime: 5 * 60 * 1000,
    });

  updateProductOptions = () =>
    mutationOptions<Product, Error, { id: number; updates: any }>({
      mutationKey: ['updateProduct'],
      mutationFn: ({ id, updates }) =>
        lastValueFrom(this.http.patch<Product>(`${this.baseUrl}/${id}`, updates)),
      onSuccess: (updatedProduct) => {
        this.queryClient.invalidateQueries({ queryKey: ['products'] });
        console.log('Product updated successfully:', updatedProduct);
      },
      onError: (error) => {
        console.error('Failed to update product:', error);
      },
    });
}
