package com.example.tugascrudktp.model.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Entity
@Table(name = "ktp")
@Data
public class Ktp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(unique = true, nullable = false)
    private String nomorKtp;

    private String namaLengkap;

    private String alamat;

    @Temporal(TemporalType.DATE)
    private Date tanggalLahir;

    private String jenisKelamin;
}