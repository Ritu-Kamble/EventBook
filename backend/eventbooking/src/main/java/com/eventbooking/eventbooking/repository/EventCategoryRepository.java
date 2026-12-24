
package com.eventbooking.eventbooking.repository;

import com.eventbooking.eventbooking.entity.EventCategory;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EventCategoryRepository
        extends JpaRepository<EventCategory, Long> {

    // Find category by name
    Optional<EventCategory> findByName(String name);

    // Check duplicate category name
    boolean existsByName(String name);
}
