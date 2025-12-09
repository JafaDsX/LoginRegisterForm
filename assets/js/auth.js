
j = jQuery.noConflict()


j(document).ready(function(e){
    
    j('#show-register-form').click(function(){
        j(".login").css('display', 'none');
        j('.register').addClass("show-form");
    })
    j("#login-link").click(function(){
        j(".register").css('display', 'none');
        j(".register").removeClass("show-form");
        j('.login').addClass("show-form");
    })  
    j('button[type="submit"]').click(function(e){
        e.preventDefault();
        
        let email = j("#login-email").val()
        let password = j("#login-password").val()
        let csrf = j(".login form").data("csrf")


        j.ajax({
            url: 'login.php',
            type: "POST",
            dataType: 'json',
            data: {
                action: "userLogin",
                email: email,
                password: password,
                csrf: csrf
            },
            beforeSend: function(){
                j('button[type="submit"]').text("در حال ارسال")
                j('button[type="submit"]').addClass("send-btn")
            },
            error:function(error){
                console.log("RAW response: ", error.responseText);
            },
            success: function(success){
                heading = "Success"
                text_message = 'شما با موفقیت وارد شدید'
                icon = 'success'
                console.log("php success response: ", success)
            },
            complete: function(){
                j('button[type="submit"]').text("ارسال")
                j('button[type="submit"]').removeClass("send-btn")
            }

        });
        
        heading = "Success"
        text_message = 'شما با موفقیت وارد شدید'
        icon = 'success'

        j.toast({
            heading: heading,
            text: text_message,
            showHideTransition: 'slide',
            icon: icon,
            position:'top-right',
            })
    })

    
})
