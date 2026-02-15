import { Component } from '@angular/core';
import { ImagesServiceService } from '../../services/images-service.service';

@Component({
  selector: 'app-slider',
  standalone: true,
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css'
})
export class SliderComponent {

  images: string[] = [];
  constructor(private _imagesService: ImagesServiceService) {
    this.images = this._imagesService.GetAllImages();
  }
  currentIndex: number = 0; 
  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  previous() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
