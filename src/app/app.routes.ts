import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Shop } from './components/shop/shop';
import { Cart } from './components/cart/cart';
import { Blog } from './components/blog/blog';
import { Checkout } from './components/checkout/checkout';
import { Navbar } from './components/navbar/navbar';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { SingleProductComponent  } from './components/single-product/single-product';
import { ProductDetail } from './components/product-detail/product-detail';
export const routes: Routes = [
   { path: '', redirectTo: 'home', pathMatch: 'full' }, 
    {path:'home', component:Home},
    {path:'shop', component:Shop},
    {path:'cart', component:Cart},
    {path:'blog', component:Blog},
    {path:'navbar', component:Navbar},
    {path:'contact', component:Contact},
    { path: 'about', component: About },
    { path: 'checkout', component: Checkout},
    { path: 'product/:id', component:SingleProductComponent},
    { path: '', redirectTo: '/shop', pathMatch: 'full' },
   { path: 'product/:id', component: ProductDetail }
];
