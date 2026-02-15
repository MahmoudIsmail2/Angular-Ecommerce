import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ProductsServiceService } from '../../services/products-service.service';
import { IProduct } from '../../models/iproduct';
import { CurrencyPipe, NgClass } from '@angular/common';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe, NgClass, MatPaginatorModule ,RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit, OnChanges {

  @Input() categoryId: number = 0;

  products: IProduct[] = [];
  pagedProducts: IProduct[] = [];

  pageSize = 5;
  currentPage = 0;

  constructor(private _productsService: ProductsServiceService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['categoryId']) {
      this.loadProducts();
    }
  }

  private loadProducts(): void {
    // Reset page when category changes
    this.currentPage = 0;

    if (this.categoryId === 0) {
      this.products = this._productsService.getAllProducts();
    } else {
      this.products = this._productsService.getProductsByCategory(this.categoryId);
    }

    this.updatePagedProducts();
  }

  private updatePagedProducts(): void {
    const startIndex = this.currentPage * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedProducts = this.products.slice(startIndex, endIndex);
  }

  handlePageEvent(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.updatePagedProducts();
  }

  addToCart(product: IProduct): void {
    console.log(`Added to cart: ${product.name}`);
  }
}
