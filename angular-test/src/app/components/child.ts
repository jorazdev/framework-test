import { Component, output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  template: `
    <div>
      <button
        (click)="onClick.emit()"
        class="px-5 py-2 bg-blue-500 rounded-2xl text-white font-bold cursor-pointer"
      >
        Count from child
      </button>
    </div>
  `,
})
export class Child {
  readonly onClick = output<void>();
  constructor() {
    console.log('Child', 'render');
  }
}
