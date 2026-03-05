import { Component } from '@angular/core';
import { ProfileData } from '../../models/profile';
@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
    profile: ProfileData = {
    name: "Mohd Washeem",
    username: "washeem_dev",
    bio: "Frontend Developer | Angular | React | Building cool apps",
    location: "India",
    website: "washeem.dev",
    joinDate: "January 2024",
    followers: 120,
    following: 80,
    tweets: 45,
    avatar: "https://i.pravatar.cc/150",
    coverImage: "https://picsum.photos/1200/300"
  }

}
