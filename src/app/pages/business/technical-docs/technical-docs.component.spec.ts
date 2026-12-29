import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalDocsComponent } from './technical-docs.component';

describe('TechnicalDocsComponent', () => {
  let component: TechnicalDocsComponent;
  let fixture: ComponentFixture<TechnicalDocsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicalDocsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicalDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
