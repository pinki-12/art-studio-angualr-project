import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPaintingsComponent } from './view-paintings.component';

describe('ViewPaintingsComponent', () => {
  let component: ViewPaintingsComponent;
  let fixture: ComponentFixture<ViewPaintingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPaintingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewPaintingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
