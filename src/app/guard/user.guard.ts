import { CanActivateFn } from '@angular/router';

export const userGuard: CanActivateFn = (route, state) => {

  if (sessionStorage.getItem("isLogin") == "true") {

    return true
  }
  else {
    return false

  }

  
};
