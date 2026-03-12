package com.example.tugascrudktp.mapper;

import com.example.tugascrudktp.model.dto.KtpResponse;
import com.example.tugascrudktp.model.entity.Ktp;

public class KtpMapper {

    public static KtpResponse toResponse(Ktp ktp){
        return KtpResponse.builder()
                .id(ktp.getId())
                .nomorKtp(ktp.getNomorKtp())
                .namaLengkap(ktp.getNamaLengkap())
                .alamat(ktp.getAlamat())
                .tanggalLahir(ktp.getTanggalLahir())
                .jenisKelamin(ktp.getJenisKelamin())
                .build();
    }

}