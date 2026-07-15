import { Component } from '@angular/core';

// Angular blog single-page app (build variant 2)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Blog</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-blog-key-123';
  field = 'notes';
}
