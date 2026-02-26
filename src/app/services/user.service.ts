import { HttpClient } from '@angular/common/http' // Bu kütüphane yardımıyla bir backend apisine istekte bulunabiliriz
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiUrl = "https://jsonplaceholder.typicode.com/users";

  constructor(private httpClient: HttpClient) { }

  getUsers(): Observable<User[]>{ // subscribe olunabilir bir veri döneceksin demek
      return this.httpClient.get<User[]>(this.apiUrl);
  }
}
