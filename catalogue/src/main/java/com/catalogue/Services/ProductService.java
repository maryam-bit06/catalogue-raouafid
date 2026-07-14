package com.catalogue.Services; 
import com.catalogue.Dto.ProductDTO;
import com.catalogue.Entities.Category;
import com.catalogue.Entities.Product;
import com.catalogue.Exception.BadRequestException;
import com.catalogue.Exception.ResourceNotFoundException;
import com.catalogue.Mapper.ProductMapper;
import com.catalogue.Repositories.CategoryRepository;
import com.catalogue.Repositories.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

 public Page<ProductDTO> getProducts(int page,
                                    int size,
                                    String sortBy,
                                    String direction) {

    Sort sort = direction.equalsIgnoreCase("desc")
            ? Sort.by(sortBy).descending()
            : Sort.by(sortBy).ascending();

    Pageable pageable = PageRequest.of(page, size, sort);

    return productRepository.findAll(pageable)
            .map(ProductMapper::toDTO);
}
    public List<ProductDTO> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(ProductMapper::toDTO)
                .toList();
    }

    public ProductDTO getProductById(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Product not found with id : " + id));

        return ProductMapper.toDTO(product);
    }

    public ProductDTO createProduct(ProductDTO dto) {

        if (productRepository.existsByName(dto.getName())) {
            throw new BadRequestException("Product already exists.");
        }

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + dto.getCategoryId()));

        Product product = ProductMapper.toEntity(dto);
        product.setCategory(category);

        Product savedProduct = productRepository.save(product);

        return ProductMapper.toDTO(savedProduct);
    }

    public ProductDTO updateProduct(Long id, ProductDTO dto) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Product not found with id : " + id));

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + dto.getCategoryId()));

        product.setName(dto.getName());
        product.setBrand(dto.getBrand());
        product.setDescription(dto.getDescription());
        product.setImage(dto.getImage());
        product.setCategory(category);

        Product updatedProduct = productRepository.save(product);

        return ProductMapper.toDTO(updatedProduct);
    }

    public List<ProductDTO> searchProducts(String name) {

    return productRepository.findByNameContainingIgnoreCase(name)
            .stream()
            .map(ProductMapper::toDTO)
            .toList();
}

public List<ProductDTO> getProductsByCategory(Long categoryId) {

    if (!categoryRepository.existsById(categoryId)) {
        throw new ResourceNotFoundException(
                "Category not found with id : " + categoryId);
    }

    return productRepository.findByCategoryId(categoryId)
            .stream()
            .map(ProductMapper::toDTO)
            .toList();
}

public List<ProductDTO> getProductsByBrand(String brand) {

    return productRepository.findByBrandIgnoreCase(brand)
            .stream()
            .map(ProductMapper::toDTO)
            .toList();
}

    public void deleteProduct(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Product not found with id : " + id));

        productRepository.delete(product);
    }
}