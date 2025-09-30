import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaymentOrderRes, PaymentRequestDto } from '../model/Payment.model';
import { Order } from '../model/order.model';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})
export class OrderService {

   private apiUrl = 'https://localhost:7174/api/Payment/create-order';
   private orderApi='https://localhost:7174/api/Payment' 

  constructor(private http: HttpClient,private authService: AuthService) {}

  createOrderAfterPayment(request: PaymentRequestDto): Observable<PaymentOrderRes> {
    return this.http.post<PaymentOrderRes>(`${this.apiUrl}`, request);
  }

  
  getOrders(): Observable<Order[]> {
    const userId = this.authService.getUserId(); // Get logged-in user's id
    if (!userId) throw new Error('User not logged in');

    return this.http.get<Order[]>(`${this.orderApi}/user/${userId}`);
  }
}

