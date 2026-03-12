package com.example.tugascrudktp.model.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.Date;

@Data
public class KtpRequest {

    @NotBlank
    private String nomorKtp;

    @NotBlank
    private String namaLengkap;

    @NotBlank
    private String alamat;

    private Date tanggalLahir;

    @NotBlank
    private String jenisKelamin;

}