$('.hide').click(function(){
     $('.box').removeClass('active')
})

$('.show').click(function(){
    $('.box').addClass('active')
})

$('.showAndHide').click(function(){
     $('.box').toggleClass('active')
})