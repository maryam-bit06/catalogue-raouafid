package com.catalogue.Controllers;
import com.catalogue.Dto.ProductDTO;
import com.catalogue.Services.ProductService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
@Tag(
    name = "Products",
    description = "Product Management APIs"
)
@SecurityRequirement(name = "BearerAuth")
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<ProductDTO> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public ProductDTO getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProductDTO>> searchProducts(
            @RequestParam String name) {

        return ResponseEntity.ok(productService.searchProducts(name));
    }

    @GetMapping("/category/{categoryId}")
     public ResponseEntity<List<ProductDTO>> getProductsByCategory(
        @PathVariable Long categoryId) {

    return ResponseEntity.ok(
            productService.getProductsByCategory(categoryId));
}
    @GetMapping("/brand/{brand}")
    public ResponseEntity<List<ProductDTO>> getProductsByBrand(
        @PathVariable String brand) {

    return ResponseEntity.ok(
            productService.getProductsByBrand(brand));
}
    
@GetMapping("/pagination")
public ResponseEntity<Page<ProductDTO>> getProducts(

        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "5") int size,
        @RequestParam(defaultValue = "id") String sort,
        @RequestParam(defaultValue = "asc") String direction) {

    return ResponseEntity.ok(
            productService.getProducts(page, size, sort, direction));
}
    @PostMapping
public ResponseEntity<ProductDTO> createProduct(@Valid @RequestBody ProductDTO dto) {

    return ResponseEntity.ok(productService.createProduct(dto));
}
@PutMapping("/{id}")
public ResponseEntity<ProductDTO> updateProduct(
        @PathVariable Long id,
        @Valid @RequestBody ProductDTO dto) {

    return ResponseEntity.ok(productService.updateProduct(id, dto));
}

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }
}