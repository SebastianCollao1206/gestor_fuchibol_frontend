import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarTorneo } from './buscar-torneo';

describe('BuscarTorneo', () => {
  let component: BuscarTorneo;
  let fixture: ComponentFixture<BuscarTorneo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarTorneo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarTorneo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
