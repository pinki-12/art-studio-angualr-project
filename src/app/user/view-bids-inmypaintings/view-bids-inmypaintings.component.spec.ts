import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewBidsInmypaintingsComponent } from './view-bids-inmypaintings.component';

describe('ViewBidsInmypaintingsComponent', () => {
  let component: ViewBidsInmypaintingsComponent;
  let fixture: ComponentFixture<ViewBidsInmypaintingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewBidsInmypaintingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewBidsInmypaintingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
