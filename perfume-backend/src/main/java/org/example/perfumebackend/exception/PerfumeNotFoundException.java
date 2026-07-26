package org.example.perfumebackend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public class PerfumeNotFoundException extends ResponseStatusException {

    public PerfumeNotFoundException(String name) {
        super(HttpStatus.BAD_REQUEST, String.format("Perfume %s not found", name));
    }
}
