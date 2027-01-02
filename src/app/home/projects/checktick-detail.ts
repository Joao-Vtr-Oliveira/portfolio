import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { LocaleService } from '../../services/locale.service';

@Component({
	selector: 'app-checktick-detail',
	standalone: true,
	imports: [MatDialogModule],
	templateUrl: './checktick-detail.html',
	styleUrl: './checktick-detail.css',
})
export class CheckTickDetail {
	readonly dialogRef = inject(MatDialogRef<CheckTickDetail>);
	readonly i18n = inject(LocaleService);
}
