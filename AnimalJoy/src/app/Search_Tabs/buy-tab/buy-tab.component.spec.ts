import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyTabComponent } from './buy-tab.component';

describe('BuyTabComponent', () => {
  let component: BuyTabComponent;
  let fixture: ComponentFixture<BuyTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BuyTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuyTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
