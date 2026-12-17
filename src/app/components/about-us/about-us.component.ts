import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-about-us',
    imports: [TranslateModule],
    templateUrl: './about-us.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about-us.component.scss'
})
export class AboutUsComponent {

}
