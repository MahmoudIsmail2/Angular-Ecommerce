import { Component, EventEmitter, Output } from '@angular/core';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatButtonModule} from '@angular/material/button';
import { CategoryService } from '../../services/category-service';
@Component({
  selector: 'app-categories',
  imports: [MatTooltipModule, MatButtonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {
  categories: any[] = [];
constructor(private _categoryService: CategoryService) { 

  this.categories = _categoryService.getAllCategories();
}
// define Event
@Output() onFilterByCategory = new EventEmitter<number>();
filterByCategory(catId:number){
  this.onFilterByCategory.emit(catId);
}
}
