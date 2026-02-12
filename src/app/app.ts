import { Component, signal } from '@angular/core';
import { WidgetPalette } from './components/widget-palette/widget-palette';
import { DesignCanvas } from './components/design-canvas/design-canvas';
import { CanvasWidgetModel } from './models/canvas-widget.model';
import { PalettePreviewModel } from './models/palette-preview.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WidgetPalette, DesignCanvas],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('layout-builder');
  widgets: CanvasWidgetModel[] = [];
  palettePreview: PalettePreviewModel = { active: false, type: null, x: 0, y: 0 };

  onPalettePreviewChange(preview: PalettePreviewModel) {
    this.palettePreview = preview;
  }
}
