import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe, NgClass,Location } from '@angular/common';
import { ProductsServiceService } from '../../services/products-service.service';
import { CategoryService } from '../../services/category-service';
import { IProduct } from '../../models/iproduct';
import { IproductDetails } from '../../models/iproduct-details';
import { RelatedProductsComponent } from "../related-products/related-products.component";

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [NgClass, CurrencyPipe, RelatedProductsComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {

  productDetails?: IproductDetails;

  constructor(
    private _activatedRoute: ActivatedRoute,
    private _productService: ProductsServiceService,
    private _categoryService: CategoryService,
    private _locationService: Location

  ) { }

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.loadProductDetails(id);
    });
  }

  private loadProductDetails(id: number): void {

    const product = this._productService.getProductById(id);

    if (!product) {
      return; // or navigate to not found page
    }

    const categoryName =
      this._categoryService.getCategoryById(product.catId)?.name
      ?? 'Unknown Category';

    this.productDetails = this.mapToDetails(product, categoryName);
  }

  private mapToDetails(product: IProduct, categoryName: string): IproductDetails {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      description: product.description,
      imageUrl: product.imageUrl,
      category: categoryName
    };
  }
  goBack(): void {
    this._locationService.back();
  }
}
