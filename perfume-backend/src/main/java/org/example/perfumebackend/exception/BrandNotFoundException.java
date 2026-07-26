package org.example.perfumebackend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public class BrandNotFoundException extends ResponseStatusException {

    public BrandNotFoundException(String brandName) {
        super(HttpStatus.BAD_REQUEST, "Brand " + brandName + " not found");
    }
}
