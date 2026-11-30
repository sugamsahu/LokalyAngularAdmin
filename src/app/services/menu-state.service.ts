import { Injectable, Injector } from "@angular/core";
import { NgEventBus } from "ng-event-bus";
import { BehaviorSubject } from "rxjs";
import { CommonService } from "./common.service";

/**
 * Whether the side menu is open on tablet and desktop widths (768px and up).
 *
 * One place owns this state. Opening the menu adds "menu-open" to <body>,
 * which moves the page content over (styles.scss). Screens that size
 * themselves around the menu still read localStorage "sidebarOpen" or listen
 * for the "onCollapse" event, so both are kept up to date here.
 *
 * On phones the menu is a drop-down panel that the sidebar opens and closes
 * itself; it doesn't use this state.
 *
 * CommonService and the event bus are looked up when needed rather than
 * injected, to keep this service free of dependencies on HttpClient.
 */
@Injectable({ providedIn: "root" })
export class MenuStateService {
  private readonly openSubject = new BehaviorSubject<boolean>(false);
  readonly open$ = this.openSubject.asObservable();

  constructor(private injector: Injector) {}

  get isOpen(): boolean {
    return this.openSubject.value;
  }

  toggle(): void {
    this.set(!this.isOpen);
  }

  close(): void {
    this.set(false);
  }

  private set(open: boolean): void {
    document.body.classList.toggle("menu-open", open);
    const changed = open !== this.isOpen;
    this.openSubject.next(open);
    if (!changed) {
      return;
    }
    localStorage.setItem("sidebarOpen", String(open));
    // Listeners (POS) test the value as a boolean, as the old toggle sent it.
    this.injector.get(CommonService).AClicked(open as any);
    this.injector.get(NgEventBus).cast("onCollapse");
  }
}
