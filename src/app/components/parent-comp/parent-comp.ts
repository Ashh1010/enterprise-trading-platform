import { Component, signal, SimpleChanges, ViewChild } from '@angular/core';
import { ChildComp } from '../child-comp/child-comp';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent-comp',
  imports: [ChildComp, FormsModule],
  templateUrl: './parent-comp.html',
  styleUrl: './parent-comp.scss',
})
export class ParentComp {
  userName = 'Angular is a framework';
  counter = signal(10);

  usertype = 'Angular developer';
  name = signal('Bob');
  age = signal(52);

  @ViewChild(ChildComp) child !: ChildComp

  constructor() {
    console.log("Constructor called Parent..")
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log("ngOnchanges called Parent", changes)
  }

  ngOnInit() {
    console.log("ngOnInit called Parent...")
  }

  ngDoCheck() {
    console.log("ngDoCheck called Parent...")
  }

  ngAfterContentInit() {
    console.log("Content ready, ngAfterContentInit called Parent...")
  }

  ngAfterContentChecked() {
    console.log("ngAfterContentChecked called Parent...")
  }

  ngAfterViewInit() {
    console.log("ngAfterViewInit called Parent", this.child.onSend())
  }

  ngAfterViewChecked() {
    console.log("ngAfterViewChecked called Parent")
  }

  ngOnDestroy() {
    console.log("ngOnDestroy called Parent")
  }

  receiveMessage(message: string) {
    console.log(message);
  }

  receiveText(text: string) {
    console.log(text);
  }

}
