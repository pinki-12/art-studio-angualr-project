import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPaintingsByCategoryComponent } from './view-paintings-by-category.component';

describe('ViewPaintingsByCategoryComponent', () => {
  let component: ViewPaintingsByCategoryComponent;
  let fixture: ComponentFixture<ViewPaintingsByCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPaintingsByCategoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewPaintingsByCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
