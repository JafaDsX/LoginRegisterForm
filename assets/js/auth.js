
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
        
        let form = j(".login form")
        let form_data = form.serialize()
        let action = 'do_login'
        console.log("form data: ", form_data)

        j.ajax({
            url: 'login.php',
            type: "POST",
            dataType: 'json',
            data: form_data + " action: " + action,

            beforeSend: function(){
                j('button[type="submit"]').text("در حال ارسال")
                j('button[type="submit"]').addClass("send-btn")
            },
            error:function(error){
                heading = "Error"
                text_message = 'خطای ناشناخته'
                icon = 'error'
                console.log("RAW response: ", error);
                j.toast({
                    heading: heading,
                    text: text_message,
                    showHideTransition: 'slide',
                    icon: icon,
                    position:'top-right',
                    })
            },
            success: function(success){
                console.log("php success response: ", success.status)
                j.toast({
                    text: success.message,
                    showHideTransition: 'slide',
                    icon: success.status.toLowerCase(),
                    position:'top-right',
                    hideAfter: 3000,
                    beforeShow: function(){
                    j('.jq-toast-wrap .jq-toast-single:last').css({
                        'font-family': 'IRANSansX',
                        'font-size': '14px',
                        'text-align': "right",
                        'line-height': '20px',
                        'padding-right': '20px'
                    });
                     }
                })
            },
            complete: function(){
                j('button[type="submit"]').text("ارسال")
                j('button[type="submit"]').removeClass("send-btn")
            }
            

        },
        
    
    );
        

    })

    
})
