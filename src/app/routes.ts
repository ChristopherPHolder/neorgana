import { Routes } from '@angular/router';
import { SiteShell } from './layout/site-shell';

const SUFFIX = ' · Neorgana® Paediatric NeuroRegeneration';

/**
 * Every public page renders inside the site shell. The brand manual at
 * `/brand` has its own frame and sits outside it.
 */
export const ROUTES: Routes = [
  {
    path: 'brand',
    title: 'Brand design manual · Neorgana®',
    loadComponent: () => import('./brand/brand.page').then((m) => m.BrandPage),
  },
  {
    path: '',
    component: SiteShell,
    children: [
      {
        path: '',
        title: 'Neorgana® Paediatric NeuroRegeneration Program',
        loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'protocol',
        title: 'The protocol' + SUFFIX,
        loadComponent: () => import('./pages/protocol/protocol.page').then((m) => m.ProtocolPage),
      },
      {
        path: 'safety',
        title: 'Safety & oversight' + SUFFIX,
        loadComponent: () => import('./pages/safety/safety.page').then((m) => m.SafetyPage),
      },
      {
        path: 'chain-of-custody',
        title: 'Chain of custody' + SUFFIX,
        loadComponent: () =>
          import('./pages/chain-of-custody/chain-of-custody.page').then(
            (m) => m.ChainOfCustodyPage,
          ),
      },
      {
        path: 'authenticity',
        title: 'Authenticity' + SUFFIX,
        loadComponent: () =>
          import('./pages/authenticity/authenticity.page').then((m) => m.AuthenticityPage),
      },
      {
        path: 'questions-to-ask',
        title: 'Questions to ask any clinic' + SUFFIX,
        loadComponent: () =>
          import('./pages/questions-to-ask/questions-to-ask.page').then(
            (m) => m.QuestionsToAskPage,
          ),
      },
      {
        path: 'for-your-childs-doctor',
        title: 'For your child’s doctor' + SUFFIX,
        loadComponent: () =>
          import('./pages/for-your-childs-doctor/for-your-childs-doctor.page').then(
            (m) => m.ForYourChildsDoctorPage,
          ),
      },
      {
        path: 'science',
        title: 'The science' + SUFFIX,
        loadComponent: () => import('./pages/science/science.page').then((m) => m.SciencePage),
      },
      {
        path: 'team',
        title: 'The clinical team' + SUFFIX,
        loadComponent: () => import('./pages/team/team.page').then((m) => m.TeamPage),
      },
      {
        path: 'locations',
        title: 'Locations' + SUFFIX,
        loadComponent: () =>
          import('./pages/locations/locations.page').then((m) => m.LocationsPage),
      },
      {
        path: 'locations/:slug',
        title: 'Location' + SUFFIX,
        loadComponent: () => import('./pages/location/location.page').then((m) => m.LocationPage),
      },
      {
        path: 'plan-your-visit',
        title: 'Plan your visit' + SUFFIX,
        loadComponent: () =>
          import('./pages/plan-your-visit/plan-your-visit.page').then((m) => m.PlanYourVisitPage),
      },
      {
        path: 'costs',
        title: 'Costs & what is included' + SUFFIX,
        loadComponent: () => import('./pages/costs/costs.page').then((m) => m.CostsPage),
      },
      {
        path: 'stories',
        title: 'Family stories' + SUFFIX,
        loadComponent: () => import('./pages/stories/stories.page').then((m) => m.StoriesPage),
      },
      {
        path: 'share-your-story',
        title: 'Share your story' + SUFFIX,
        loadComponent: () =>
          import('./pages/share-your-story/share-your-story.page').then(
            (m) => m.ShareYourStoryPage,
          ),
      },
      {
        path: 'faq',
        title: 'Questions & answers' + SUFFIX,
        loadComponent: () => import('./pages/faq/faq.page').then((m) => m.FaqPage),
      },
      {
        path: 'glossary',
        title: 'Glossary' + SUFFIX,
        loadComponent: () => import('./pages/glossary/glossary.page').then((m) => m.GlossaryPage),
      },
      {
        path: 'consultation',
        title: 'Book a complimentary consultation' + SUFFIX,
        loadComponent: () =>
          import('./pages/consultation/consultation.page').then((m) => m.ConsultationPage),
      },
      {
        path: 'contact',
        title: 'Contact' + SUFFIX,
        loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage),
      },
      {
        path: 'dubai',
        title: 'Dubai registration' + SUFFIX,
        loadComponent: () => import('./pages/dubai/dubai.page').then((m) => m.DubaiPage),
      },
      {
        path: 'privacy-policy',
        title: 'Privacy policy' + SUFFIX,
        loadComponent: () =>
          import('./pages/privacy-policy/privacy-policy.page').then((m) => m.PrivacyPolicyPage),
      },
      {
        path: 'terms-and-conditions',
        title: 'Terms & conditions' + SUFFIX,
        loadComponent: () =>
          import('./pages/terms-and-conditions/terms-and-conditions.page').then(
            (m) => m.TermsAndConditionsPage,
          ),
      },
      {
        path: 'medical-document-notice',
        title: 'Medical document upload & appointment booking notice' + SUFFIX,
        loadComponent: () =>
          import('./pages/medical-document-notice/medical-document-notice.page').then(
            (m) => m.MedicalDocumentNoticePage,
          ),
      },
      {
        path: 'accessibility',
        title: 'Accessibility statement' + SUFFIX,
        loadComponent: () =>
          import('./pages/accessibility/accessibility.page').then((m) => m.AccessibilityPage),
      },
      {
        path: 'stories-policy',
        title: 'Stories & photos policy' + SUFFIX,
        loadComponent: () =>
          import('./pages/stories-policy/stories-policy.page').then((m) => m.StoriesPolicyPage),
      },
      {
        path: '**',
        title: 'Page not found' + SUFFIX,
        loadComponent: () => import('./pages/not-found/not-found.page').then((m) => m.NotFoundPage),
      },
    ],
  },
];
