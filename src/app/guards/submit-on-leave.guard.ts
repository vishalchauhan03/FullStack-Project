import { CanDeactivateFn } from '@angular/router';
// Import the component type you want to guard
import { BasicComponent } from '../pages/business/certification/basic/basic.component';
import { IntermediateComponent } from '../pages/business/certification/intermediate/intermediate.component';

export const submitOnLeaveGuard: CanDeactivateFn<BasicComponent | IntermediateComponent> = (component) => {
  // If already submitted, allow leaving
  if (component.submitted) return true;

  /**
    * Ask the component to show its modal and return an Observable<boolean>.
    * The component is responsible for calling finalizeSubmission() on Confirm,
    * and resolving true/false based on user action.
    */
  if (typeof (component as any).confirmLeave$ === 'function') {
    return (component as any).confirmLeave$();
  }
  // If not, just return false (block navigation)
  return false;

};
