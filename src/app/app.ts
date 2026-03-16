import { AsyncPipe } from '@angular/common';
import { HttpClient, httpResource } from '@angular/common/http';
import { Component, effect, inject, linkedSignal, signal } from '@angular/core';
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

  index = signal(1);
  duration = signal(3000);
  ping = setInterval(() => this.index.update((v) => (v <= 59 ? v + 1 : 1)), this.duration());

  setDuration() {
    this.ping = setInterval(() => this.index.update((v) => (v <= 59 ? v + 1 : 1)), this.duration());
  }

  data = httpResource<{
    name: string;
    gravity: string;
    terrain: string;
  }>(() => 'https://swapi.info/api/planets/' + this.index());

  values = linkedSignal(() => {});
  value$ = interval(1000).pipe(
    map(() => Math.random()),
    pairwise(),
  );
  tendency$ = this.value$.pipe(map(([prev, curr]) => (prev > curr ? '⬆️' : '⬇️')));

  one$ = interval(1000);
  two$ = interval(1200).pipe(skip(1));

  oneTwo$ = this.one$.pipe(zipWith(this.two$));
}
