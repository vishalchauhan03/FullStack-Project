import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-business',
  imports: [CommonModule, RouterLink],
  templateUrl: './business.component.html',
  styleUrl: './business.component.css'  
})
export class BusinessComponent {
  
selectedCard: any = null;

  cards = [
    {
      title: 'Linear Ad Sales and On Air',
      shortText: 'CI Reporting is the project which is aimed to build an application capable of delivering parameterized...',
      fullText: 'Full details about Reporting. This includes how CI Reporting works, its benefits, and technical aspects.'
    },
    {
      title: 'Reporting',
      shortText: 'CI Reporting is the project which is aimed to build an application capable of delivering parameterized & specific formatted output.',
      fullText: 'Full details about Reporting. This includes how CI Reporting works, its benefits, and technical aspects.'

    },
    {
      title: 'Digital AdSales Salesforce',
      shortText: 'Digital AdSales Salesforce handles the ticketing mechanism for digital operations...',
      fullText: 'Full details about Digital AdSales Salesforce. Covers ticketing, workflows, and integrations.'
    },
    {
      title: 'Linear BI',
      shortText: 'Data warehouse brings the synergy between information from multiple linear and nonlinear Ad sales...',
      fullText: 'Full details about Linear BI. Includes architecture, data flow, and analytics.'
    }
  ];

  openModal(item: any) {
    this.selectedCard = item;
    const modalElement = document.getElementById('infoModal');
    // @ts-ignore: Bootstrap is loaded globally
    const modal = new (window as any).bootstrap.Modal(modalElement);
    modal.show();
  }

}
