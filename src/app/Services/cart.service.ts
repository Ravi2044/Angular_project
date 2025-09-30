import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AddCartDto, CartItemToProduct } from '../model/cart.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'https://localhost:7174/api/CartItem'; // <-- adjust if needed

  constructor(private http: HttpClient, private authService: AuthService) {}

 

  // Add or update (backend sp will find/create CartId using UserId)
addToCart(productId: number, quantity = 1): Observable<any> {
  const userId = this.authService.getUserId();
  const dto = {
    id: 0,              
    cartId: 0,          
    userId: userId ?? 0,
    productId,
    quantity
  };
      return this.http.post(`${this.apiUrl}/add`, dto);
}

  // Get current user's cart items
 getCart(): Observable<CartItemToProduct[]> {
  const userId = this.authService.getUserId() ?? 0;

  // ✅ correct way for your API
  return this.http.get<CartItemToProduct[]>(`${this.apiUrl}/${userId}`);
}

  // Remove by cartItemId  
  removeFromCart(cartItemId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${cartItemId}`);
  }

  updateQuantity(cartItemId: number, quantity: number): Observable<any> {
  return this.http.put(`${this.apiUrl}/updateQuantity`, { cartItemId, quantity });
}
decreaseQuantity(cartItemId: number): Observable<any> {
  return this.http.put(`${this.apiUrl}/decrease/${cartItemId}`, { });
}
}


