import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PruebapaypalComponent } from './pruebapaypal.component';

describe('PruebapaypalComponent', () => {
  let component: PruebapaypalComponent;
  let fixture: ComponentFixture<PruebapaypalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PruebapaypalComponent]
    });
    fixture = TestBed.createComponent(PruebapaypalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
