import { ChangeDetectorRef, Component, OnInit, OnDestroy } from "@angular/core";
import { PrevCommand } from "src/app/features/terminal/model/prev-command";
import { HistoryService } from "src/app/features/terminal/services/history.service";
import { Subscription } from "rxjs";

@Component({
  standalone: false,
    selector: 'app-history',
    templateUrl: './history.component.html',
})
export class HistoryComponent implements OnInit, OnDestroy {
    history: Array<PrevCommand> = [];
    private sub: Subscription = new Subscription();

    constructor(private _historyService: HistoryService, private cdr: ChangeDetectorRef) {
        this.history = this._historyService.getHistory();
    }

    ngOnInit(): void {
        this.sub = this._historyService.historyUpdated.subscribe(() => this.cdr.detectChanges());
        this._historyService.setRecord("motd");
    }

    ngOnDestroy(): void {
        this.sub.unsubscribe();
    }

}