import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionsAiComponent } from './questions-ai.component';

describe('QuestionsAiComponent', () => {
  let component: QuestionsAiComponent;
  let fixture: ComponentFixture<QuestionsAiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [QuestionsAiComponent]
    });
    fixture = TestBed.createComponent(QuestionsAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
