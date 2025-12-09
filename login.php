<?php
if(!isset($_POST['email']) || trim($_POST['email']) === '' || 
   !isset($_POST['password']) || trim($_POST['password']) === ''){
    $response = [
        'status' => 'Error',
        'message' => "لطفاً اطلاعات خود را به درستی وارد کنید!"
    ];
}else{
    switch($_POST['action']){
        case 'do_login':
            do_login();
            break;
        case 'do_register':
            do_register();
            break;
    }
    $response = [
        'status' => 'Success',
        'message' => 'شما با موفقیت وارد شدید!'
    ];
}



function do_login(){
    var_dump("This is a simle teset");
}

function do_register(){}

echo json_encode($response);