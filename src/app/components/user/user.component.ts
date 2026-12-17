import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {TranslateModule} from "@ngx-translate/core";
import {LoginService} from "../../services/login.service";

@Component({
    selector: 'app-user',
    imports: [
        TranslateModule
    ],
    templateUrl: './user.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './user.component.scss'
})
export class UserComponent implements OnInit{

  userData:any = null

  constructor(private loginService:LoginService) {
  }
  ngOnInit() {
    this.userData = this.loginService.getUserData()
    console.log(this.userData)
  }
}
