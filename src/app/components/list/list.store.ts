import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { Observable, of } from 'rxjs';
import { switchMap, tap, catchError, finalize } from 'rxjs/operators';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ListItem, ListState } from 'src/app/models/listState';

@Injectable()
export class ListStore extends ComponentStore<ListState> {
  private readonly API_URL = `${environment.API_URL}/items`;

  readonly items$: Observable<ListItem[]> = this.select(state => state.items);
  readonly loading$: Observable<boolean> = this.select(state => state.loading);
  readonly error$: Observable<string | null> = this.select(state => state.error);

  constructor(private http: HttpClient) {
    super({
      items: [],
      loading: false,
      error: null
    });
  }

  readonly loadItems = this.effect((trigger$: Observable<void>) =>
    trigger$.pipe(
      tap(() => this.patchState({ loading: true, error: null })),
      switchMap(() =>
        this.http.get<ListItem[]>(this.API_URL).pipe(
          tap((items) => {
            this.patchState({
              items: items || [],
              loading: false,
              error: null
            });
          }),
          catchError((error: HttpErrorResponse) => {
            console.error('Error loading items:', error);
            this.patchState({
              items: [],
              loading: false,
              error: 'Failed to load items. Please try again later.'
            });
            return of([]);
          }),
          finalize(() => {
            // Ensure loading is set to false even if there's an unexpected error
            this.patchState({ loading: false });
          })
        )
      )
    )
  );
}

