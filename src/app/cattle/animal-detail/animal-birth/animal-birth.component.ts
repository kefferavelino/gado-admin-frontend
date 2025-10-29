import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { UntypedFormGroup } from '@angular/forms';

import { Observable, Subscription } from 'rxjs';
import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { CattleService } from '../../cattle.service'

@Component({
    selector: 'gadm-animal-birth',
    templateUrl: './animal-birth.component.html',
    styleUrls: ['./animal-birth.component.scss'],
    standalone: false
})
export class AnimalBirthComponent implements OnInit {

  @Input() animalForm: UntypedFormGroup
  filteredDamOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;

  animalSubscription: Subscription

  hasCalving: boolean

  constructor(public router: Router,
              private route: ActivatedRoute,
              private cattleService: CattleService) { }

  ngOnInit() {

    this.hasCalving = this.animalForm.value.entryType === 'Calving' ? this.animalForm.value.entry : undefined
    this.animalSubscription = this.animalForm.valueChanges.pipe(
      distinctUntilChanged(),
    ).subscribe(animal => {
      this.hasCalving = animal.entryType === 'Calving' ? animal.entry : undefined
    })

    this.filteredDamOptions = this.animalForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.cattleService.getFilteredDams(value))
    );

    this.filteredSireOptions = this.animalForm.get('sire').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.cattleService.getFilteredSires(value))
    );
  }

  ngOnDestroy(){
    this.animalSubscription?.unsubscribe()
  }

  displayFn(parent?: Animal | Sire): string | undefined {
    return parent ? `${(parent.name ? parent.name : parent.handlingId)} (${parent.breed})` : undefined;
  }

  navToParent(parent: Animal | Sire | undefined): void{
    let nav: any
    if(parent === null || !parent) nav = ['.'];
    else nav = (parent.type === 'Sire')
            ? ['/cattle/sire-detail/', parent._id]
            : ['/cattle/animal-detail/', parent._id]
    this.router.navigate(nav, { relativeTo: this.route })
  }

  navToBirth(calving: BasicEvent | undefined): void {
    let nav: any
    if(calving === null || !calving) nav = ['.'];
    else nav = ['/events/calving-detail/', calving._id]
    this.router.navigate(nav, { relativeTo: this.route })
  }

}
