package org.example.perfumebackend.ds;

public record PerfumeDetails(
        Integer id,
        String name,
        double price,
        String imageUrl,
        int volume,
        String brandName
) {
}
