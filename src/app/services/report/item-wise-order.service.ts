import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AjaxService } from '../ajax.service';

@Injectable({
  providedIn: 'root'
})
export class ItemWiseOrderService {
  constructor(private ajaxService: AjaxService) { }

  orderItemSummary(data: {}): Observable<any> {
    const userData = JSON.parse(localStorage.getItem("loginUser"));
    const role = userData.role_id == 1 ? "admin" : userData.role_id == 6 ? "admin" : "store";
    return this.ajaxService.post2(data, role + "/order_items_summary");
  }
}