// components/home/home.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/products.model';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../../services/product/product';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  public categoryList: string[] = ['Fridge', 'Washer', 'Kitchen', 'Vacuum', 'Climate', 'TV', 'Other'];
  
  public productList: Product[] = [];
  public filteredProducts: Product[] = [];
  public selectedCategory: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }


  private loadProducts(): void {
    if (this.selectedCategory) {
      this.productService.getProductsByCategory(this.selectedCategory)
        .subscribe(products => {
          this.productList = this.markNewProducts(products);
          this.filteredProducts = this.productList;
        });
    } else {
      this.productService.getProducts()
        .subscribe(products => {
          this.productList = this.markNewProducts(products);
          this.filteredProducts = this.productList;
        });
    }
  }

  public trackByIndex(index: number, item: any): number {
    return index;
  }

  private markNewProducts(productList: Product[]): Product[] {
    const referenceDate = new Date('2024-04-01');
    const threeMonthAgo = new Date(referenceDate);
    threeMonthAgo.setMonth(threeMonthAgo.getMonth() - 3);

    return productList.map(product => ({
      ...product,
      isNew: new Date(product.releaseDate) > threeMonthAgo
    }));
  }

  public filterCategory(category: string): void {
    if (this.selectedCategory === category) {
      this.selectedCategory = '';
    } else {
      this.selectedCategory = category;
    }
    this.loadProducts();
  }

  public sortProducts(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      const sortOption = target.value;
      switch (sortOption) {
        case 'priceAsc':
          this.filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'priceDesc':
          this.filteredProducts.sort((a, b) => b.price - a.price);
          break;
        default:
          this.filteredProducts.sort((a, b) => a.productId - b.productId);
          break;
      }
    }
  }
}