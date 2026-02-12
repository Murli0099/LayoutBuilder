import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetPalette } from './widget-palette';

describe('WidgetPalette', () => {
  let component: WidgetPalette;
  let fixture: ComponentFixture<WidgetPalette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetPalette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetPalette);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
