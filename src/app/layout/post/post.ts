import { Component, Input } from '@angular/core';
import { PostData } from '../../models/post-data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post',
  imports: [CommonModule],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post {
@ Input() postData!: PostData;
}
