import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() nota: number = 0;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const native = this.el.nativeElement as HTMLElement;
    native.style.borderRadius = '8px';
    native.style.transition = 'box-shadow 0.2s, transform 0.15s';
    if (this.nota >= 8) {
      native.style.boxShadow = '0 0 12px rgba(255,215,0,0.6)';
      native.style.border = '2px solid gold';
    } else {
      native.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)';
      native.style.border = '1px solid rgba(0,0,0,0.06)';
    }
  }
}
