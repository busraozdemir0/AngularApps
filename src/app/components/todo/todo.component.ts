import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { VatAddedPipe } from '../../pipes/vat-added.pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FilterPipePipe } from '../../pipes/filter-pipe.pipe';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, RouterModule, VatAddedPipe, FormsModule, ReactiveFormsModule, FilterPipePipe],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent implements OnInit {
  //products: Product[] = []; // db'den çekilseydi product olarak kullanılacaktı

  todos: Todo[] = [];
  dataLoaded = false;
  filterText = "";

  constructor(private todoService: TodoService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private cartService: CartService) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      if (params["userId"]) { // parametrelerin içinde userId varsa
        this.getTodosByUser(+params["userId"]);
      }
      else {
        this.getTodos();
      }
    })
  }

  getTodos() {
    this.todoService.getTodos().subscribe(response => { // asenkron yapıda çalışır
      this.todos = response;
      this.dataLoaded = true;
    });
  }

  getTodosByUser(userId: number) {
    this.todoService.getTodosByUser(userId).subscribe(response => {
      this.todos = response;
      this.dataLoaded = true;
      return response;
    });
  }

  addToCart(todo: Todo) {
    //if(todo.id === 1){
    //this.toastrService.error("Hata", "Bu ürün sepete eklenemez.");
    //}else{
    this.toastrService.success("Sepete eklendi.", todo.title);
    this.cartService.addToCart(todo);
    //}
  }
}
