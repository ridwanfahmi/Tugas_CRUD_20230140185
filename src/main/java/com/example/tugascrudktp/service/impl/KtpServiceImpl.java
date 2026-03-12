package com.example.tugascrudktp.service.impl;

import com.example.tugascrudktp.mapper.KtpMapper;
import com.example.tugascrudktp.model.dto.KtpRequest;
import com.example.tugascrudktp.model.dto.KtpResponse;
import com.example.tugascrudktp.model.entity.Ktp;
import com.example.tugascrudktp.repository.KtpRepository;
import com.example.tugascrudktp.service.KtpService;
import com.example.tugascrudktp.util.ValidationUtil;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class KtpServiceImpl implements KtpService {

    private final KtpRepository repository;
    private final ValidationUtil validationUtil;

    public KtpServiceImpl(KtpRepository repository,
                          ValidationUtil validationUtil){
        this.repository = repository;
        this.validationUtil = validationUtil;
    }

    @Override
    public KtpResponse create(KtpRequest request){

        validationUtil.validate(request);

        repository.findByNomorKtp(request.getNomorKtp())
                .ifPresent(k -> {
                    throw new RuntimeException("Nomor KTP sudah ada");
                });

        Ktp ktp = new Ktp();
        ktp.setNomorKtp(request.getNomorKtp());
        ktp.setNamaLengkap(request.getNamaLengkap());
        ktp.setAlamat(request.getAlamat());
        ktp.setTanggalLahir(request.getTanggalLahir());
        ktp.setJenisKelamin(request.getJenisKelamin());

        repository.save(ktp);

        return KtpMapper.toResponse(ktp);
    }

    @Override
    public List<KtpResponse> getAll(){
        return repository.findAll()
                .stream()
                .map(KtpMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public KtpResponse getById(Integer id){

        Ktp ktp = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Data tidak ditemukan"));

        return KtpMapper.toResponse(ktp);
    }

    @Override
    public KtpResponse update(Integer id, KtpRequest request){

        Ktp ktp = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Data tidak ditemukan"));

        ktp.setNomorKtp(request.getNomorKtp());
        ktp.setNamaLengkap(request.getNamaLengkap());
        ktp.setAlamat(request.getAlamat());
        ktp.setTanggalLahir(request.getTanggalLahir());
        ktp.setJenisKelamin(request.getJenisKelamin());

        repository.save(ktp);

        return KtpMapper.toResponse(ktp);
    }

    @Override
    public void delete(Integer id){

        repository.deleteById(id);

    }

}