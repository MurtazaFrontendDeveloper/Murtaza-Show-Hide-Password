const Input = document.querySelector('.Container .Input')

const icon = document.querySelector('.Container i')

const iconHover = document.querySelector('.Icon-Hover')

icon.addEventListener('click',()=>{
    if(Input.type === 'password'){
        Input.type = 'text'
        icon.classList.replace('bi-eye','bi-eye-slash')
        iconHover.innerHTML = 'Hide Password'
    }else{
        Input.type = 'password'
        icon.classList.replace('bi-eye-slash','bi-eye')
        iconHover.innerHTML = 'Show Password'
    }
})