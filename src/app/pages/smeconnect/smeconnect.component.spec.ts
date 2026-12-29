import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmeconnectComponent } from './smeconnect.component';

describe('SmeconnectComponent', () => {
  let component: SmeconnectComponent;
  let fixture: ComponentFixture<SmeconnectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmeconnectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmeconnectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
