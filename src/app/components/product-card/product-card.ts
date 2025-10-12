import { Component, Input, inject } from '@angular/core';
import { Product } from '../../models/products.model';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product/product';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input() product!: Product;

  private ProductService = inject(ProductService)

  public addToCart(addedProduct: Product): void{
    this.ProductService.onAddToCart$.next(addedProduct);
  }

}
