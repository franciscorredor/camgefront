import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalityResultComponent } from './personality-result.component';

describe('PersonalityResultComponent', () => {
  let component: PersonalityResultComponent;
  let fixture: ComponentFixture<PersonalityResultComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PersonalityResultComponent]
    });
    fixture = TestBed.createComponent(PersonalityResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
