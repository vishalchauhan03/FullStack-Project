import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BusinessComponent } from './pages/business/business.component';
import { TechnicalDocsComponent } from './pages/business/technical-docs/technical-docs.component';
import { VideosComponent } from './pages/business/videos/videos.component';
import { CertificationComponent } from './pages/business/certification/certification.component';
import { BookOfStoriesComponent } from './pages/business/book-of-stories/book-of-stories.component';
import { ContributeComponent } from './pages/contribute/contribute.component';
import { DiscussComponent } from './pages/discuss/discuss.component';
import { StoriesComponent } from './pages/stories/stories.component';
import { SkillsComponent } from './pages/skills/skills.component';
import { SmeconnectComponent } from './pages/smeconnect/smeconnect.component';
import { BasicComponent } from './pages/business/certification/basic/basic.component';
import { IntermediateComponent } from './pages/business/certification/intermediate/intermediate.component';
import { ExpertComponent } from './pages/business/certification/expert/expert.component';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { submitOnLeaveGuard } from './guards/submit-on-leave.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'business', component: BusinessComponent },
  { path: 'business/technical-docs', component: TechnicalDocsComponent },
  { path: 'business/videos', component: VideosComponent },
  { path: 'business/certification', component: CertificationComponent },
  {
    path: 'business/certification/basic',
    component: BasicComponent,
    canDeactivate: [submitOnLeaveGuard], // ✅ guard here
    runGuardsAndResolvers: 'always'
  },
  
{
  path: 'business/certification/intermediate',
  component: IntermediateComponent,
  canDeactivate: [submitOnLeaveGuard]
}
,
  { path: 'business/certification/expert', component: ExpertComponent, canDeactivate: [submitOnLeaveGuard] },
  { path: 'business/book-of-stories', component: BookOfStoriesComponent },
  { path: 'contribute', component: ContributeComponent },
  { path: 'discuss', component: DiscussComponent },
  { path: 'stories', component: StoriesComponent },
  { path: 'skills', component: SkillsComponent },
  { path: 'smeconnect', component: SmeconnectComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent }
];