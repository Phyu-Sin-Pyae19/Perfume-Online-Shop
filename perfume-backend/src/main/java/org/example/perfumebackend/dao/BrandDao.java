package org.example.perfumebackend.dao;

import org.example.perfumebackend.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BrandDao extends JpaRepository<Brand, Integer> {
    Optional<Brand> findByName(String name);
}
