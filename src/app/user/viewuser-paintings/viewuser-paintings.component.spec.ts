import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewuserPaintingsComponent } from './viewuser-paintings.component';

describe('ViewuserPaintingsComponent', () => {
  let component: ViewuserPaintingsComponent;
  let fixture: ComponentFixture<ViewuserPaintingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewuserPaintingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewuserPaintingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
