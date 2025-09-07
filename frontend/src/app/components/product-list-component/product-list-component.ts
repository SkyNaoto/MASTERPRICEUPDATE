import { Component, effect } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './product-list-component.html',
})
export class ProductListComponent {
  products = signal<Product[]>([]);
  editProductId = signal<number | null>(null);
  editedProduct = signal<Partial<Product>>({});
  newProduct = signal<Partial<Product>>({});

  constructor(private productService: ProductService) {
    this.fetchProducts();
  }

  fetchProducts() {
    this.productService.getProducts().subscribe((data) => this.products.set(data));
  }

  startEdit(product: Product) {
    this.editProductId.set(product.id);
    this.editedProduct.set({ ...product });
  }

  cancelEdit() {
    this.editProductId.set(null);
    this.editedProduct.set({});
  }

  saveEdit() {
    const id = this.editProductId();
    if (!id) return;

    this.productService
      .updateProduct({ id, ...this.editedProduct() } as Product)
      .subscribe(() => {
        this.cancelEdit();
        this.fetchProducts();
      });
  }

  addNewProduct() {
    const product = this.newProduct();
    if (!product.name || !product.cost || !product.price) return;

    this.productService.addProduct(product).subscribe(() => {
      this.newProduct.set({});
      this.fetchProducts();
    });
  }
}
