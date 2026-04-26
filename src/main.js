import './style.css'
import products from '../api/products.json';
import { showProductContainer } from './homeProductCard';

//Define Function that takes an array of products as input
showProductContainer(products);

