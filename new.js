$(document).ready(function(){

    let change = true

    $("#btn").click(function(){

        if(!change){

            $("img").attr("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqBM6f4VKRLDc2YpLyodnzX_XtYPOH4i-gZw&s" )

            change = true;

        }else{
              $("img").attr("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzbU6iEGpye-xeNa8SwCB7A9_74-DK6HcXvw&s" )

        }

        
    })

})
