import { Component, OnInit } from '@angular/core';
import { CartService } from '../../Services/cart.service';
import { CartItemToProduct } from '../../model/cart.model';
import { OrderService } from '../../Services/order.service';
import { PaymentOrderRes, PaymentRequestDto } from '../../model/Payment.model';
import { AuthService } from '../../Services/auth.service';



@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  cartItems: CartItemToProduct[] = [];
  totalAmounts: number = 0;
  loading = false;

  constructor(private cartService: CartService,private orderService:OrderService,private authService: AuthService) {}

  ngOnInit(): void {
    this.loadCart();
  } 

  loadCart() {
    this.loading = true;
    this.cartService.getCart().subscribe({
      next: items => {
        this.cartItems = items || [];
        this.loading = false;
      },
      error: err => {
        console.error('Failed loading cart', err);
        this.loading = false;
        alert('Could not load cart');
      }
    });
  }

// component
removeItem(cartItemId: number) {
  if (!confirm('Remove this item from cart?')) return;

  this.cartService.removeFromCart(cartItemId).subscribe({
    next: () => {
      //  Update local array so UI re-renders immediately
      this.cartItems = this.cartItems.filter(i => i.cartItemId !== cartItemId);

      //  Recalculate total
      this.totalAmounts = this.cartItems.reduce((sum, i) => sum + i.totalPrice, 0);

      console.log('Item removed locally, no refresh needed');
    },
    error: err => {
      console.error('Remove failed', err);
      alert('Could not remove item');
    }
  });
}

  get totalAmount(): number {
    return this.cartItems.reduce((s, it) => s + (it.totalPrice ?? it.price * it.quantity), 0);
  }

//   increaseQty(item: CartItemToProduct) {
//   const newQty = item.quantity + 1;
//   this.cartService.updateQuantity(item.cartItemId, newQty).subscribe({
//     next: () => {
//       item.quantity = newQty;
//       item.totalPrice = item.price * item.quantity;
//       this.updateTotal();
//     },
//     error: err => {
//       console.error('Failed to increase quantity', err);
//       alert('Could not update quantity');
//     }
//   });
// }

increase(cartItemId: number) {
  this.cartService.updateQuantity(cartItemId, 1).subscribe({
    next: () => {
      const item = this.cartItems.find(i => i.cartItemId === cartItemId);
      if (item) {
        item.quantity++;
        item.totalPrice = item.price * item.quantity;
      }
    },
    error: err => alert("Could not increase quantity")
  }); 
}

decrease(cartItemId: number) {
  this.cartService.decreaseQuantity(cartItemId).subscribe({
    next: () => {
      const item = this.cartItems.find(i => i.cartItemId === cartItemId);
      if (item) {
        if (item.quantity > 1) {
          item.quantity--;
          item.totalPrice = item.price * item.quantity;
        }
      }
    },
    error: err => alert("Could not decrease quantity")
  }); 
}


private updateTotal() {
  this.totalAmounts = this.cartItems.reduce((sum, i) => sum + i.totalPrice, 0);
}


    checkout() {
  const userId = this.authService.getUserId();
  if (!userId) {
    alert('❌ User not logged in!');
    return;
  }

  const request: PaymentRequestDto = {
    userId,
    paymentMode: 'CreditCard',
    paymentStatus: 'Success',
    paymentDate: new Date().toISOString()
  };

  this.orderService.createOrderAfterPayment(request).subscribe({
    next: (res: PaymentOrderRes) => alert(`✅ Order created! OrderId: ${res.newOrderId}, Amount: ${res.totalAmount}`),
    error: (err) => { console.error(err); alert('Something went wrong while creating the order.'); }
  });
}
}      