import { Component } from '@angular/core';
import { ApiCommonService } from '../../services/api-common-service';
import { catchError, concatMap, exhaustMap, first, forkJoin, from, mergeMap, of, Subject, throttleTime } from 'rxjs';

@Component({
  selector: 'app-rxjs',
  imports: [],
  templateUrl: './rxjs.html',
  styleUrl: './rxjs.scss',
})
export class Rxjs {
  submitClick$ = new Subject<void>();
  throttleClick$ = new Subject<void>();

  constructor(private api: ApiCommonService) {
    this.executeAPI();
  }

  firstOp() {
    this.api.api1().pipe(first()).subscribe(response => {
      // console.log(response);
    })
  }

  executeAPI() {
    this.firstOp();
    this.mergeMapOp();
    this.concatMapM();
    this.advancedConcatMapM();
    this.exhaustMapM();
    this.forkJoinM();
    this.advancedForkJoin();
    this.throttleTime();
  }

  mergeMapOp() {
    from([1,2,3,4]).pipe(
      mergeMap(apiNumber => {
        if(apiNumber === 1) return this.api.api1();
        if(apiNumber === 2) return this.api.api2();
        if(apiNumber === 3) return this.api.api3();
        return this.api.api4();
      })
    ).subscribe({
      next: (result) => {
        // console.log('Parallel Request: ', result)
      },
      error: (err) => {
        console.error('No data found')
      }
    });
  }

  concatMapM() {
    from([
      () => this.api.api1(),
      () => this.api.api2(),
      () => this.api.api3()
    ]).pipe(
      concatMap(apiCall => apiCall())
    ).subscribe(result => {
      // console.log('Sequential result: ', result);
    })
  }

  advancedConcatMapM() {
    this.api.api1().pipe(

      concatMap(products => {
        // console.log('Products: ', products);
        return this.api.api2();
      }),

      concatMap(users => {
        // console.log('Users: ', users);
        return this.api.api3();
      }),

      concatMap(carts => {
        // console.log('Carts: ', carts);
        return this.api.api4();
      })
    ).subscribe(posts => {
      // console.log('Posts: ', posts)
    })
  }

  exhaustMapM() {
    this.submitClick$.pipe(
      exhaustMap(() => this.api.api2())
    ).subscribe(users => {
      // console.log('ExhaustMap Result:', users);
    })
  }

  submitExhaustMapM() {
    this.submitClick$.next();
  }

  forkJoinM() {
    forkJoin([
      this.api.api1(),
      this.api.api2()
    ]).subscribe(([products, users]) => {
      console.log('ForkJoin Results', products, users);
    })
  }

  advancedForkJoin() {
    forkJoin({
      products: this.api.api1().pipe(catchError(() => of([]))),
      users: this.api.api2().pipe(catchError(() => of([]))),
      carts: this.api.api3().pipe(catchError(() => of([]))),
      posts: this.api.api4().pipe(catchError(() => of([])))
    }).subscribe(results => {
      console.log('Advanced Fork Join', results);
    })
  }

  throttleTime() {
    this.throttleClick$.pipe(
      throttleTime(3000)
    ).subscribe(() => {
      console.log('Throttle Time checked...')
    })
  }

  submitThrottle() {
    this.throttleClick$.next();
  }
}
