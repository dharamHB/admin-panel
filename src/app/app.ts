import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from './pages/layout/header';
import { Loader } from "./pages/common/loader/loader";
import { NgToastComponent } from "ng-angular-popup";

@Component({
  imports: [RouterModule, CommonModule, Header, Loader, NgToastComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'admin-workspace';
}
