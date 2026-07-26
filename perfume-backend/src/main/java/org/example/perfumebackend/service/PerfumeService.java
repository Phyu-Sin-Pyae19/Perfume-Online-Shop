package org.example.perfumebackend.service;

import lombok.RequiredArgsConstructor;
import org.example.perfumebackend.dao.BrandDao;
import org.example.perfumebackend.dao.PerfumeDao;
import org.example.perfumebackend.ds.PerfumeDetails;
import org.example.perfumebackend.entity.Brand;
import org.example.perfumebackend.entity.Perfume;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PerfumeService {
    private final PerfumeDao perfumeDao;
    private final BrandDao brandDao;

    public List<PerfumeDetails> listAllPerfumes() {
        return perfumeDao.findAllByPerfumeDetails();
    }

    public List<PerfumeDetails> listPerfumeByBrand(String brand) {
        return perfumeDao.findPerfumeByBrand(brand);
    }

    public List<PerfumeDetails> listPerfumeByBrandId(int id){
        return perfumeDao.findPerfumeByBrandId(id);
    }

    public void createPerfumeWithBrand(Perfume perfume, String brandName) {
        Brand brand = brandDao.findByName(brandName)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        perfume.setBrand(brand);
        perfumeDao.save(perfume);
    }

    public void createBrand(String brandName) {
        if (brandDao.findByName(brandName).isPresent()) {
            throw new RuntimeException("Brand already exists: " + brandName);
        }
        Brand brand = new Brand();
        brand.setName(brandName);
        brandDao.save(brand);
    }


    @Transactional
    public Perfume addPerfumeWithBrand(Perfume perfume, Brand brand) {
        Perfume newPerfume = perfumeDao.save(perfume);
        perfume.setBrand(brand);
        return newPerfume;
    }

    @PreAuthorize("hasRole('ADMIN')")
    public Perfume createPerfume(Perfume perfume) {
        return perfumeDao.save(perfume);
    }





}
