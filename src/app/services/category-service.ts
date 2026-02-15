import { Injectable } from '@angular/core';
import { ICategory } from '../models/icategory';

@Injectable({
  providedIn: 'root'

})
export class CategoryService {

  categories: ICategory[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
    { id: 3, name: 'Clothing' },
    { id: 4, name: 'Home & Kitchen' },
    { id: 5, name: 'Sports & Outdoors' },
    { id: 6, name: 'Toys & Games' },
    { id: 7, name: 'Health & Personal Care' },
    { id: 8, name: 'Automotive' },
    { id: 9, name: 'Beauty' },
    { id: 10, name: 'Grocery' }

  ];
  constructor() { }

  getAllCategories() {
    return this.categories;
  }
  getCategoryById(id: number) {
    return this.categories.find(c => c.id === id);
  }
}
