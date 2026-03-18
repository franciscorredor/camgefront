import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalityQuestionsComponent } from './personality-questions.component';

describe('PersonalityQuestionsComponent', () => {
  let component: PersonalityQuestionsComponent;
  let fixture: ComponentFixture<PersonalityQuestionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PersonalityQuestionsComponent]
    });
    fixture = TestBed.createComponent(PersonalityQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
