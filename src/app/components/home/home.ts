import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import sliderImagesData from '../../data/sliderImages.json';
// Interface for type safety
interface SliderImage {
  id: number;
  name: string;
  image: string;
  discount?: number; 
   roomType?: string; 
  category?: string;
}
@Component({
  selector: 'app-home',
  standalone: true,  
  imports: [CommonModule, RouterModule],  
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {
  products = [
    { id: 1, name: 'Syltherine', desc: 'Stylish cafe chair', price: 1500000, oldPrice: 2500000,discount: 30, image: "/assets/23bed.png" },
    { id: 2, name: 'Leviosa', desc: 'Stylish cafe chair', price: 2500000, oldPrice: null, discount:30,image:  "/assets/last.png" },
    { id: 3, name: 'Lolito', desc: 'Luxury big sofa', price: 7000000, oldPrice: 14000000,discount:50, image: "/assets/Images (1).png" },
    { id: 4, name: 'Respira', desc: 'Outdoor bar table and stool', price: 500000, oldPrice: null,discount:null,  image: "/assets/muggo.png" },
    { id: 5, name: 'Grifo', desc: 'Night lamp', price: 1500000, oldPrice: null, discount:30, image: "/assets/5thpic (4).png" },
    { id: 6, name: 'Muggo', desc: 'Small mug', price: 150000, oldPrice: null,discount:null, image:"/assets/muggo.png"},
    { id: 7, name: 'Pingky', desc: 'Cute bed set', price: 7000000, oldPrice: 14000000, discount:50, image: "/assets/Images.png"  },
    { id: 8, name: 'Potty', desc: 'Minimalist flower pot', price: 500000, oldPrice: null,discount:null,  image:"/assets/potly.png"},
  ];

  public sliderImages: SliderImage[] = sliderImagesData.sliderData as SliderImage[];

  constructor(private route: ActivatedRoute, private router: Router) {  
    console.log('Loaded Images:', this.sliderImages);
  }
  goToProductDetail(productId: number) {
    this.router.navigate(['/product', productId]);
  }
}
