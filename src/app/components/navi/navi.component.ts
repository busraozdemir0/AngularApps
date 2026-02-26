import { Component } from '@angular/core';
import { CartSummaryComponent } from '../cart-summary/cart-summary.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navi',
  standalone: true,
  imports: [CartSummaryComponent],
  templateUrl: './navi.component.html',
  styleUrl: './navi.component.css'
})
export class NaviComponent {
  constructor(private router: Router) { } 

  goToTodos(): void {
    this.router.navigate(['/todos']); 
  }

  goToTodoAdd(): void {
    this.router.navigate(['/todos/add']); 
  }

  goToLoginPage(): void {
    this.router.navigate(['/login']); 
  }

  goToTodoAppProjectPage(): void {
    this.router.navigate(['/todo-app']); 
  }
}
