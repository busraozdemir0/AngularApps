import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { LoginModel } from '../models/loginModel';
import { HttpClient } from '@angular/common/http';
import { TokenModel } from '../models/tokenModel';
import { SingleResponseModel } from '../models/singleResponseModel';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  apiUrl = "https://api.escuelajs.co/api/v1/auth/login"; // fake api ({ "email": "john@mail.com","password": "changeme"})

  constructor(private httpClient: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  login(loginModel: LoginModel){
    // return this.httpClient.post<SingleResponseModel<TokenModel>>(this.apiUrl, loginModel);
    return this.httpClient.post<TokenModel>(this.apiUrl, loginModel);
  }

  // isAuthenticated(){
  //   if(localStorage.getItem("access_token")){
  //     return true;
  //   }else{
  //     return false;
  //   }
  // }
  isAuthenticated(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      // Sadece tarayıcı ortamında localStorage'a eriş.
      if (localStorage.getItem('access_token')) {
        console.log(localStorage.getItem('access_token'))
        return true;
      }
    }
    // Sunucu tarafındaysa veya token yoksa false dön.
    return false;
  }
}
