import { Component } from '@angular/core';

@Component({
  selector: 'app-branding',
  imports: [],
  template: `
    <a href="/" class="logodark" style="text-decoration: none;">
      <span style="font-size: 18px; font-weight: 700; color: #ffffff; letter-spacing: 0.02em;">
        AeroAssist
      </span>
    </a>
  `,
})
export class BrandingComponent {
  // options = this.settings.getOptions();
  // constructor(private settings: CoreService) {}
}
