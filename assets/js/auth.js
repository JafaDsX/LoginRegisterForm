
j = jQuery.noConflict()

j(document).ready(function(){
    j('#show-register-form').click(function(){
        j(".login").css('display', 'none');
        j('.register').addClass("show-form");
    })
    j("#login-link").click(function(){
        j(".register").css('display', 'none');
        j(".register").removeClass("show-form");
        j('.login').addClass("show-form");
    })
})