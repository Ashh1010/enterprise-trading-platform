import { Component, ContentChild, contentChild, ContentChildren, ElementRef, EventEmitter, Input, input, model, Output, output, QueryList, SimpleChanges, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child-comp',
  imports: [FormsModule],
  templateUrl: './child-comp.html',
  styleUrl: './child-comp.scss',
})
export class ChildComp {
  user = input<string>()
  sendMessage = output<string>()
  counter = model(0);

  @Input() userType: any = '';
  @Output() sendText = new EventEmitter<string>();
  name = model('');
  age = model(0);


  @ContentChild('header2') header2 !: ElementRef;
  @ViewChild('increment1') increment1 !: ElementRef

  onSend() {
    this.sendMessage.emit('Hello Parent, this is from Child');
  }

  increment() {
    this.counter.update(value => value + 1);
  }

  decrement() {
    this.counter.update(value => value - 1);
  }

  onTextSend() {
    this.sendText.emit('This is a text from child')
  }

  constructor() {
    console.log("Constructor called Child..")
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log("ngOnchanges called Child", changes)
  }

  ngOnInit() {
    console.log("ngOnInit called Child...")
  }

  ngDoCheck() {
    console.log("ngDoCheck called Child...")
  }

  ngAfterContentInit() {
    console.log("Content ready, ngAfterContentInit called Child...", this.header2)
  }

  ngAfterContentChecked() {
    console.log("ngAfterContentChecked called Child...")
  }

  ngAfterViewInit() {
    console.log("ngAfterViewInit called Child", this.increment1)
  }

  ngAfterViewChecked() {
    console.log("ngAfterViewChecked called Child")
  }

  ngOnDestroy() {
    console.log("ngOnDestroy called Child")
  }
}
