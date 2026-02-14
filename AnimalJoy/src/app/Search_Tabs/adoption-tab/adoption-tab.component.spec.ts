import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdoptionTabComponent } from './adoption-tab.component';

describe('AdoptionTabComponent', () => {
  let component: AdoptionTabComponent;
  let fixture: ComponentFixture<AdoptionTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdoptionTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdoptionTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
