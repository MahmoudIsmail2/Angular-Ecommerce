import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class ImagesServiceService {

  constructor() { }
  images: string[] = [
    'https://picsum.photos/id/1015/900/400',
    'https://picsum.photos/id/1016/900/400',
    'https://picsum.photos/id/1018/900/400',
    'https://picsum.photos/id/1020/900/400',
    'https://picsum.photos/id/1024/900/400',
    'https://picsum.photos/id/1025/900/400'
  ];
  GetAllImages() {
    return this.images;
  }
}
