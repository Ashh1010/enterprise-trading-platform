import { Component } from '@angular/core';
import { OrderPipePipe } from "../../pipes/order-pipe-pipe";
import { UpperCasePipePipe } from "../../pipes/upper-case-pipe-pipe";

@Component({
  selector: 'app-pipes-practice',
  imports: [OrderPipePipe, UpperCasePipePipe],
  templateUrl: './pipes-practice.html',
  styleUrl: './pipes-practice.scss',
})
export class PipesPractice {
  users = [
    { name: 'John', age: 30 },
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 35 },
    { name: 'David', age: 28 }
  ];

}
