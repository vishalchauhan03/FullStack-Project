import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';

export interface Video {
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NgFor,CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  
videos: Video[] = [
  {
    title: 'Sample Video 1',
    thumbnailUrl: 'assets/thumb1.jpg',
    videoUrl: 'https://www.bing.com/videos/riverview/relatedvideo?q=video+in+angular&&mid=6FBF760C152FA15F5DAF6FBF760C152FA15F5DAF&FORM=VCGVRP',
  },
  {
    title: 'Sample Video 2',
    thumbnailUrl: 'assets/thumb2.jpg',
    videoUrl: 'https://your-video-link-2.mp4',
  },
  {
    title: 'Sample Video 2',
    thumbnailUrl: 'assets/thumb2.jpg',
    videoUrl: 'https://your-video-link-2.mp4',
  },
  {
    title: 'Sample Video 2',
    thumbnailUrl: 'assets/thumb2.jpg',
    videoUrl: 'https://your-video-link-2.mp4',
  },
  {
    title: 'Sample Video 2',
    thumbnailUrl: 'assets/thumb2.jpg',
    videoUrl: 'https://your-video-link-2.mp4',
  },
  {
    title: 'Sample Video 2',
    thumbnailUrl: 'assets/thumb2.jpg',
    videoUrl: 'https://your-video-link-2.mp4',
  },
  {
    title: 'Sample Video 2',
    thumbnailUrl: 'assets/thumb2.jpg',
    videoUrl: 'https://your-video-link-2.mp4',
  },
];

selectedVideo: Video | null = null;

openPlayer(video: Video) {
  this.selectedVideo = video;
}

closePlayer() {
  this.selectedVideo = null;
}

 
}
