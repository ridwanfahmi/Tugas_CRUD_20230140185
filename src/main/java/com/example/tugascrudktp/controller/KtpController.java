package com.example.tugascrudktp.controller;

import com.example.tugascrudktp.model.dto.KtpRequest;
import com.example.tugascrudktp.model.dto.KtpResponse;
import com.example.tugascrudktp.service.KtpService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ktp")
public class KtpController {

    private final KtpService service;

    public KtpController(KtpService service){
        this.service = service;
    }

    @PostMapping
    public KtpResponse create(@Valid @RequestBody KtpRequest request){
        return service.create(request);

    }

    @GetMapping
    public List<KtpResponse> getAll(){
        return service.getAll();
    }

    @GetMapping("/{id}")
    public KtpResponse getById(@PathVariable Integer id){
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public KtpResponse update(@PathVariable Integer id,
                              @Valid @RequestBody KtpRequest request){
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Integer id){
        service.delete(id);
        return "Data berhasil dihapus";
    }



}