import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { TodoComponent } from './components/todo/todo.component'; 
import { NaviComponent } from './components/navi/navi.component';
import { UserComponent } from './components/user/user.component';
import { TodoApp } from './todoAppProject/components/todo-app/todo-app.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TodoComponent, UserComponent, NaviComponent, TodoApp],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title: string = 'angularapp'; // tip güvenli olması için bu şekilde string olarak belirtebiliriz
  user: string = "Büşra Özdemir"
  
}
