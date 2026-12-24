
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.entity.EventCategory;
import com.eventbooking.eventbooking.service.EventCategoryService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class EventCategoryController {

    private final EventCategoryService categoryService;

    public EventCategoryController(
            EventCategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // GET ALL CATEGORIES
    @GetMapping
    public ResponseEntity<List<EventCategory>> getAllCategories() {

        List<EventCategory> categories =
                categoryService.getAllCategories();

        return ResponseEntity.ok(categories);
    }

    // GET CATEGORY BY ID
    @GetMapping("/{id}")
    public ResponseEntity<EventCategory> getCategoryById(
            @PathVariable Long id) {

        EventCategory category =
                categoryService.getCategoryById(id);

        return ResponseEntity.ok(category);
    }

    // CREATE CATEGORY
    @PostMapping
    public ResponseEntity<EventCategory> createCategory(
            @RequestBody EventCategory category) {

        EventCategory savedCategory =
                categoryService.createCategory(category);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedCategory);
    }

    // UPDATE CATEGORY
    @PutMapping("/{id}")
    public ResponseEntity<EventCategory> updateCategory(
            @PathVariable Long id,
            @RequestBody EventCategory request) {

        EventCategory updatedCategory =
                categoryService.updateCategory(id, request);

        return ResponseEntity.ok(updatedCategory);
    }

    // DELETE CATEGORY
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCategory(
            @PathVariable Long id) {

        categoryService.deleteCategory(id);

        return ResponseEntity.ok(
                "Category deleted successfully!");
    }
}
