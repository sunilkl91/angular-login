import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ListStore } from './list.store';
import { ListItem } from '../../models/listState';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { LoadingSpinnerComponent } from '../shared/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatListModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    LoadingSpinnerComponent
  ],
  providers: [ListStore],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  items$: Observable<ListItem[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor(
    private listStore: ListStore,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.items$ = this.listStore.items$;
    this.loading$ = this.listStore.loading$;
    this.error$ = this.listStore.error$;
  }

  ngOnInit(): void {
    this.listStore.loadItems();
  }

  logout(): void {
    this.authService.logout();
  }

  getInitials(item: ListItem): string {
    return item.name.charAt(0).toUpperCase();
  }
}

