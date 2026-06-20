import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { ManageCategoryComponent } from './admin/manage-category/manage-category.component';
import { HomeComponent } from './user/home/home.component';
import { AboutComponent } from './user/about/about.component';
import { ViewCategoriesComponent } from './user/view-categories/view-categories.component';
import { ViewPaintingsComponent } from './admin/view-paintings/view-paintings.component';
import { ViewBidsComponent } from './admin/view-bids/view-bids.component';
import { ViewMypaintingsComponent } from './user/view-mypaintings/view-mypaintings.component';
import { UpdateProfileComponent } from './user/update-profile/update-profile.component';
import { RegisterComponent } from './user/register/register.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageUsersComponent } from './admin/manage-users/manage-users.component';
import { AddCategoryComponent } from './admin/manage-category/add-category/add-category.component';
import { UpdateCategoryComponent } from './admin/manage-category/update-category/update-category.component';
import { AdminLayoutComponent } from './admin/admin-layout/admin-layout.component';
import { UserLayoutComponent } from './user/user-layout/user-layout.component';
import { ViewuserBidsComponent } from './user/viewuser-bids/viewuser-bids.component';
import { ViewuserPaintingsComponent } from './user/viewuser-paintings/viewuser-paintings.component';
import { AddBidComponent } from './user/add-bid/add-bid.component';
import { ManagePaintingComponent } from './user/manage-painting/manage-painting.component';
import { AddPaintingComponent } from './user/manage-painting/add-painting/add-painting.component';
import { UpdatePaintingComponent } from './user/update-painting/update-painting.component';
import { ViewBidsInmypaintingsComponent } from './user/view-bids-inmypaintings/view-bids-inmypaintings.component';
import { ViewPaintingsByCategoryComponent } from './user/view-paintings-by-category/view-paintings-by-category.component';
import { userGuard } from './guard/user.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/user/home', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    {
        path: 'admin', component: AdminLayoutComponent, canActivate: [userGuard], children: [
            { path: 'manage-category', component: ManageCategoryComponent },
            { path: 'view-paintings', component: ViewPaintingsComponent },
            { path: 'view-bids/:id', component: ViewBidsComponent },
            { path: 'dashboard', component: DashboardComponent },
            { path: 'manage-users', component: ManageUsersComponent },
            { path: 'add-category', component: AddCategoryComponent },
            { path: 'update-category/:id', component: UpdateCategoryComponent },
        ]
    },
    {
        path: 'user', component: UserLayoutComponent, children: [
            { path: 'home', component: HomeComponent },
            { path: 'about', component: AboutComponent },
            { path: 'view-categories', component: ViewCategoriesComponent },
            { path: 'viewuser-paintings', component: ViewuserPaintingsComponent },
            { path: 'viewuser-bids/:id', component: ViewuserBidsComponent },
            { path: 'view-mypaintings', component: ViewMypaintingsComponent,canActivate: [userGuard] },
            { path: 'update-profile', component: UpdateProfileComponent,canActivate: [userGuard] },
            { path: 'register', component: RegisterComponent },
            { path: 'add-bid/:id', component: AddBidComponent,canActivate: [userGuard] },
            { path: 'manage-painting', component: ManagePaintingComponent },
            { path: 'add-painting', component: AddPaintingComponent,canActivate: [userGuard] },
            { path: 'update-painting/:id', component: UpdatePaintingComponent,canActivate: [userGuard] },
            { path: 'painting/bids/view/mypainting/:id', component: ViewBidsInmypaintingsComponent },
            { path: 'view-paintings-by-category/:id', component: ViewPaintingsByCategoryComponent },
        ]
    },
    { path: '**', component: PageNotFoundComponent },

];
