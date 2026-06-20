import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewuserBidsComponent } from './viewuser-bids.component';

describe('ViewuserBidsComponent', () => {
  let component: ViewuserBidsComponent;
  let fixture: ComponentFixture<ViewuserBidsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewuserBidsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewuserBidsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
