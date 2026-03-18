import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaypalcamgeComponent } from './paypalcamge.component';

describe('PaypalcamgeComponent', () => {
  let component: PaypalcamgeComponent;
  let fixture: ComponentFixture<PaypalcamgeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PaypalcamgeComponent]
    });
    fixture = TestBed.createComponent(PaypalcamgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
