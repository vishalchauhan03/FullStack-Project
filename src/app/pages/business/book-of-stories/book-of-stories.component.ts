import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-of-stories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-of-stories.component.html',
  styleUrls: ['./book-of-stories.component.css']
})
export class BookOfStoriesComponent {
  activeTab: string = 'ci';

  ciSections = [
    {
      title: 'Client Overview',
      description: `CI Reporting is designed to deliver parameterized and formatted outputs for Ad Sales domains.
      It supports Linear and Digital Ad Sales workflows, ensuring structured reporting and improved operational efficiency.`
    },
    {
      title: 'Engagement Highlights',
      description: `Releases are aligned with business needs, providing continuous support during outages.
      Multiple releases have been successfully handled, ensuring smooth transitions and minimal downtime.`
    },
    {
      title: 'Technology Stack',
      description: `Built using Java, Spring MVC, Hibernate, Oracle, AngularJS, and jQuery to ensure scalability and performance.`
    },
    {
      title: 'Solution',
      description: `A parameterized reporting application that generates multiple report formats with flexibility.
      Integrated with systems like DealMaker and WideOrbit for seamless data flow.`
    },
    {
      title: 'Benefits to the Client',
      description: `Provides a single source for generating different types of Ad Sales reports.
      Enhances user experience with secure access and real-time insights.`
    }
  ];

  linearSections = [
    {
      title: 'Client Overview',
      description: `Linear Ad Sales focuses on broadcast media and time-based advertising, ensuring optimized scheduling and inventory management.`
    },
    {
      title: 'Engagement Highlights',
      description: `Handled multiple campaigns with improved workflows and reduced turnaround time for ad placements.`
    },
    {
      title: 'Technology Stack',
      description: `Developed using Java, Spring Boot, React, and Oracle for robust performance and scalability.`
    },
    {
      title: 'Solution',
      description: `Advanced scheduling and real-time analytics for linear ad operations, integrated with multiple broadcast systems.`
    },
    {
      title: 'Benefits to the Client',
      description: `Improved efficiency, cost savings, and better utilization of ad inventory across multiple channels.`
    }
  ];

  get sections() {
    console.log('Active Tab:', this.activeTab);
    return this.activeTab === 'ci' ? this.ciSections : this.linearSections;
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}