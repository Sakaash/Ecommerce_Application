package com.project.ecommerce.backend.model.dao;

import com.project.ecommerce.backend.model.Product;
import org.springframework.data.repository.ListCrudRepository;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Page;

public interface ProductDAO extends ListCrudRepository<Product,Long> {
    Page<Product> findAll(Pageable pageable);
}
