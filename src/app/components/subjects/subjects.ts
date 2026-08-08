import { Component, DestroyRef, inject } from '@angular/core';
import { SignalSubjectService } from '../../services/signal-subject-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-subjects',
  imports: [],
  templateUrl: './subjects.html',
  styleUrl: './subjects.scss',
})
export class Subjects {
  message: string = '';
  private destroyRef = inject(DestroyRef)
  themeB: string = '';
  constructor(public subjectService: SignalSubjectService) {}
  ngOnInit() {
    this.checkUser()
    this.currentTheme();
  }

  //Subject
  showUser() {
    this.subjectService.showUser("Display Subject");
  }

  checkUser() {
    this.subjectService.notification$.subscribe(message => {
      this.message = message
    })
  }

  //Behavior Subject
  currentTheme() {
    this.subjectService.bUser$.subscribe(theme => {
      this.themeB = theme;
    })
  }

  themeChange() {
    this.subjectService.themeChange();
  }



}
