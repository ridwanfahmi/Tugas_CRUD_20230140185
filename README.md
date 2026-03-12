# Tampilan Web
![Tampilan Web](ss/tampilan.png)

# KTP API Spec

## Create KTP

Endpoint : POST /ktp

Request Body :

```json
{
  "nomorKtp": "3471011234561234",
  "namaLengkap": "Asep Sariawan",
  "alamat": "Sleman",
  "tanggalLahir": "2003-05-12",
  "jenisKelamin": "Laki-laki"
}
```

Response Body (Success) :

```json
{
  "id": 2,
  "nomorKtp": "3471011234561234",
  "namaLengkap": "Asep Sariawan",
  "alamat": "Sleman",
  "tanggalLahir": "2003-05-12T00:00:00.000Z",
  "jenisKelamin": "Laki-laki"
}
```

Response Body (Failed) :

```json
{
  "errors": "Failed to create data"
}
```

---

## Get All KTP

Endpoint : GET /ktp

Response Body (Success) :

```json
[
  {
    "id": 1,
    "nomorKtp": "3471011234567890",
    "namaLengkap": "Ridwan Fahmidina",
    "alamat": "Sleman",
    "tanggalLahir": "2003-05-11T17:00:00.000Z",
    "jenisKelamin": "Laki-laki"
  },
  {
    "id": 2,
    "nomorKtp": "3471011234561234",
    "namaLengkap": "Asep Sariawan",
    "alamat": "Sleman",
    "tanggalLahir": "2003-05-11T17:00:00.000Z",
    "jenisKelamin": "Laki-laki"
  }
]
```

Response Body (Failed) :

```json
{
  "errors": "Data not found"
}
```

---

## Update KTP

Endpoint : PUT /ktp/{id}

Request Body :

```json
{
  "nomorKtp": "3471011234569867",
  "namaLengkap": "Kurniawan Sempro",
  "alamat": "Sleman",
  "tanggalLahir": "2003-05-12",
  "jenisKelamin": "Laki-laki"
}
```

Response Body (Success) :

```json
{
  "id": 1,
  "nomorKtp": "3471011234569867",
  "namaLengkap": "Kurniawan Sempro",
  "alamat": "Sleman",
  "tanggalLahir": "2003-05-12T00:00:00.000Z",
  "jenisKelamin": "Laki-laki"
}
```

Response Body (Failed) :

```json
{
  "errors": "Failed to update data"
}
```

---

## Delete KTP

Endpoint : DELETE /ktp/{id}

Response Body (Success) :

```json
{
  "data": "Data berhasil dihapus"
}
```

Response Body (Failed) :

```json
{
  "errors": "Failed to delete data"
}
```