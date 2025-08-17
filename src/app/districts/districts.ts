import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-districts',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './districts.html',
  styleUrls: ['./districts.css']
})
export class DistrictsComponent {
  districts = [
    { name: 'Thiruvananthapuram', image: 'https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fthiruvananthapuram-1713788259_cc3e007203a550edfaa7.webp&w=3840&q=75' },
    { name: 'Kollam', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/9c/f4/af/worlds-largest-bird-sculpture.jpg?w=500&h=500&s=1' },
    { name: 'Pathanamthitta', image: 'https://img.traveltriangle.com/blog/wp-content/uploads/2024/06/og-Copy101.jpg' },
    { name: 'Alappuzha', image: 'https://keralatourismhub.com/img/destin/alapuzha-about.jpg' },
    { name: 'Kottayam', image: 'https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fkottayam-1713787819_042f91610233d30c0fdf.webp&w=3840&q=75' },
    { name: 'Idukki', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/17/28/ed/iduukki-arch-dam.jpg?w=700&h=400&s=1' },
    { name: 'Ernakulam', image: 'https://www.oyorooms.com/travel-guide/wp-content/uploads/2019/04/Fort-Kochi.jpg' },
    { name: 'Thrissur', image: 'https://www.deccanchronicle.com/h-upload/2024/10/03/1848243-gmktvykxgaanxcl.webp' },
    { name: 'Palakkad', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Palakkad_Tipu_Fort.jpg/1200px-Palakkad_Tipu_Fort.jpg' },
    { name: 'Malappuram', image: 'https://keralatourism.travel/images/destinations/headers/malappuram-kerala-tourism-entry-fee-timings-holidays-reviews-header.jpg' },
    { name: 'Kozhikode', image: 'https://s3.india.com/wp-content/uploads/2024/05/Feature-Image_-Kozhikode.jpg?impolicy=Medium_Widthonly&w=330' },
    { name: 'Wayanad', image: 'https://www.wayanad.com/files/slides/2064569462.webp' },
    { name: 'Kannur', image: 'https://assets-news.housing.com/news/wp-content/uploads/2022/09/02151433/places-to-visit-in-kannur-shutterstock_1604282707-1200x700-compressed.jpg' },
    { name: 'Kasaragod', image: 'https://www.keralaindiavacation.com/images/page-images/kasaragod-header-m.jpg' }
  ];
}
