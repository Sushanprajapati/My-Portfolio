import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DhimeyTaalComponent } from './dhimey-taal.component';

describe('DhimeyTaalComponent', () => {
  let component: DhimeyTaalComponent;
  let fixture: ComponentFixture<DhimeyTaalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DhimeyTaalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DhimeyTaalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
