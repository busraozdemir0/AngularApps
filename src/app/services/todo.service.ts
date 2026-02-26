import { HttpClient } from '@angular/common/http' // Bu kütüphane yardımıyla bir backend apisine istekte bulunabiliriz
import { Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  apiUrl = "https://jsonplaceholder.typicode.com/";

  constructor(private httpClient: HttpClient) { }

  getTodos(): Observable<Todo[]>{ // subscribe olunabilir bir veri döneceksin demek
      let newPath = this.apiUrl + "todos";
      return this.httpClient.get<Todo[]>(newPath);
  }

  getTodosByUser(userId: number): Observable<Todo[]>{ // tıklanan user'ın todo'ları listelenmesi için
      let newPath = this.apiUrl + "todos?userId="+userId;
      return this.httpClient.get<Todo[]>(newPath);
  }

  add(todo: Todo){
    return this.httpClient.post(this.apiUrl + "/todos", todo); // fake api kullandığımız için ekleme gerçekleşmeyecek ama başarılı olmuş gibi gözükecektir.
  }
}
