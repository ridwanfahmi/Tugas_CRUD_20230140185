const apiUrl = "http://localhost:8080/ktp";

$(document).ready(function(){

    loadData();

});


/* LOAD DATA */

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

                        <button class="btn-edit" onclick="editData(${ktp.id})">
                        Edit
                        </button>

                        <button class="btn-delete" onclick="deleteData(${ktp.id})">
                        Delete
                        </button>

                    </td>

                </tr>
                `;

            });

            $("#ktpTable").html(rows);

        },

        error:function(){

            showNotification("Gagal mengambil data","error");

        }

    });

}


/* FORM SUBMIT (POST & PUT) */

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


    /* UPDATE */

    if(id){

        $.ajax({

            url: apiUrl + "/" + id,
            method: "PUT",
            contentType: "application/json",
            data: JSON.stringify(data),

            success:function(){

                showNotification("Data berhasil diperbarui","success");

                $("#ktpForm")[0].reset();
                $("#id").val("");

                loadData();

            },

            error:function(){

                showNotification("Gagal update data","error");

            }

        });

    }

    /* CREATE */

    else{

        $.ajax({

            url: apiUrl,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(data),

            success:function(){

                showNotification("Data berhasil ditambahkan","success");

                $("#ktpForm")[0].reset();

                loadData();

            },

            error:function(){

                showNotification("Gagal menambahkan data","error");

            }

        });

    }

});


/* EDIT DATA */

function editData(id){

    $.ajax({

        url: apiUrl + "/" + id,
        method: "GET",

        success:function(data){

            $("#id").val(data.id);
            $("#nomorKtp").val(data.nomorKtp);
            $("#namaLengkap").val(data.namaLengkap);
            $("#alamat").val(data.alamat);
            $("#tanggalLahir").val(data.tanggalLahir);
            $("#jenisKelamin").val(data.jenisKelamin);

        },

        error:function(){

            showNotification("Gagal mengambil data","error");

        }

    });

}


/* DELETE DATA */

function deleteData(id){

    if(confirm("Yakin ingin menghapus data ini?")){

        $.ajax({

            url: apiUrl + "/" + id,
            method: "DELETE",

            success:function(){

                showNotification("Data berhasil dihapus","success");

                loadData();

            },

            error:function(){

                showNotification("Gagal menghapus data","error");

            }

        });

    }

}


/* NOTIFICATION */

function showNotification(message,type){

    $("#notification")
        .removeClass()
        .addClass(type)
        .text(message)
        .fadeIn();

    setTimeout(function(){

        $("#notification").fadeOut();

    },3000);

}