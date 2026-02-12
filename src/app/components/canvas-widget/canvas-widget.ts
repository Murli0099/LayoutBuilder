import { CdkDragEnd, CdkDragMove, CdkDragStart, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output } from '@angular/core';
import { CanvasWidgetModel } from '../../models/canvas-widget.model';

@Component({
  selector: 'app-canvas-widget',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  templateUrl: './canvas-widget.html',
  styleUrls: ['./canvas-widget.css'],
})
export class CanvasWidget implements OnDestroy {
  constructor(private readonly hostRef: ElementRef<HTMLElement>) {}

  @Input() set widget(value: CanvasWidgetModel) {
    this._widget = value;
    if (!this.isDragging) {
      this.dragPosition = { x: value.x, y: value.y };
      this.liveX = value.x;
      this.liveY = value.y;
    }
    this.liveW = value.w;
    this.liveH = value.h;
  }
  get widget(): CanvasWidgetModel {
    return this._widget;
  }

  @Output() update = new EventEmitter<CanvasWidgetModel>();

  private _widget!: CanvasWidgetModel;
  dragPosition = { x: 0, y: 0 };
  liveX = 0;
  liveY = 0;
  liveW = 0;
  liveH = 0;
  metricsVisible = false;
  private isDragging = false;
  private rafId: number | null = null;
  private pendingDragPosition: { x: number; y: number } | null = null;

  ngOnDestroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  onDragStart(_event: CdkDragStart) {
    this.isDragging = true;
    this.metricsVisible = true;
  }

  onDragMove(event: CdkDragMove) {
    const pos = event.source.getFreeDragPosition();
    this.liveX = Math.round(Math.max(0, pos.x));
    this.liveY = Math.round(Math.max(0, pos.y));
    this.pendingDragPosition = { x: this.liveX, y: this.liveY };

    if (this.rafId === null) {
      this.rafId = requestAnimationFrame(() => {
        this.rafId = null;
        if (!this.pendingDragPosition) return;

        this.update.emit({
          ...this.widget,
          x: this.pendingDragPosition.x,
          y: this.pendingDragPosition.y,
        });
      });
    }
  }

  onDragEnd(event: CdkDragEnd) {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const pos = event.source.getFreeDragPosition();
    this.isDragging = false;
    this.liveX = Math.round(Math.max(0, pos.x));
    this.liveY = Math.round(Math.max(0, pos.y));
    this.dragPosition = { x: this.liveX, y: this.liveY };
    this.pendingDragPosition = null;
    this.metricsVisible = false;

    this.update.emit({
      ...this.widget,
      x: this.liveX,
      y: this.liveY,
    });
  }

  startResize(e: MouseEvent) {
    e.stopPropagation();
    this.metricsVisible = true;
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = this.widget.w;
    const startH = this.widget.h;

    const move = (ev: MouseEvent) => {
      this.liveW = Math.max(50, Math.round(startW + ev.clientX - startX));
      this.liveH = Math.max(40, Math.round(startH + ev.clientY - startY));
      this.update.emit({
        ...this.widget,
        w: this.liveW,
        h: this.liveH,
      });
    };

    const up = () => {
      this.metricsVisible = false;
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  onWidgetClick(event: MouseEvent) {
    event.stopPropagation();
    this.metricsVisible = true;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.hostRef.nativeElement.contains(event.target as Node)) {
      this.metricsVisible = false;
    }
  }
}
