import { Component } from '@angular/core';
import { Post } from '../post/post';
import { CommonModule } from '@angular/common';
import { PostData } from '../../models/post-data';
@Component({
  selector: 'app-feed',
  templateUrl: './feed.html',
  imports: [Post, CommonModule]
})
export class Feed {
  constructor() {
    console.log('FeedComponent initialized'); 
  }
posts: PostData[] = [
  {
    name: "Mohd Washeem",
    username: "@washeem",
    content: "Working on a Twitter clone in Angular 🔥",
    image: "https://picsum.photos/400/200"
  },
  {
    name: "Elon Musk",
    username: "@elonmusk",
    content: "Mars mission coming soon 🚀"
  },
  {
    name: "Sarah Dev",
    username: "@sarahdev",
    content: "Tailwind + Angular is actually a great combo!",
    image: "https://picsum.photos/400/250"
  }
];}