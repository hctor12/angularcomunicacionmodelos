import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hijodeporte } from './hijodeporte';

describe('Hijodeporte', () => {
  let component: Hijodeporte;
  let fixture: ComponentFixture<Hijodeporte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hijodeporte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hijodeporte);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
