import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  interval,
  map,
  of,
  pairwise,
  skip,
  switchMap,
  zipWith,
} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  http = inject(HttpClient);
  duration = '3000';
  index = 0;

  durration$$ = new BehaviorSubject(3000);

  setDurration() {
    this.durration$$.next(parseInt(this.duration, 10));
  }

  polling$ = this.durration$$.pipe(switchMap((nn) => interval(nn)));

  data$ = this.polling$.pipe(
    switchMap((i) => {
      this.index = this.index <= 59 ? this.index + 1 : 1;
      return this.http
        .get<{
          name: string;
          gravity: string;
          terrain: string;
        }>('https://swapi.info/api/planets/' + this.index)
        .pipe(
          catchError(() =>
            of({
              name: 'na',
              gravity: 'na',
              terrain: 'na',
            }),
          ),
        );
    }),
  );

  value$ = interval(1000).pipe(
    map(() => Math.random()),
    pairwise(),
  );
  tendency$ = this.value$.pipe(map(([prev, curr]) => (prev > curr ? '⬆️' : '⬇️')));

  one$ = interval(1000);
  two$ = interval(1200).pipe(skip(1));

  oneTwo$ = this.one$.pipe(zipWith(this.two$));
}
