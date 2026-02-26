import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-todo-add',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './todo-add.component.html',
  styleUrl: './todo-add.component.css'
})

export class TodoAddComponent {

  todoAddForm: FormGroup;

  constructor(private formBuilder: FormBuilder, 
    private todoService: TodoService, 
    private toastrService: ToastrService) {}

  ngOnInit(): void{
    this.createTodoAddForm();
  }

  createTodoAddForm(){
    this.todoAddForm = this.formBuilder.group({
      userId: ["", Validators.required],
      id: ["", Validators.required],
      title: ["", Validators.required],
      completed: ["", Validators.required]
    })
  }

  add(){
    if(this.todoAddForm.valid){
      let todoModel = Object.assign({}, this.todoAddForm.value);
      this.todoService.add(todoModel).subscribe(response => { // add methodu Observable tipinde olduğu için subscribe olmamız gerekir.
        console.log(response)
        this.toastrService.success("Todo başarıyla eklendi."); // asenkron çalışacağı için de toastr alertini burada yazabiliriz.
      }, responseError => {
        console.log(responseError.error);
      })
    }else{
      this.toastrService.error("Formunuzdaki veriler eksik ya da hatalı.");
    }
  }
}
