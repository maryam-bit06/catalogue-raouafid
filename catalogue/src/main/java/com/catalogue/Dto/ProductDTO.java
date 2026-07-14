package com.catalogue.Dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
public class ProductDTO {


    private Long id;

@NotBlank(message = "Product name is required")
@Size(min = 3, max = 100, message = "Product name must be between 3 and 100 characters")
private String name;

@NotBlank(message = "Brand is required")
@Size(min = 2, max = 50, message = "Brand must be between 2 and 50 characters")
private String brand;

@Size(max = 1000, message = "Description cannot exceed 1000 characters")
private String description;

private String image;

@NotNull(message = "Category is required")
private Long categoryId;
    public ProductDTO() {
    }

    public ProductDTO(Long id, String name, String brand, String description, String image, Long categoryId) {
        this.id = id;
        this.name = name;
        this.brand = brand;
        this.description = description;
        this.image = image;
        this.categoryId = categoryId;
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

public String getBrand() {
    return brand;
}

public void setBrand(String brand) {
    this.brand = brand;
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

public Long getCategoryId() {
    return categoryId;
}

public void setCategoryId(Long categoryId) {
    this.categoryId = categoryId;
}
}