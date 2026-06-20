import { Component } from '@angular/core';
import { AdminFooterComponent } from "./admin-footer/admin-footer.component";
import { AdminHeaderComponent } from './admin-header/admin-header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [AdminFooterComponent, AdminHeaderComponent, RouterOutlet],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {

}
