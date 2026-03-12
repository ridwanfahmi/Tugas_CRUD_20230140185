const apiUrl = "http://localhost:8080/ktp";

$(document).ready(function(){

    loadData();

});

function loadData(){

    $.ajax({
        url: apiUrl,
        method: "GET",
        success: function(data){

            let rows = "";

            data.forEach(function(ktp){

                rows += `
                <tr>
                <td>${ktp.id}</td>
                <td>${ktp.nomorKtp}</td>
                <td>${ktp.namaLengkap}</td>
                <td>${ktp.alamat}</td>
                <td>${ktp.tanggalLahir}</td>
                <td>${ktp.jenisKelamin}</td>

                <td>
                    <button class="btn-edit" onclick="editData(${ktp.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteData(${ktp.id})">Delete</button>
                </td>

                </tr>
                `;

            });

            $("#ktpTable").html(rows);

        }
    });

}

$("#ktpForm").submit(function(e){

    e.preventDefault();

    let id = $("#id").val();

    let data = {
        nomorKtp: $("#nomorKtp").val(),
        namaLengkap: $("#namaLengkap").val(),
        alamat: $("#alamat").val(),
        tanggalLahir: $("#tanggalLahir").val(),
        jenisKelamin: $("#jenisKelamin").val()
    };

    if(id){

        $.ajax({
            url: apiUrl + "/" + id,
            method: "PUT",
            contentType: "application/json",
            data: JSON.stringify(data),
            success: function(){

                alert("Data berhasil diupdate");

                $("#ktpForm")[0].reset();
                $("#id").val("");

                loadData();

            }
        });

    }else{

        $.ajax({
            url: apiUrl,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(data),
            success: function(){

                alert("Data berhasil ditambahkan");

                $("#ktpForm")[0].reset();

                loadData();

            }
        });

    }

});


function editData(id){

    $.ajax({
        url: apiUrl + "/" + id,
        method: "GET",
        success: function(data){

            $("#id").val(data.id);
            $("#nomorKtp").val(data.nomorKtp);
            $("#namaLengkap").val(data.namaLengkap);
            $("#alamat").val(data.alamat);
            $("#tanggalLahir").val(data.tanggalLahir);
            $("#jenisKelamin").val(data.jenisKelamin);

        }
    });

}


function deleteData(id){

    if(confirm("Yakin hapus data?")){

        $.ajax({
            url: apiUrl + "/" + id,
            method: "DELETE",
            success: function(){

                alert("Data berhasil dihapus");

                loadData();

            }
        });

    }

}