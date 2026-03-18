import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnswerAiComponent } from './answer-ai.component';

describe('AnswerAiComponent', () => {
  let component: AnswerAiComponent;
  let fixture: ComponentFixture<AnswerAiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AnswerAiComponent]
    });
    fixture = TestBed.createComponent(AnswerAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
