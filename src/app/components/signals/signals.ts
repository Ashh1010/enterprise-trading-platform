import { Component, computed, effect, signal } from '@angular/core';
import { SignalSubjectService } from '../../services/signal-subject-service';

interface User{
  id: number;
  name: string
}

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.scss',
})

export class Signals {
  users = signal<string[]>(['joy','ram','jam']);
  numbers = signal<number[]>([1,2,3])
  name = signal<string>('')
  age = signal<number>(0)
  isLoggedIn = signal<boolean>(false)
  user = signal<User>({
    id: 1,
    name: 'Any'
  })
  user1 = signal<{id:number,name:string}>({id:2,name:'unknown'})
  selectedUser = signal<User | null>(null)
  data = signal<User | undefined>(undefined)
  status = signal<'Pending' | 'Success' | 'Failed'>('Failed')
  value = signal<any>('');

  count = signal(0)
  total = computed(() => this.count() * 2);
  firstname = signal('Aftab')
  lastName = signal('Sheikh')
  fullName = computed(() => `${this.firstname()} ${this.lastName()}`)
  price = signal(2000)
  quantity = signal(2)
  discount = signal(100)
  grandTotal = computed(() => (this.price() * this.quantity()) - this.discount())


  isDark = signal(false);

  constructor(public signalService: SignalSubjectService) {
    effect(() => {
      if (this.isDark()) {
        document.body.classList.add('dark');
      } else {
        document.body.classList.remove('dark');
      }
    });
  }

  onThemeToggle() {
    this.isDark.update(val => !val);
  }

  onIncrement() {
    this.count.update(val => val + 1);
    this.price.update(val => val + 10)
  }

  onDecrement() {
    this.count.update(val => val -1);
    this.discount.update(val => val-10)
  }

  onReset() {
    this.count.set(0)
  }

  ngOnInit() {
    this.userData()
  }

  userData() {
    this.signalService.login({
      name: 'user',
      id: 2,
      email: 'user@gmail.com'
    })
  }
}
