import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanvasWidget } from './canvas-widget';

describe('CanvasWidget', () => {
  let component: CanvasWidget;
  let fixture: ComponentFixture<CanvasWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanvasWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CanvasWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
