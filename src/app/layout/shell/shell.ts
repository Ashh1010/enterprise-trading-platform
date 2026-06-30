import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Sidebar } from "../sidebar/sidebar";
import { Footer } from "../footer/footer";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell',
  imports: [Navbar, Sidebar, RouterOutlet, Footer],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class ShellComponent {

}
