import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {

  private products = [
    {
      id: 1,
      name: 'PC',
      price: 25000,
    },
    {
      id: 2,
      name: 'Playing',
      price: 10000,
    },
  ];

  getProducts() {
    return this.products;
  }
  getProductById(id: number) {
  const product = this.products.find((p) => p.id === id);

  if (!product) {
    return {
      success: false,
      message: "Product Not Found",
    };
  }

  return {
    success: true,
    data: product,
  };
}
  addProduct(product: any) {
    this.products.push(product);

    return {
      success: true,
      message: 'Product Added Successfully',
      data: product,
    };
  }
  updateProduct(id: number, updatedProduct: any) {

  const index = this.products.findIndex((p) => p.id === id);

  if (index === -1) {
    return {
      success: false,
      message: 'Product Not Found',
    };
  }

  this.products[index] = {
    ...this.products[index],
    ...updatedProduct,
    id,
  };

  return {
    success: true,
    message: 'Product Updated Successfully',
    data: this.products[index],
  };
}
deleteProduct(id: number) {

  const index = this.products.findIndex((p) => p.id === id);

  if (index === -1) {
    return {
      success: false,
      message: 'Product Not Found',
    };
  }

  const deletedProduct = this.products.splice(index, 1);

  return {
    success: true,
    message: 'Product Deleted Successfully',
    data: deletedProduct[0],
  };
}

}
