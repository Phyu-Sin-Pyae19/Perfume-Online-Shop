package org.example.perfumebackend.controller;

import lombok.RequiredArgsConstructor;
import org.example.perfumebackend.ds.PerfumeDetails;
import org.example.perfumebackend.entity.Perfume;
import org.example.perfumebackend.service.PerfumeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/perfumes")
public class PerfumeController {
    private final PerfumeService perfumeService;

    @GetMapping("/perfume-list")
    public List<PerfumeDetails> listAllPerfumes() {
       return perfumeService.listAllPerfumes();
    }

    @GetMapping("/with/{brandName}")
    public List<PerfumeDetails> listPerfumeByBrand(@PathVariable String brandName) {
        return perfumeService.listPerfumeByBrand(brandName);
    }
    @GetMapping("/by-brand/{id}")
    public ResponseEntity<List<PerfumeDetails>> listPerfumeByBrandId(@PathVariable("id") int id){
        List<PerfumeDetails> perfumes = perfumeService.listPerfumeByBrandId(id);
        return ResponseEntity.ok(perfumes);
    }

    record BrandRequest(
            String name
    ){}

    record PerfumeRequest(
            String name,
            double price,
            String imageUrl,
            int volume,
            String brandName
    ){}

    record PerfumeResponse(
            Integer id,
            String name,
            double price,
            int volume,
            String brandName
    ){}

    public Perfume toPerfume(PerfumeRequest perfumeRequest) {
        return new Perfume(
                perfumeRequest.name(),
                perfumeRequest.price(),
                perfumeRequest.imageUrl(),
                perfumeRequest.volume()
        );
    }
    public PerfumeResponse toPerfumeResponse(Perfume perfume) {
        return new PerfumeResponse(
                perfume.getId(),
                perfume.getName(),
                perfume.getPrice(),
                perfume.getVolume(),
                perfume.getBrand().getName()
        );
    }


    @PostMapping("/create-brand")
    public ResponseEntity<String> createBrand(@RequestBody BrandRequest brandRequest) {
        perfumeService.createBrand(brandRequest.name());
        return ResponseEntity.status(HttpStatus.CREATED).body("Brand created");
    }


    @PostMapping("/create-perfume-with-brand")
    public ResponseEntity<String> createPerfumeWithBrand(@RequestBody PerfumeRequest perfumeRequest) {
        Perfume perfume = toPerfume(perfumeRequest);
        perfumeService.createPerfumeWithBrand(perfume, perfumeRequest.brandName());
        return ResponseEntity.status(HttpStatus.CREATED).body("Perfume created with brand");
    }




    /*
    String name,
        double price,
        int volume,
        String brand
     */

}
