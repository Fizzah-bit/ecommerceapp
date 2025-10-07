import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import productsData from '../../data/products.json'; // ✅ JSON import

// Interface for type safety
interface Product {
  id: number;
  name: string;
  price: number;
  rating?: number;
  reviews?: number;
  description?: string;
  sku?: string;
  category?: string;
  tags?: string[];
  images: string[];
  related: { id: number; name: string; price: number; image: string }[];
}

@Component({
  selector: 'app-single-product',
  standalone: true, // ✅ standalone component
  imports: [RouterModule, CommonModule],
  templateUrl: './single-product.html',
  styleUrls: ['./single-product.scss']
})
export class SingleProductComponent implements OnInit {
  products: Product[] = productsData as Product[];
  productId!: number;
  productDetails?: Product;
  relatedProducts: { id: number; name: string; price: number; image: string }[] = [];
  constructor(private route: ActivatedRoute) {}
  ngOnInit(): void {
    // route se id lena
    this.route.paramMap.subscribe(params => {
      this.productId = Number(params.get('id'));
      this.getProductDetails();
    });
  }
  getProductDetails(): void {
    // main product details
    this.productDetails = this.products.find(p => p.id === this.productId);
    if (this.productDetails) {
      // related products JSON se nikalna
      this.relatedProducts = this.productDetails.related;
      console.log('Product Details:', this.productDetails);
      console.log('Related Products:', this.relatedProducts);
    }
  }
}
