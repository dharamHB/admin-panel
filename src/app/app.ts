import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from './pages/layout/header';
import { Loader } from "./pages/common/loader/loader";

@Component({
  imports: [RouterModule, CommonModule, Header, Loader],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'admin-workspace';
}
