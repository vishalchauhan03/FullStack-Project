import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-technical-docs',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './technical-docs.component.html',
  styleUrls: ['./technical-docs.component.css']
})
export class TechnicalDocsComponent {
  sections = [
    {
      name: 'Business Overview Documents',
      expanded: false,
      documents: [
        { title: 'Overview.pdf', url: 'https://capgemini.sharepoint.com/sites/next-store/Shared%20Documents/Forms/AllItems.aspx?id=%2Fsites%2Fnext%2Dstore%2FShared%20Documents%2F01%20University%2FGenerative%20AI%20Campus%2FGitHub%20Copilot%2FMicrosoft%20GitHub%20Copilot%20for%20SWE%5FAdditional%20Hands%2Don%20Tutorial%2Epdf&parent=%2Fsites%2Fnext%2Dstore%2FShared%20Documents%2F01%20University%2FGenerative%20AI%20Campus%2FGitHub%20Copilot&p=true&ga=1' },
        { title: 'Strategy.docx', url: '/assets/docs/strategy.docx' }
      ]
    },
    {
      name: 'Important Queries & Programs',
      expanded: false,
      documents: [
        { title: 'Queries.pdf', url: '/assets/docs/queries.pdf' }
      ]
    },
    {
      name: 'Process Documents',
      expanded: false,
      documents: [
        { title: 'ProcessFlow.pdf', url: '/assets/docs/processflow.pdf' }
      ]
    },
    {
      name: 'Reports',
      expanded: false,
      documents: [
        { title: 'Report2025.xlsx', url: '/assets/docs/report2025.xlsx' }
      ]
    },
    {
      name: 'SOP',
      expanded: false,
      documents: [
        { title: 'SOP.pdf', url: '/assets/docs/sop.pdf' }
      ]
    },
    {
      name: 'UseCases',
      expanded: false,
      documents: [
        { title: 'UseCase1.docx', url: '/assets/docs/usecase1.docx' }
      ]
    }
  ];

  constructor(private location: Location) { }

  toggleSection(section: any) {
    section.expanded = !section.expanded;
  }
}