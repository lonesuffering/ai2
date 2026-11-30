import { Injectable } from '@angular/core';
import { Person } from './person';

@Injectable({
  providedIn: 'root',
})
export class PersonLs {
  readonly KEY = 'stored-people-data';

  constructor() {
    if (localStorage.getItem(this.KEY) === null) {
      const initial: Person[] = [
        {
          firstName: 'Alice',
          lastName: 'Alyska',
          age: 21,
          address: {
            city: 'Szczecin',
            street: 'Zolnierska 49',
            postCode: '71-210',
          },
        },
        {
          firstName: 'Bob',
          lastName: 'Bobsky',
          age: 22,
          address: {
            city: 'Szczecin',
            street: 'Zolnierska 49',
            postCode: '71-210',
          },
        },
      ];
      localStorage.setItem(this.KEY, JSON.stringify(initial));
    }
  }

  public getAll(): Person[] {
    let people: Person[] = [];
    const data = localStorage.getItem(this.KEY);
    if (data) {
      people = JSON.parse(data);
    }
    return people;
  }

  public getPerson(index: number): Person {
    const people = this.getAll();
    return people[index];
  }

  public addPerson(person: Person): void {
    const people = this.getAll();
    people.push(person);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }

  public deletePerson(index: number): void {
    const people = this.getAll();
    people.splice(index, 1);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }
}
