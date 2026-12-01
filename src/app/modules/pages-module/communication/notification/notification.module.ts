import { TrackByKeyDirective } from '../../../../utils/track-by-key.directive';
import { NgModule } from '@angular/core';
import { NotificationComponent } from './notification.component';
import { CommonApplicationModule } from 'src/app/common-application.module';
import { RouterModule } from '@angular/router';
import { AddEditNotificationComponent } from './add-edit-notification/add-edit-notification.component';

@NgModule({
  declarations: [NotificationComponent, AddEditNotificationComponent],
  imports: [
    TrackByKeyDirective,
    RouterModule.forChild([
      { path: "", component: NotificationComponent },
      { path: "add", component: AddEditNotificationComponent },
      { path: "edit", component: AddEditNotificationComponent },
    ]),
    CommonApplicationModule,
  ],
})
export class NotificationModule { }
