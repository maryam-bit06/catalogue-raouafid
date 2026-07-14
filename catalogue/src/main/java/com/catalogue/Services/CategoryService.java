package com.catalogue.Services;

import com.catalogue.Dto.CategoryDTO;
import com.catalogue.Entities.Category;
import com.catalogue.Exception.BadRequestException;
import com.catalogue.Exception.ResourceNotFoundException;
import com.catalogue.Mapper.CategoryMapper;
import com.catalogue.Repositories.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<CategoryDTO> getAllCategories() {

        return categoryRepository.findAll()
                .stream()
                .map(CategoryMapper::toDTO)
                .collect(Collectors.toList());

    }

    public CategoryDTO getCategoryById(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + id));

        return CategoryMapper.toDTO(category);

    }

    public CategoryDTO createCategory(CategoryDTO dto) {

        if (categoryRepository.existsByName(dto.getName())) {

            throw new BadRequestException("Category already exists.");

        }

        Category category = CategoryMapper.toEntity(dto);

        return CategoryMapper.toDTO(categoryRepository.save(category));

    }

    public CategoryDTO updateCategory(Long id, CategoryDTO dto) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + id));

        category.setName(dto.getName());
        category.setDescription(dto.getDescription());
        category.setImage(dto.getImage());

        return CategoryMapper.toDTO(categoryRepository.save(category));

    }

    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + id));

        categoryRepository.delete(category);

    }

}