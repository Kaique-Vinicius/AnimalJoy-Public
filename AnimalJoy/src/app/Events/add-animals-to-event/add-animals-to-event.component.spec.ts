import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAnimalsToEventComponent } from './add-animals-to-event.component';

describe('AddAnimalsToEventComponent', () => {
  let component: AddAnimalsToEventComponent;
  let fixture: ComponentFixture<AddAnimalsToEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddAnimalsToEventComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddAnimalsToEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
