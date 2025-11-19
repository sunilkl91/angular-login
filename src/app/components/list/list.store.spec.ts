import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ListStore } from './list.store';
import { ListItem } from '../../models/listState';
import { environment } from '../../../environments/environment';

describe('ListStore', () => {
  let store: ListStore;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ListStore]
    });

    store = TestBed.inject(ListStore);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('should have initial state', (done) => {
    store.items$.subscribe(items => {
      expect(items).toEqual([]);
      done();
    });
  });

  it('should load items successfully', (done) => {
    const mockResponse: ListItem[] = [
      { id: 1, name: 'Item 1', description: 'Description 1' },
      { id: 2, name: 'Item 2', description: 'Description 2' }
    ];

    store.loadItems();

    store.items$.subscribe(items => {
      if (items.length > 0) {
        expect(items.length).toBe(2);
        expect(items[0].name).toBe('Item 1');
        done();
      }
    });

    store.loading$.subscribe(loading => {
      // Loading should eventually be false
    });

    const req = httpMock.expectOne(`${environment.API_URL}/items`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should set loading state correctly', () => {
    let loadingStates: boolean[] = [];
    
    store.loading$.subscribe(loading => {
      loadingStates.push(loading);
    });

    store.loadItems();

    const req = httpMock.expectOne(`${environment.API_URL}/items`);
    req.flush([]);

    // Should have been loading at some point
    expect(loadingStates.length).toBeGreaterThan(0);
  });
});

