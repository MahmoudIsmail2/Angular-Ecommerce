import {  Component } from '@angular/core'
import { SliderComponent } from '../slider/slider.component';
import { ProductsComponent } from '../products/products.component';
import { CategoriesComponent } from '../categories/categories.component';
import { ProductsServiceService } from '../../services/products-service.service';

@Component({
  selector: 'app-home',
  imports: [SliderComponent,ProductsComponent,CategoriesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent{
  categoryId:number=0;
  constructor(private _productService: ProductsServiceService) { }
  filterByCategory(catId:number){
   this.categoryId=catId;
}



}
