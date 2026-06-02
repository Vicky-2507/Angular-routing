import { Component } from '@angular/core';

@Component({
  selector: 'app-home-landing',
  standalone: true,
  template: `
    <div class="landing">
      <h2>Welcome</h2>
      <p>Select a section from the top bar or sidebar to get started.</p>
    </div>
  `,
  styles: [
    `
      .landing {
        padding: 24px;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
      }
      h2 {
        margin: 0 0 6px;
        color: #111827;
      }
      p {
        margin: 0;
        color: #4b5563;
      }
    `,
  ],
})
export class HomeLanding {}
