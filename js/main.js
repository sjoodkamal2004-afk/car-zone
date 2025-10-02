$(document).ready(function(){  

    $(".btn-contact-us").click(function(){
       
        $(".contact-us").slideDown();
    });

    $(".close-contact-us").click(function(){

        console.log("sdfsd")
       
        $(".contact-us").slideUp();
    });

    $("input[type='email']").keyup(function(){
        
       var emaiVal= $(this).val();

       console.log(emaiVal.length)
       if(emaiVal.length>=5){
          $(".send-now").attr("disabled",false);
          $(this).removeClass("error");
       }else{
          $(".send-now").attr("disabled",true);
          $(this).addClass("error");
       }

        
    });

    $("#yourMessage").keyup(function(){
        var msgVal = $(this).val();
        var lengthMsg = msgVal.length;
        var dataLength = $(this).attr("data-length");
        

        console.log(dataLength);
        
        $(".counter-start").html(lengthMsg);

        if(lengthMsg > dataLength){
           $(this).addClass("error");
           $(".your-msg").append("<span class='text-danger' style='font-size :12px'> the data is invalid </span>");
        }else{
            $(this).removeClass("error");
        }
        $(".preview").html(msgVal);

    });

    
    $(document).ready(function(){
        $(".owl-carousel").owlCarousel();
      });
})

