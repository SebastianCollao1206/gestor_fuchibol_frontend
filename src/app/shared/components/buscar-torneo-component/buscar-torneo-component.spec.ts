import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarTorneoComponent } from './buscar-torneo-component';

describe('BuscarTorneoComponent', () => {
  let component: BuscarTorneoComponent;
  let fixture: ComponentFixture<BuscarTorneoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarTorneoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarTorneoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
