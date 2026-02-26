import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})

export class UserComponent implements OnInit{

  users: User[] = [];
  currentUser : User;

  constructor(private userService: UserService){}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers(){
    this.userService.getUsers().subscribe(response => { // asenkron yapıda çalışır
      this.users = response;
    });
  }

  setCurrentUser(user: User){
    this.currentUser = user;
  }

  getCurrentUserClass(user: User){
    if(user == this.currentUser){
      return "list-group-item active";
    }else{
      return "list-group-item";
    }
  }

  getAllUserClass(){
    if(!this.currentUser){
      return "list-group-item active";
    }else{
      return "list-group-item";
    }
  }
}
