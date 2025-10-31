import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CybersecurityDashboardComponent } from './cybersecurity-dashboard.component';

describe('CybersecurityDashboardComponent', () => {
  let component: CybersecurityDashboardComponent;
  let fixture: ComponentFixture<CybersecurityDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CybersecurityDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CybersecurityDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
