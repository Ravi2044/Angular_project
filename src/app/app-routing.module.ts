import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Pages/login/login.component';
import { RegisterComponent } from './Pages/register/register.component';
import { ProductsComponent } from './Pages/products/products.component';
import { CartComponent } from './Pages/cart/cart.component';
import { OrderService } from './Services/order.service';
import { OrdersComponent } from './Pages/order/order.component';

const routes: Routes = [
   { path: '', component: ProductsComponent }, 

   { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
   { path: 'products', component: ProductsComponent },
   {path:'cart',component:CartComponent},
   {path:'order',component:OrdersComponent},
     { path: '**', redirectTo: '' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
