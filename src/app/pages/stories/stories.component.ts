import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';

interface TimelineItem {
  year: number;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-stories',
  imports: [CommonModule],
  templateUrl: './stories.component.html',
  styleUrl: './stories.component.css'
})
export class StoriesComponent implements AfterViewInit {

  currentIndex = 0;

  timelineItems: TimelineItem[] = [
    {
      year: 1910,
      title: 'An Industry Is Born',
      description: 'As the twentieth century began, so did the meteoric rise of the film industry, and moving pictures became a mass entertainment medium. Playing a key role was a German immigrant from Chicago named Carl Laemmle. Laemmle went on to found the Universal Film Manufacturing Company, a business that would evolve and eventually merge with NBC to become NBCUniversal.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/styles/history_page_images/s3/2023-03/unilogo1914.jpg?VersionId=OsPlZ0SxU1kdlXCmO4LdsnwbRx1YY0jz&itok=Bpq6P27V'
    },
    {
      year: 1920,
      title: 'The Birth of the National Broadcasting Corporation',
      description: 'NBC made it possible for a national audience to share in a single experience, be it a presidential address or a baseball game. David Sarnoff, founder of NBC Radio Network, had envisioned such a service as early as 1915, His vision became a reality in 1926, with the founding of NBC.',
      image: 'https://tse3.mm.bing.net/th/id/OIP.nizhf0xVXJ-Tp-WNyWg-pgHaIi?cb=12&w=920&h=1061&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      year: 1930,
      title: 'Silent Films Start to Talk',
      description: 'As the 20s turned to the 30s, film began to modernize — and Universal studios made a name for itself in the horror genre with the release of Frankenstein, The Invisible Man, Dracula and more. The 1930s also marked Universals first Academy Award Winning film, All Quiet on the Western Front.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/2023-03/Nbc1926logoAL.png'
    },
    {
      year: 1940,
      title: 'Broadcast Media Unifies the Nation',
      description: 'From its beginnings, NBC (and its parent company RCA) was investing in the development of television. World War II stalled this, as the nation\'s resources were devoted to the war effort (including Brigadier General David Sarnoff, founder of NBC who served as General Eisenhower\'s communications expert). And some national events did come to life on TV screens setting the stage for the rise of TV in America.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/2023-03/Nbc1943logoAL.png'
    },
    {
      year: 1960,
      title: 'Universal Enters the Theme Park Business',
      description: 'The sixties were a transformative era for entertainment. It marked the opening of the first Universal Studios theme park in Hollywood, California. It also ushered in virtually an entire lineup of television in color on NBC, hallmarked by the famous phrase.',
      image: 'https://i.pinimg.com/736x/5b/46/62/5b4662c6e6ff063ff4e92553f740fab0.jpg'
    },
    {
      year: 1970,
      title: 'NBC Makes its Mark in Comedy',
      description: 'During the 70s, NBC became the home of comedy with its iconic laugh track heard throughout millions of homes on shows like Rowan & Martin\'s Laugh-In, Sanford and Son, and Saturday Night Live.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/styles/history_page_images/s3/2023-03/STINGOS02PS%20%281%29.jpg?VersionId=uaqFWKZgLIdkYfX2PHNcL7zbqk0Uw7gq&itok=jkrqDPtc'
    },
    {
      year: 1980,
      title: 'The Modern Hollywood Blockbuster',
      description: 'Universal released iconic films like E.T. The Extra Terrestrial, and Back to the Future – ushering in an era of "high concept", easily marketable filmmaking. In addition, under the creative leadership of president Brandon Tartikoff, NBC became a trailblazer in TV programming with the launch of CNBC in 1989.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/2024-06/3%20Photosb.jpg?VersionId=t.e2n2SYFRWUAoB5D8r7_E0pHiZEhBRO'
    },
    {
      year: 2000,
      title: 'The Digital Revolution',
      description: 'At the turn of the century, the American public could tune in to just about anything from anywhere, anytime, and on any device. This revolution made the new century an exciting age for content and technology. For media companies like NBC, these changes brought incredible opportunities for innovation. In 2004, NBC and Universal merged to form NBCUniversal.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2rR4gpcpUgABOVsP4_3aGeWFESSOk3F49BA&s'
    },
    {
      year: 2010,
      title: 'The Age of Comcast',
      description: 'Comcast completed its acquisition of NBCUniversal in January 2011. The years since have seen an unprecedented level of investment in the companys core businesses, a clear sign that Comcast is committed to making NBCUniversal a global leader among media and entertainment companies.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/styles/history_page_images/s3/2023-03/26_Hogwarts%20-%20Night_1%20%281%29.jpg?VersionId=zSSJmMvDZJepXcZu5zXfDncMmXVaGEt5&itok=Cb272SWX'
    },
    {
      year: 2030,
      title: 'Embracing Change',
      description: 'In the wake of the COVID-19 pandemic, NBCUniversal faces new challenges – and comes together to create new opportunities. NBCUniversal\'s industry leadership and innovation continues to propel us into the future – bringing new programs to screens through the rise of streaming, and providing new experiences in parks across the globe.',
      image: 'https://cdn2.nbcuni.com/NBCUniversal/styles/newsroom_stories_16_9_image_style/s3/2024-01/peacock.jpeg?VersionId=G8FdTqHvz2ShYiwS8MWyMr4sOY1UYNQI&itok=v7wdQSTF'
    }
  ];

  navigateUp() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateTimelinePosition();
    }
  }

  navigateDown() {
    if (this.currentIndex < this.timelineItems.length - 1) {
      this.currentIndex++;
      this.updateTimelinePosition();
    }
  }

  private updateTimelinePosition() {
    const activeItem = document.querySelector('.date-item.active') as HTMLElement;
    const datesList = document.querySelector('.dates-list') as HTMLElement;
    
    if (activeItem && datesList) {
      const itemOffset = activeItem.offsetTop;
      const itemHeight = activeItem.offsetHeight;
      const containerHeight = datesList.offsetHeight;
      
      // Scroll so the active item is centered in the visible area
      datesList.scrollTop = itemOffset - (containerHeight / 2) + (itemHeight / 2);
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.updateTimelinePosition();
    }, 0);
  }
}