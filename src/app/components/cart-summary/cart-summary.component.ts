import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { CartItem } from '../../models/cartItem';
import { CartService } from '../../services/cart.service';
import { Todo } from '../../models/todo';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.css'
})
export class CartSummaryComponent {
  cartItems: CartItem[]=[];

  constructor(private cartService: CartService, private toastrService: ToastrService) {}

  ngOnInit(): void {
    this.getCart();
  }

  getCart(){
    this.cartItems = this.cartService.list();
  }

  removeFromCart(todo: Todo){
    this.cartService.removeFromCart(todo);
    this.toastrService.error(todo.title + " sepetten silindi.");
  }
}
