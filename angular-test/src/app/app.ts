import { Component, signal } from '@angular/core';
import { Child } from './components/child';

@Component({
  selector: 'app-root',
  imports: [Child],
  template: `
    <section class="flex flex-col items-center justify-center h-screen">
      <div class="w-2xl bg-gray-100 p-5 rounded-2xl flex flex-col items-center gap-2">
        <h1 class="text-3xl font-bold mb-3">
          <span class="text-blue-400 ">Angular 21</span> RENDER
        </h1>
        <h1 class="text-amber-600 font-bold">Component Parent</h1>
        <h1
          class="bg-amber-500 w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl text-amber-700"
          [style.border]="count() + 'px solid #fcd34d'"
        >
          {{ count() }}
        </h1>
        <section class="flex flex-col items-center bg-blue-200 p-10 rounded-2xl shadow my-5 gap-2">
          <h1 class="text-blue-400 font-bold">Component Child</h1>
          <h1
            class="bg-blue-500 w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl text-blue-700"
            [style.border]="countOther() + 'px solid #93c5fd'"
          >
            {{ countOther() }}
          </h1>

          <app-child (onClick)="countOther.update((c) => c + 1)" />
        </section>

        <button
          type="button"
          class="px-5 py-2 bg-amber-500 rounded-2xl text-white font-bold cursor-pointer"
          (click)="count.update((c) => c + 1)"
        >
          Count from parent
        </button>
      </div>
    </section>
  `,
})
export class App {
  count = signal<number>(0);
  countOther = signal<number>(0);

  constructor() {
    console.log('Parent', 'render');
  }
}
