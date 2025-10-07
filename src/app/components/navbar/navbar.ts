import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, 
    DialogModule,CommonModule ], 
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
  
})
export class Navbar {
  cartVisible: boolean = false; 

}
