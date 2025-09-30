import { HttpInterceptorFn } from '@angular/common/http';



export const authInterceptor: HttpInterceptorFn = (req, next) => {

  //  const token = localStorage.getItem('jwtToken'); // AuthService se bhi le sakte ho

  // if (token) {
  //   const cloned = req.clone({
  //     setHeaders: {
  //       Authorization: `Bearer ${token}`
  //     }
  //   });
  //   return next(cloned);
  // }

  return next(req);

};
