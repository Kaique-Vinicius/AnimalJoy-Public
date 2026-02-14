import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissingAnimalsTabComponent } from './missing-animals-tab.component';

describe('MissingAnimalsTabComponent', () => {
  let component: MissingAnimalsTabComponent;
  let fixture: ComponentFixture<MissingAnimalsTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MissingAnimalsTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MissingAnimalsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
