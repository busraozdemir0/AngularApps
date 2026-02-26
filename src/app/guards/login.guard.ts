import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

/* Kullanıcının bir rotaya erişmeye çalıştığında (örneğin /todos/add sayfasına), login.guard çalışır ve kullanıcının oturum açıp 
 açmadığını kontrol eder. Oturum açıksa true döndürür ve erişime izin verir; aksi takdirde false döndürür ve genellikle 
 kullanıcıyı /login sayfasına yönlendirir. */

export const loginGuard: CanActivateFn = (route, state) => { // CanActivate: Bir rotaya erişimi kontrol eder. (En çok kullanılan tiptir. Örneğin, giriş yapmamış kullanıcıyı engellemek.)
  const authService = inject(AuthService);
  const toastrService = inject(ToastrService);
  const router = inject(Router);
  
  if(authService.isAuthenticated()){
    return true;
  } else{
    router.navigate(["/login"]);
    toastrService.info("Sisteme giriş yapmalısınız.");
    return false;
  }
};

// GUARDS : Koruyucular
// Ne İşe Yarar:
/* Yetkilendirme: Bir kullanıcının oturum açmış (login) olup olmadığını veya belirli bir role (Admin, User) sahip olup olmadığını
 kontrol ederek hassas sayfalara (örneğin /admin, /profile) erişimi kısıtlamak. */