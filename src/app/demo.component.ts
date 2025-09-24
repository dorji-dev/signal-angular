import {
  Component,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { ProductsService } from './product.service';

@Component({
  selector: 'demo-component',
  templateUrl: 'demo.component.html',
  imports: [FormsModule],
})
export class DemoComponent {
  private productsService = inject(ProductsService);

  count = signal(0);
  firstName = signal('John');
  lastName = signal('Doe');
  searchQuery = signal('');

  inputValue = input.required<string>();
  notifyParent = output<string>();
  mutableInput = model.required<string>();

  subject = new Subject<string>();
  $observable = this.subject.asObservable();

  observableToSignal = toSignal(this.$observable);

  fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  productsQuery = injectQuery(() => this.productsService.getProducts(5, this.searchQuery()));

  increment() {
    this.count.set(this.count() + 1);
  }

  decrement() {
    this.count.update((count) => count - 1);
  }

  emitObservable() {
    this.subject.next('Observable value');
  }

  constructor() {
    // execute some code when firstName changes
    effect(() => {
      const firstName = this.firstName();
      console.log('FirstName:', firstName);
    });

    // execute some code when lastName changes
    effect(() => {
      const lastName = this.lastName();
      console.log('LastName:', lastName);
    });

    // execute some code when firstName changes but not lastName
    effect(() => {
      const firstName = this.firstName();
      const lastName = untracked(() => this.lastName());
      console.log('FirstName:', firstName);
      console.log('LastName:', lastName);
    });
  }
}
