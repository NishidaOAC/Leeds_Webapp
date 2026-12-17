import { BreakpointObserver, MediaMatcher } from '@angular/cdk/layout';
import { Component, inject, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatSidenav, MatSidenavContent, MatSidenavContainer } from '@angular/material/sidenav';
import { filter } from 'rxjs/operators';
import { NavigationEnd, Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { AppNavItemComponent } from './sidebar/nav-item/nav-item.component';
import { navItems } from './sidebar/sidebar-data';
import { MatListModule } from "@angular/material/list";
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Notification } from '../pages/common/notification/notification';


const MOBILE_VIEW = 'screen and (max-width: 768px)';
const TABLET_VIEW = 'screen and (min-width: 769px) and (max-width: 1024px)';


@Component({
  selector: 'app-full',
  imports: [
    RouterModule, MatButtonModule,
    AppNavItemComponent,
    CommonModule,
    NgScrollbarModule,
    MatSidenavContent,
    MatSidenavContainer,
    MatSidenav,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    Notification
],
  templateUrl: './full.component.html',
  styleUrl: './full.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class FullComponent implements OnInit {
  notificationCount :number = 10;
  navItems = navItems;

  @ViewChild('leftsidenav')
  public sidenav!: MatSidenav;
  resView = false;
  @ViewChild('content', { static: true }) content!: MatSidenavContent;
  //get options from service
  // options = this.settings.getOptions();
  private layoutChangesSubscription = Subscription.EMPTY;
  private isMobileScreen = false;
  private isContentWidthFixed = true;
  private isCollapsedWidthFixed = false;
  private htmlElement!: HTMLHtmlElement;

  isNotificationOpen = false;

  toggleNotifications(): void {
    this.isNotificationOpen = !this.isNotificationOpen;
  }

  get isOver(): boolean {
    return this.isMobileScreen;
  }

  username: string = '';
  role: string = '';

  get userInitials(): string {
    if (!this.username) return 'SA';
    const parts = this.username.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return this.username.slice(0, 2).toUpperCase();
  }

  constructor(
    private router: Router,
    private breakpointObserver: BreakpointObserver,
  ) {
    const token: any = localStorage.getItem('user');
    if (token) {
      try {
        const user = JSON.parse(token);
        this.username = user.name || user.username || 'System Super Administrator';
        this.role = user.role || user.power || 'Super Administrator';
      } catch {
        this.username = 'System Super Administrator';
        this.role = 'Super Administrator';
      }
    } else {
      this.username = 'System Super Administrator';
      this.role = 'Super Administrator';
    }
    this.htmlElement = document.querySelector('html')!;
    this.layoutChangesSubscription = this.breakpointObserver
      .observe([MOBILE_VIEW, TABLET_VIEW])
      .subscribe((state) => {
        // SidenavOpened must be reset true when layout changes
        // this.options.sidenavOpened = true;
        // this.isMobileScreen = state.breakpoints[MOBILE_VIEW];
        // if (this.options.sidenavCollapsed == false) {
        //   this.options.sidenavCollapsed = state.breakpoints[TABLET_VIEW];
        // }
      });

    // Initialize project theme with options


    // This is for scroll to top
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((e) => {
        this.content.scrollTo({ top: 0 });
      });
  }

  logout(){
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      this.router.navigate(['/']);  
  }
  ngOnInit(): void { }

  ngOnDestroy() {
    this.layoutChangesSubscription.unsubscribe();
  }

  toggleCollapsed() {
    this.isContentWidthFixed = false;
    // this.options.sidenavCollapsed = !this.options.sidenavCollapsed;
    this.resetCollapsedState();
  }

  resetCollapsedState(timer = 400) {
    // setTimeout(() => this.settings.setOptions(this.options), timer);
  }

  onSidenavClosedStart() {
    this.isContentWidthFixed = false;
  }

  onSidenavOpenedChange(isOpened: boolean) {
    this.isCollapsedWidthFixed = !this.isOver;
    // this.options.sidenavOpened = isOpened;
    //this.settings.setOptions(this.options);
  }

}
