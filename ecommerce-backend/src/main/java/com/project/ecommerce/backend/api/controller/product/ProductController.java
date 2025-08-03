package com.project.ecommerce.backend.api.controller.product;

import com.project.ecommerce.backend.model.Product;
import com.project.ecommerce.backend.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/product")
public class ProductController {

    private ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<Product> getProducts(@RequestParam Integer pageNumber, @RequestParam Integer pageSize) {
        return productService.getProducts(pageNumber, pageSize);
    }

}
