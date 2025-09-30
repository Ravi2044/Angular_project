import { Component, OnInit } from '@angular/core';
import { Order } from '../../model/order.model';
import { OrderService } from '../../Services/order.service';

@Component({
  selector: 'app-order',
  standalone: false,
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = false;
  error = '';

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.loading = true;
    this.error = '';
    try {
      this.orderService.getOrders().subscribe({
        next: (res: Order[]) => {
          this.orders = res;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load orders';
          this.loading = false;
        }
      });
    } catch (ex) {
      this.error = (ex as Error).message;
      this.loading = false;
    }
  }
}
