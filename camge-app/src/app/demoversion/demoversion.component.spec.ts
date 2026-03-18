import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoversionComponent } from './demoversion.component';

describe('DemoversionComponent', () => {
  let component: DemoversionComponent;
  let fixture: ComponentFixture<DemoversionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DemoversionComponent]
    });
    fixture = TestBed.createComponent(DemoversionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
