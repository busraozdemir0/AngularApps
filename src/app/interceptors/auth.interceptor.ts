import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    const newRequest = req.clone({
      headers: req.headers.set("Authorization", `Bearer ${token}`)
    });
    
    return next(newRequest);
  }

  return next(req);
};

/* Bu interceptor'ın temel görevi;

localStorage'dan veya bir hizmetten kimlik doğrulama (JWT) token'ını almak.

Giden HTTP isteğinin başlıklarına (Headers) bu token'ı bir Authorization: Bearer <token> başlığı olarak eklemek.

Böylece uygulamanızdaki her API çağrısı, bileşen kodunuzda ekstra bir çaba harcamadan otomatik olarak yetkilendirilmiş olur. */