package org.example.perfumebackend.dao;

import org.example.perfumebackend.ds.PerfumeDetails;
import org.example.perfumebackend.entity.Perfume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PerfumeDao extends JpaRepository<Perfume, Integer> {
    @Query("""
 select new org.example.perfumebackend.ds.PerfumeDetails(
 p.id,p.name,p.price,p.imageUrl,p.volume,pb.name
 )
 from Perfume p join p.brand pb
""")
    List<PerfumeDetails> findAllByPerfumeDetails();

    /*
    Integer id,
        String name,
        double price,
        int volume,
        String brand
     */
    @Query("""
    SELECT new org.example.perfumebackend.ds.PerfumeDetails(
    p.id,p.name,p.price,p.imageUrl,p.volume,b.name)
    FROM Perfume p
    JOIN p.brand b
    WHERE b.name = :brandName
""")
    List<PerfumeDetails> findPerfumeByBrand(@Param("brandName")String brandName);

    @Query("""
select new org.example.perfumebackend.ds.PerfumeDetails(
p.id,p.name,p.price,p.imageUrl,p.volume,b.name)
from Perfume p join p.brand b where b.id =?1
""")
    List<PerfumeDetails> findPerfumeByBrandId(@Param("id") int brandId);


}
