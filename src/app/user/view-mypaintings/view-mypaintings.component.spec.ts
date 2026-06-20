import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMypaintingsComponent } from './view-mypaintings.component';

describe('ViewMypaintingsComponent', () => {
  let component: ViewMypaintingsComponent;
  let fixture: ComponentFixture<ViewMypaintingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewMypaintingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewMypaintingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
