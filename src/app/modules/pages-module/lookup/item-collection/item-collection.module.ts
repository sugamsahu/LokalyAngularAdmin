import { TrackByKeyDirective } from '../../../../utils/track-by-key.directive';
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CommonApplicationModule } from "src/app/common-application.module";
import { ItemCollectionAddComponent } from "./item-collection-add/item-collection-add.component";
import { ItemCollectionComponent } from "./item-collection.component";

@NgModule({
  declarations: [ItemCollectionComponent, ItemCollectionAddComponent],
  imports: [
    TrackByKeyDirective,
    RouterModule.forChild([
      { path: "", component: ItemCollectionComponent },
      { path: "add", component: ItemCollectionAddComponent },
      { path: "edit", component: ItemCollectionAddComponent },
    ]),
    CommonApplicationModule,
  ],
})
export class ItemCollectionModule { }
