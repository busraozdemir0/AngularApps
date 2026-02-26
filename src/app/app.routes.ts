import { Routes } from '@angular/router';
import { TodoComponent } from './components/todo/todo.component';
import { TodoAddComponent } from './components/todo-add/todo-add.component';
import { LoginComponent } from './components/login/login.component';
import { loginGuard } from './guards/login.guard';
import { TodoApp } from './todoAppProject/components/todo-app/todo-app.component';

export const routes: Routes = [
     {path:"", pathMatch:"full", component: TodoComponent}, // <router-outlet />'i göstereceğin component TodoComponent olsun demektir
     {path:"todos", component: TodoComponent}, // path'e todos eklenirse yine TodoComponent'i ver
     {path:"todos/user/:userId", component: TodoComponent}, 
     {path:"todos/add", component: TodoAddComponent , canActivate: [loginGuard]}, // canActivate: [loginGuard] => TodoAdd sayfasına gidebilmesi için eğer login olmamışsa login olması gerektiğini söylüyoruz
     {path:"login", component: LoginComponent}, 
     {path:"todo-app", component: TodoApp}, 
];

/* Özetle, bu dosyanın temel amacı şudur:

Tarayıcıdaki URL ile uygulamanızdaki hangi bileşenin (Component) eşleştirileceğini (render edileceğini) belirlemek. */