import { Component, ChangeDetectionStrategy } from '@angular/core';
import {RouterLink} from "@angular/router";
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-error-404',
    imports: [
        RouterLink,
        TranslateModule
    ],
    templateUrl: './error-404.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './error-404.component.scss'
})
export class Error404Component {

}
