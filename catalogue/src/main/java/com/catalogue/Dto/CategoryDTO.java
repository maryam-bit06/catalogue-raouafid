package com.catalogue.Dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CategoryDTO {

private Long id;

@NotBlank(message = "Category name is required")
@Size(min = 3, max = 100, message = "Category name must be between 3 and 100 characters")
private String name;

@Size(max = 500, message = "Description cannot exceed 500 characters")
private String description;

private String image;
    public CategoryDTO() {
    }

    public CategoryDTO(Long id, String name, String description, String image) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.image = image;
    }

    public Long getId() {
    return id;
}

public void setId(Long id) {
    this.id = id;
}

public String getName() {
    return name;
}

public void setName(String name) {
    this.name = name;
}

public String getDescription() {
    return description;
}

public void setDescription(String description) {
    this.description = description;
}

public String getImage() {
    return image;
}

public void setImage(String image) {
    this.image = image;
}
}