import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root'
})
export class ProductsServiceService {

  products: IProduct[] = [

  // 🔌 Electronics (catId: 1)
  {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    quantity: 10,
    description: 'High-performance laptop.',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
    catId: 1
  },
  {
    id: 2,
    name: 'Smartphone',
    price: 699.99,
    quantity: 4,
    description: 'Latest generation smartphone.',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
    catId: 1
  },

  // 📚 Books (catId: 2)
  {
    id: 3,
    name: 'Clean Code Book',
    price: 39.99,
    quantity: 30,
    description: 'A handbook of agile software craftsmanship.',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
    catId: 2
  },
  {
    id: 4,
    name: 'Design Patterns Book',
    price: 49.99,
    quantity: 20,
    description: 'Elements of reusable object-oriented software.',
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600',
    catId: 2
  },

  // 👕 Clothing (catId: 3)
  {
    id: 5,
    name: 'Men T-Shirt',
    price: 19.99,
    quantity: 2,
    description: 'Comfortable cotton t-shirt.',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    catId: 3
  },
  
  // 🏠 Home & Kitchen (catId: 4)
  {
    id: 7,
    name: 'Coffee Maker',
    price: 89.99,
    quantity: 12,
    description: 'Automatic drip coffee machine.',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
    catId: 4
  },
  {
    id: 8,
    name: 'Blender',
    price: 59.99,
    quantity: 6,
    description: 'High-speed kitchen blender.',
    imageUrl: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600',
    catId: 4
  },

  // 🏋 Sports & Outdoors (catId: 5)
  {
    id: 9,
    name: 'Dumbbell Set',
    price: 129.99,
    quantity: 10,
    description: 'Adjustable weight dumbbells.',
    imageUrl: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600',
    catId: 5
  },
  {
    id: 10,
    name: 'Camping Tent',
    price: 199.99,
    quantity: 7,
    description: '4-person waterproof camping tent.',
    imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600',
    catId: 5
  },

  // 🎮 Toys & Games (catId: 6)
  {
    id: 11,
    name: 'LEGO Set',
    price: 59.99,
    quantity: 35,
    description: 'Creative building blocks set.',
    imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600',
    catId: 6
  },
  {
    id: 12,
    name: 'Board Game',
    price: 34.99,
    quantity: 20,
    description: 'Fun family board game.',
    imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600',
    catId: 6
  },

  // 💊 Health & Personal Care (catId: 7)
  {
    id: 13,
    name: 'Electric Toothbrush',
    price: 49.99,
    quantity: 22,
    description: 'Rechargeable electric toothbrush.',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600',
    catId: 7
  },

  // 🚗 Automotive (catId: 8)
  {
    id: 14,
    name: 'Car Vacuum Cleaner',
    price: 39.99,
    quantity: 15,
    description: 'Portable car vacuum cleaner.',
    imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600',
    catId: 8
  },

  // 💄 Beauty (catId: 9)
  {
    id: 15,
    name: 'Makeup Kit',
    price: 89.99,
    quantity: 30,
    description: 'Complete professional makeup kit.',
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600',
    catId: 9
  },

  // 🛒 Grocery (catId: 10)
  {
    id: 16,
    name: 'Organic Coffee Beans',
    price: 14.99,
    quantity: 100,
    description: 'Premium organic roasted coffee beans.',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
    catId: 10
  }
];

  constructor() { }

  getAllProducts() {
    return this.products;
  }
  getProductsByCategory(catId: number) {
    return this.products.filter(p => p.catId === catId);
  }
  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }
  getRelatedProducts(productId:number) {
    const product = this.getProductById(productId);
    if (!product) {
      return [];
    }
    return this.products.filter(p => p.catId === product.catId && p.id !== productId);
  }
}
