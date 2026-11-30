import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AjaxService } from "./ajax.service";

@Injectable({
  providedIn: "root",
})
export class ActivityLogService {
  constructor(private ajaxService: AjaxService) {}

  getActivityLogsList(data: {}): Observable<any> {
    return this.ajaxService.post(data, "admin/activity_logs");
  }

  getSellerList(data: {}): Observable<any> {
    const userData = JSON.parse(localStorage.getItem("loginUser"));
    const role =
      userData.role_id == 1
        ? "admin"
        : userData.role_id == 6
        ? "admin"
        : "store";
    return this.ajaxService.post2(data, role + "/sellers_list");
  }
}