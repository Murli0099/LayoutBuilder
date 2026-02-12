import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CanvasWidgetModel } from '../../models/canvas-widget.model';
import { PalettePreviewModel } from '../../models/palette-preview.model';
import { CanvasWidget } from '../canvas-widget/canvas-widget';

@Component({
  selector: 'app-design-canvas',
  standalone: true,
  imports: [CommonModule, DragDropModule, CanvasWidget],
  templateUrl: './design-canvas.html',
  styleUrls: ['./design-canvas.css'],
})
export class DesignCanvas {
  @ViewChild('canvasHost', { static: true }) canvasHost!: ElementRef<HTMLElement>;
  @Input() widgets: CanvasWidgetModel[] = [];
  @Input() palettePreview: PalettePreviewModel = { active: false, type: null, x: 0, y: 0 };
  @Output() widgetsChange = new EventEmitter<CanvasWidgetModel[]>();

  onDrop(event: CdkDragDrop<CanvasWidgetModel[], any, any>) {
    if (event.previousContainer.id !== 'paletteList' || event.container.id !== 'canvasList') {
      return;
    }

    const data = event.item.data as { type?: CanvasWidgetModel['type'] } | undefined;
    if (!data?.type) return;

    const rect = this.canvasHost.nativeElement.getBoundingClientRect();
    const pointerX =
      event.dropPoint?.x ?? ('clientX' in event.event ? Number(event.event.clientX) : rect.left);
    const pointerY =
      event.dropPoint?.y ?? ('clientY' in event.event ? Number(event.event.clientY) : rect.top);

    const widgetSizeByType: Record<CanvasWidgetModel['type'], { w: number; h: number }> = {
      input: { w: 220, h: 54 },
      button: { w: 220, h: 54 },
      dropdown: { w: 220, h: 54 },
    };
    const size = widgetSizeByType[data.type];

    const x = Math.max(0, Math.min(Math.round(pointerX - rect.left), Math.max(0, rect.width - size.w)));
    const y = Math.max(0, Math.min(Math.round(pointerY - rect.top), Math.max(0, rect.height - size.h)));

    const newWidget: CanvasWidgetModel = {
      id: crypto.randomUUID(),
      type: data.type,
      x,
      y,
      w: size.w,
      h: size.h,
    };

    this.widgetsChange.emit([...this.widgets, newWidget]);
  }

  updateWidget(updated: CanvasWidgetModel) {
    this.widgetsChange.emit(this.widgets.map((w) => (w.id === updated.id ? updated : w)));
  }

  get previewLeft(): number {
    return this.canvasHost.nativeElement.getBoundingClientRect().left + this.palettePreview.x;
  }

  get previewTop(): number {
    return this.canvasHost.nativeElement.getBoundingClientRect().top + this.palettePreview.y - 24;
  }
}
