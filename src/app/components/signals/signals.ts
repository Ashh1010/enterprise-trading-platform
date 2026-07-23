import { Component, signal } from '@angular/core';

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
  value = signal<any>('')
}
