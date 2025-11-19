import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ListComponent } from './list.component';
import { ListStore } from './list.store';
import { ListItem } from '../../models/listState';
import { AuthService } from '../../services/auth.service';
import { RouterTestingModule } from "@angular/router/testing";


describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let listStore: ListStore;
  let loadItemsSpy: jasmine.Spy;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['logout']);

    await TestBed.configureTestingModule({
      imports: [ListComponent, BrowserAnimationsModule, HttpClientTestingModule,RouterTestingModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        ListStore
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    listStore = TestBed.inject(ListStore);
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call authService.logout when logout is called', () => {
    component.logout();
    expect(authService.logout).toHaveBeenCalled();
  });

  it('should get initials correctly', () => {
    const item: ListItem = { id: 1, name: 'Item 1', description: 'Description 1' };
    expect(component.getInitials(item)).toBe('I');
  });
});

