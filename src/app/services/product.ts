import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
    public onAddToCart$: Subject<Product> = new Subject();
  
}
