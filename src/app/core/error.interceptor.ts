import { HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      let message = 'Unknown error';

      if (error.status === 0) {
        message = 'Server not reachable';
      }

      if (error.error?.message) {
        message = error.error.message;
      }

      alert(message);

      return throwError(() => new Error(message));
    })
  );
};
