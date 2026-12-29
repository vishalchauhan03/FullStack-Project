import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.css'
})
export class VideosComponent {
  
videos = [
    {
      title: 'Download Overall Overview.mp4 (37.25 MB)',
      url: 'https://example.com/video1',
      description: 'This session explains about Ad Sales 101, what we see, who do we sell, basics and common terminologies.'
    },
    {
      title: 'Download Linear Address Session.mp4 (17.58 MB)',
      url: 'https://example.com/video2',
      description: 'Linear Ad Sales session explains about tracking and negotiation, budget approvals from client.'
    },
    {
      title: 'Download PAM Overview.wrf (23.44 MB)',
      url: 'https://example.com/video3',
      description: 'PAM overview session explains about tools and applications used in ad sales.'
    },
    {
      title: 'Download CI Reporting Level 1.mp4 (3.41 MB)',
      url: 'https://example.com/video4',
      description: 'CI Reporting overview session explains about building reports and dashboards.'
    },
    {
      title: 'Download CI Reporting Level 2.wrf (3.98 MB)',
      url: 'https://example.com/video5',
      description: 'Advanced CI Reporting session explains about automation and integration.'
    },
    // Add more items as needed
  ];
}
