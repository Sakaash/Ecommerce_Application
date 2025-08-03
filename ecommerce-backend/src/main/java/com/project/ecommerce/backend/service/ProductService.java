package com.project.ecommerce.backend.service;

import com.project.ecommerce.backend.model.Product;
import com.project.ecommerce.backend.model.dao.ProductDAO;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    private ProductDAO productDAO;

    public ProductService(ProductDAO productDAO) {
        this.productDAO = productDAO;
    }

    public List<Product> getProducts(Integer page, Integer size) {
        Pageable pageable = PageRequest.of(page, size);
        return productDAO.findAll(pageable).getContent();
    }

}
