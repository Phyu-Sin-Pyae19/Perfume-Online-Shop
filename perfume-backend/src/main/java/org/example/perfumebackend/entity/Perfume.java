package org.example.perfumebackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Perfume {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    private double price;
    private String imageUrl;
    private int volume;

    @ManyToOne
    @JoinColumn(name = "brand_id")
    private Brand brand;

    public Perfume(String name, double price, String imageUrl,int volume) {
        this.name = name;
        this.price = price;
        this.imageUrl = imageUrl;
        this.volume = volume;
    }
}
