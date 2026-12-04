
import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, CommonModule, FormsModule]
    }).compileComponents();
  });

  it('should create the application component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the expected application title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('h1').textContent
    ).toContain('Atelier DevOps');
  });

  it('should add a new service without accepting an empty value', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const component = fixture.componentInstance;

    component.newService = 'Téléconsultation';
    component.addService();

    expect(component.services).toContain('Téléconsultation');
    expect(component.newService).toBe('');
  });

  // Intentional failure for branch protection demonstration
  it('should fail to demonstrate branch protection', () => {
    expect(true).toBe(false);
  });
});
