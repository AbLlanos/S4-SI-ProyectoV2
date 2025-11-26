import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FbLogin } from './fb-login';

describe('FbLogin', () => {
  let component: FbLogin;
  let fixture: ComponentFixture<FbLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FbLogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FbLogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
