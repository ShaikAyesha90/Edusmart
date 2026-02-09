import { Injectable } from '@angular/core';
import { CanActivate, CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) { }

    canActivate(): boolean {
        if (this.authService.isLoggedIn) {
            return true;
        }
        this.router.navigate(['/login']);
        return false;
    }
}

@Injectable({
    providedIn: 'root'
})
export class GuestGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) { }

    canActivate(): boolean {
        if (!this.authService.isLoggedIn) {
            return true;
        }
        this.navigateToDashboard();
        return false;
    }

    private navigateToDashboard(): void {
        const role = this.authService.userRole;
        switch (role) {
            case Role.ADMIN:
                this.router.navigate(['/admin']);
                break;
            case Role.INSTRUCTOR:
                this.router.navigate(['/instructor']);
                break;
            case Role.STUDENT:
            default:
                this.router.navigate(['/student']);
                break;
        }
    }
}

@Injectable({
    providedIn: 'root'
})
export class RoleGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot): boolean {
        const expectedRoles = route.data['roles'] as Role[];

        if (!this.authService.isLoggedIn) {
            this.router.navigate(['/login']);
            return false;
        }

        if (expectedRoles && !this.authService.hasAnyRole(expectedRoles)) {
            this.router.navigate(['/unauthorized']);
            return false;
        }

        return true;
    }
}
