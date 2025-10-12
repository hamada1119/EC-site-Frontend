import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Product } from './models/products.model';
import { ProductService } from './services/product/product';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public title = 'angular-project'
  private ProductService = inject(ProductService);
  public isCartVisible: boolean = false;
  public cartItems: Product[] = []
  private addToCartSubscription: Subscription;

  constructor () {
    this.addToCartSubscription = this.ProductService.onAddToCart$
    .subscribe((res: Product) => {
      this.cartItems.unshift(res); 
    });
  }

  public ngOnDestroy(): void {
    if(this.addToCartSubscription){
      this.addToCartSubscription.unsubscribe();
    }
  }

  public showCart(): void {
    this.isCartVisible = !this.isCartVisible;
  }

  public trackByIndex(index: number, item: Product):number {
    return index;
  }


}

