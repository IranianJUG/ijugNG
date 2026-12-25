import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';

import { faLock } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGlobe, faUser, faBars, faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule } from '@ngx-translate/core';

import { TranslationService } from '../../../i18n';
import { LoginComponent } from '../../login/login.component';
import { LoginService } from '../../../services/login.service';
import { ThemeService } from '../../../services/theme.service';
import { RouterLink } from '@angular/router';
import {RegisterComponent} from "../../register/register.component";

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FontAwesomeModule, TranslateModule, LoginComponent, RouterLink, RegisterComponent]
})
export class HeaderComponent implements OnInit {
  isModalOpen: boolean = false;
  isRegisterModalOpen: boolean = false;
  faLock = faLock;
  faInternational = faGlobe;
  faUser = faUser;
  faHamburger = faBars;
  faMoon = faMoon;
  faSun = faSun;
  protected readonly theme = inject(ThemeService);
  languages = ['fa', 'en'];
  headerMenu = [
    {
      route: '/about',
      name: 'about',
    },
    {
      route: '/contact',
      name: 'contact',
    },
    {
      route: '/#',
      name: 'blog',
    },
    {
      route: '/events',
      name: 'events',
    },
    {
      route: '/frameworks',
      name: 'frameworks',
    },
    {
      route: '/specifications',
      name: 'specifications',
    },
    {
      route: '/tools',
      name: 'tools',
    },
    {
      route: '/#',
      name: 'resources',
    },
  ];
  userToken: string | null = null;

  userData: any = null;

  constructor(
    private translationService: TranslationService,
    private loginService: LoginService
  ) {}

  ngOnInit() {
    this.userToken = this.loginService.getUserToken();
    this.userData = this.loginService.getUserData();
  }

  protected changeLanguage(locale: string): void {
    this.translationService.setLanguage(locale);
  }

  protected openLoginModal(): void {
    this.isModalOpen = true;
  }
  /** Opened from the sign-in dialog, which it replaces. */
  protected openRegisterModal(): void {
    this.isModalOpen = false;
    this.isRegisterModalOpen = true;
  }

  protected closeLoginModal(): void {
    this.isModalOpen = false;
  }
  protected closeRegisterModal(): void {
    this.isRegisterModalOpen = false;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  }
}
