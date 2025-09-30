import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from '../../Services/product.service';
import { CartService } from '../../Services/cart.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = true;
    // 🔹 Track which product descriptions are expanded
  expanded: { [key: number]: boolean } = {};

  constructor(private productService: ProductService, private cartService: CartService) { }

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching products', err);  
        this.loading = false;
      }   
    });   
  }
    toggleDescription(productId: number) {
    this.expanded[productId] = !this.expanded[productId];
  }

   addToCart(product: any) {
  this.cartService.addToCart(product.id, 1).subscribe({
    next: () => alert(`${product.title} added to cart`),
    error: err => alert('Error adding to cart: ' + err.message)
  });
}
}


