import { CanDeactivateFn } from '@angular/router';
import { CanComponentDeactivate } from '../interfaces/candeactivate.interface';

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => component.canDeactivate();
