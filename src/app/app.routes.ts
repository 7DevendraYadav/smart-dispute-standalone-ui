import { Routes } from '@angular/router';
import { IntiateCaseComponent } from './comps/intiate-case/intiate-case.component';
import { LoginComponent } from './login/login.component';
import { ViewCaseComponent } from './comps/view-case/view-case.component';
import { ClaimComponent } from './comps/view-case/claim/claim.component';
import { ViewTransactionComponent } from './comps/view-case/view-transaction/view-transaction.component';
import { TaskListComponent } from './comps/task-list/task-list.component';
import { DisputeQuestionnaireComponent } from './comps/view-case/dispute-questionnaire/dispute-questionnaire/dispute-questionnaire.component';
import { DisputeValidationComponent } from './comps/view-case/dispute-validation/dispute-validation/dispute-validation.component';
import { ProcessDuplicatesComponent } from './comps/view-case/process-duplicates/process-duplicates.component';
import { SmartDisputeDetail } from './model/response/SmartDisputeDetail';
import { SmartDisputeObjResolver } from './Service/smart-dispute-obj-resolver.service';
import { ProcessAuthorizeComponent } from './comps/view-case/process-authorize/process-authorize/process-authorize.component';
import { PostInfoComponent } from './comps/view-case/post-info/post-info.component';
import { CaseRegisteredComponent } from './comps/view-case/case-registered/case-registered.component';
import { PostInfoTasklistComponent } from './comps/post-info-tasklist/post-info-tasklist.component';

export const routes: Routes = [
  { path: 'InitiateCase', component: IntiateCaseComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'customer/:id', 
    component: ViewCaseComponent,
    resolve: { resolvedData: SmartDisputeObjResolver},
    children: [
      {
        path: 'post-info',
        component: PostInfoComponent
      }
    ]
  },
  {
    path: 'ViewCase/:id', 
    component: ViewCaseComponent,
    resolve: { resolvedData: SmartDisputeObjResolver},
    children: [
      {
        path: 'claim',
        component: ClaimComponent
      },
      {
        path: 'transactions',
        component: ViewTransactionComponent
      },
      {
        path: 'authorize',
        component: ProcessAuthorizeComponent
      },
      {
        path: 'process-duplicate',
        component: ProcessDuplicatesComponent
      },
      {
        path: 'case-registered',
        component: CaseRegisteredComponent
      },
      {
        path: 'questionnaire',
        component: DisputeQuestionnaireComponent
      },
      {
        path: 'validation',
        component: DisputeValidationComponent
      }
    ]
  },
  { path: 'post-info/tasklist', component: PostInfoTasklistComponent },
  { path: 'Tasklist', component: TaskListComponent },
  { path: '**', component: IntiateCaseComponent },
  { path: '', redirectTo: '/InitiateCase', pathMatch: 'full' },
];
