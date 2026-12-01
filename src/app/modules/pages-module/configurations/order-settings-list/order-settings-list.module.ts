import { TrackByKeyDirective } from '../../../../utils/track-by-key.directive';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderSettingsListComponent } from './order-settings-list.component';
import { RouterModule } from '@angular/router';
import { CommonApplicationModule } from 'src/app/common-application.module';
import { Search } from './searchOrderSetting';

@NgModule({
  declarations: [
    OrderSettingsListComponent,
    Search
  ],
  imports: [
    TrackByKeyDirective,
    RouterModule.forChild([
      { path: "", component: OrderSettingsListComponent },
    ]),
    CommonApplicationModule,
    CommonModule
  ],
})
export class OrderSettingsListModule { }
