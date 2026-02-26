import { DatePipe, isPlatformBrowser, NgClass } from '@angular/common';
import { Component, OnInit, signal, computed, PLATFORM_ID, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-app',
  standalone: true,
  imports: [FormsModule, NgClass, DatePipe],
  templateUrl: './todo-app.component.html',
  styleUrl: './todo-app.component.css',
})
export class TodoApp implements OnInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
  
  newTask: TodoItemModel = new TodoItemModel();
  localKeyName: string = 'todoItems';

  todoList = signal<TodoItemModel[]>([]);
  
  searchText = signal<string>('');

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const localData = localStorage.getItem(this.localKeyName);
      if (localData != null) {
        this.todoList.set(JSON.parse(localData));
      }
    }
  }

  onSaveNewTask() {
    debugger;
    setTimeout(() => {
      this.generateNewId();

      // Her yeni todo için tarih ve varsayılan status ata
      this.newTask.createdDate = new Date();
      if (!this.newTask.status) {
        this.newTask.status = 'Pending';
      }

      const strData = JSON.stringify(this.newTask);
      const parseData = JSON.parse(strData);
      //const oldArray = this.todoList();
      //const newArray = [...oldArray, parseData];
      //this.todoList.set(newArray); // unshift => yeni bir öğeyi dizinin en başına (0. indekse) ekler. push methodu ise listenin sonuna ekler
      this.todoList.update(oldData => [...oldData, parseData]);
      this.saveData();

      this.onReturnAdd();
    }, 1000);
  }

  generateNewId(){
    const newDate = new Date();
    this.newTask.todoItemId = this.todoList().length +1 + newDate.getDay() + newDate.getMilliseconds();
  }

  onEdit(data: TodoItemModel){
    const newClone = structuredClone(data);
    this.newTask = newClone;
  }

  onUpdateItem(){
    debugger;
    const editData = this.todoList().find(x => x.todoItemId == this.newTask.todoItemId);
    if(editData != undefined){
      editData.todoItem = this.newTask.todoItem;
      editData.status = this.newTask.status;
    }
    this.saveData();

    this.onReturnAdd();
  }

  onDelete(id: number){
    const isDelete = confirm("Silmek istediğinizden emin misiniz?");
    if(isDelete){
      const index = this.todoList().findIndex(x => x.todoItemId == id);
      this.todoList().splice(index, 1);
      this.saveData();
    }
  }

  saveData(){
      localStorage.setItem(this.localKeyName, JSON.stringify(this.todoList()));
  }

  onReturnAdd(){
     this.newTask = new TodoItemModel();
  }

  // sıralama
  onSort(event: any){
    const sortBy = event.target.value;
    const sortedList = [...this.todoList()];

    if(sortBy === 'Date'){
      sortedList.sort((a,b) =>
        new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
      );
    }
    else if(sortBy === 'Status'){
      sortedList.sort((a,b) => a.status.localeCompare(b.status));
    }
    else if(sortBy === 'Task'){
      sortedList.sort((a,b) => a.todoItem.localeCompare(b.todoItem));
    }

    this.todoList.set(sortedList);
  }

  // arama
  filteredTodoList = computed(() => {
    const search = this.searchText().toLowerCase();
    const list = this.todoList();

    if(!search)
      return list;

    return list.filter(item => 
      // item.todoItem.toLowerCase().includes(search) ||
      // item.status.toLowerCase().includes(search)
      item.todoItem.toLowerCase().startsWith(search) || 
      item.status.toLowerCase().startsWith(search)
    );
  });

}

class TodoItemModel {
  todoItemId: number;
  todoItem: string;
  createdDate: Date;
  status: string;

  constructor(){
    this.todoItemId = 0;
    this.todoItem = '';
    this.createdDate = new Date();
    this.status = 'Pending'; 
  }
}
