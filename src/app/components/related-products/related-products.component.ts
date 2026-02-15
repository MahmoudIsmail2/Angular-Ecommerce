import { Component, Input, OnInit } from '@angular/core';
import { IproductDetails } from '../../models/iproduct-details';
import { ProductsServiceService } from '../../services/products-service.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-related-products',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './related-products.component.html',
  styleUrl: './related-products.component.css'
})
export class RelatedProductsComponent implements OnInit {


  private _product?: IproductDetails;

  @Input()
  set product(value: IproductDetails | undefined) {
    this._product = value;
    this.getrelatedProducts();
  }

  get product(): IproductDetails | undefined {
    return this._product;
  }

  realtedProducts: any[] = [];
  constructor(private _productsService: ProductsServiceService) { }
  ngOnInit(): void {
    this.getrelatedProducts();
  }

  getrelatedProducts() {
    if (!this.product) {
      return;
    }
    this.realtedProducts = this._productsService.getRelatedProducts(this.product.id);
  }
}
