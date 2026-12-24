
package com.eventbooking.eventbooking.service;

import com.eventbooking.eventbooking.entity.EventCategory;
import com.eventbooking.eventbooking.repository.EventCategoryRepository;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class EventCategoryService {

    private final EventCategoryRepository categoryRepository;

    public EventCategoryService(
            EventCategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // GET ALL CATEGORIES
    public List<EventCategory> getAllCategories() {
        return categoryRepository.findAll();
    }

    // GET CATEGORY BY ID
    public EventCategory getCategoryById(Long id) {

        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Category not found!"));
    }

    // CREATE CATEGORY
    public EventCategory createCategory(EventCategory category) {

        if (categoryRepository.existsByName(category.getName())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Category already exists!");
        }

        return categoryRepository.save(category);
    }

    // UPDATE CATEGORY
    public EventCategory updateCategory(
            Long id, EventCategory request) {

        EventCategory category = getCategoryById(id);

        if (categoryRepository.existsByName(request.getName())
                && !category.getName().equalsIgnoreCase(request.getName())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Category name already exists!");
        }

        category.setName(request.getName());
        category.setDescription(request.getDescription());

        return categoryRepository.save(category);
    }

    // DELETE CATEGORY
    public void deleteCategory(Long id) {

        EventCategory category = getCategoryById(id);

        categoryRepository.delete(category);
    }
}
