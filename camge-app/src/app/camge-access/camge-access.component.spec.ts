import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CamgeAccessComponent } from './camge-access.component';

describe('CamgeAccessComponent', () => {
  let component: CamgeAccessComponent;
  let fixture: ComponentFixture<CamgeAccessComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CamgeAccessComponent]
    });
    fixture = TestBed.createComponent(CamgeAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
