import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  it('offers to create an account in the sign-in dialog only', () => {
    spyOn(Storage.prototype, 'getItem').and.returnValue(null);
    TestBed.configureTestingModule({
      imports: [HeaderComponent, TranslateModule.forRoot()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(HeaderComponent);
    const page: HTMLElement = fixture.nativeElement;
    const button = (text: string) =>
      [...page.querySelectorAll('button')].find((element) => element.textContent?.trim() === text);
    fixture.detectChanges();
    expect(button('user.register')).toBeUndefined();

    button('user.login')!.click();
    fixture.detectChanges();
    button('user.register')!.click();
    fixture.detectChanges();

    expect(page.querySelector('app-login form')).toBeNull();
    expect(page.querySelector('app-register form')).not.toBeNull();
  });
});
