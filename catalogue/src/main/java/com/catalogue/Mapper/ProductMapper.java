package com.catalogue.Mapper;

import com.catalogue.Dto.ProductDTO;
import com.catalogue.Entities.Product;

public class ProductMapper {

    public static ProductDTO toDTO(Product product) {

        if (product == null) {
            return null;
        }

        ProductDTO dto = new ProductDTO();

        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setBrand(product.getBrand());
        dto.setDescription(product.getDescription());
        dto.setImage(product.getImage());

        if (product.getCategory() != null) {
            dto.setCategoryId(product.getCategory().getId());
        }

        return dto;
    }

    public static Product toEntity(ProductDTO dto) {

        if (dto == null) {
            return null;
        }

        Product product = new Product();

        product.setId(dto.getId());
        product.setName(dto.getName());
        product.setBrand(dto.getBrand());
        product.setDescription(dto.getDescription());
        product.setImage(dto.getImage());

        // Category غادي تتزاد فـ ProductService
        return product;
    }
}