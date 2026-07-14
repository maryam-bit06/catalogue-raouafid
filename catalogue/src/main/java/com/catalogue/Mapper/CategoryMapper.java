package com.catalogue.Mapper;

import com.catalogue.Dto.CategoryDTO;
import com.catalogue.Entities.Category;

public class CategoryMapper {

    public static CategoryDTO toDTO(Category category) {

        if (category == null) {
            return null;
        }

        return new CategoryDTO(
                category.getId(),
                category.getName(),
                category.getDescription(),
                category.getImage()
        );
    }

    public static Category toEntity(CategoryDTO categoryDTO) {

        if (categoryDTO == null) {
            return null;
        }

        Category category = new Category();

        category.setId(categoryDTO.getId());
        category.setName(categoryDTO.getName());
        category.setDescription(categoryDTO.getDescription());
        category.setImage(categoryDTO.getImage());

        return category;
    }
}