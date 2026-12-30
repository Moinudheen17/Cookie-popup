const modal = document.getElementById('modal')
 
setTimeout(function(){
    modal.style.display = 'inline'
}, 1500)
const close=document.getElementById('modal-close-btn')

close.addEventListener('click',function(){
    modal.style.display='none'
})