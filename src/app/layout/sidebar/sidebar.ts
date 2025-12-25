import { Component } from '@angular/core';
import { COLORS } from '../../shared/colors';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  colors = COLORS;
  
}
