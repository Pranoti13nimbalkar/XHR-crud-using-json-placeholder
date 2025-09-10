  let cl= console.log;
   const postForm = document.getElementById('postForm');
 const loader = document.getElementById('loader');
 const titleControl = document.getElementById('title');
 const bodyControl = document.getElementById('body');
 const userIdControl = document.getElementById('userId');
 const addPostBtn = document.getElementById('addPostBtn');
 const updatePostBtn = document.getElementById('updatePostBtn');
 const postContainer = document.getElementById('postContainer');

let BASE_URL = 'https://jsonplaceholder.typicode.com';
let POST_URL = `${BASE_URL}/posts`;

const snackbar = (msg, icon)=>{
  swal.fire({
    title:msg,
    icon:icon,
    timer:3000
  })
}


const templating =arr=>{
  let result = '';
  arr.forEach(post=>{
    result+= `<div class="col-md-4 mb-4">
             <div class="card text-white h-100" id=${post.id}>
               <div class="card-header">
                 <h3 class="m-0 ellipsis"> ${post.title} </h3>
               </div>
               <div class="card-body">
                 <p class="m-0">${post.body}</p>
               </div>
               <div class="card-footer d-flex justify-content-between">
                 <button type="button" class="btn btn-sm btn-outline-success" onclick="onEdit(this)">EDIT</button>
                 <button type="button" class="btn btn-sm btn-outline-danger"onclick="onRemove(this)">REMOVE</button>
               </div>
             </div>
           </div>`
  });
  postContainer.innerHTML = result;
 

}

const onEdit=(ele)=>{
   loader.classList.remove('d-none');
cl(ele);
let EDIT_ID = ele.closest('.card').id;
localStorage.setItem('EDIT_ID', EDIT_ID);
let EDIT_URL = `${BASE_URL}/posts/${EDIT_ID}`;
let xhr = new XMLHttpRequest();
xhr.open('GET', EDIT_URL);
xhr.send(null);

xhr.onload= function(){
    
      if(xhr.status>= 200 && xhr.status <= 299){
       let obj = JSON.parse(xhr.response);

      //  data patch in Form
      titleControl.value = obj.title,
      bodyControl.value = obj.body,
      userIdControl.value = obj.userId;
      addPostBtn.classList.add('d-none');
      updatePostBtn.classList.remove('d-none');
     snackbar(`Post whose id is ${EDIT_ID} patch successfully`, 'success')
    }else{
     snackbar('somthing went wrong while fetching post!!', 'error')
    }
    loader.classList.add('d-none')
     
}

}

 const onUpdatePost=()=>{
  let UPDATED_ID = localStorage.getItem('EDIT_ID');
  let UPDATED_URL= `${BASE_URL}/posts/${UPDATED_ID}`;

  let UPDATED_OBJ={
    title : titleControl.value,
    body:bodyControl.value,
    userId:userIdControl.value,
    id: UPDATED_ID
  }

  cl(UPDATED_OBJ);

  // make API call

  let xhr = new XMLHttpRequest();
xhr.open('PATCH', UPDATED_URL);
xhr.send(JSON.stringify(UPDATED_OBJ));

xhr.onload= function(){
    
      if(xhr.status>= 200 && xhr.status <= 299){
        let res = xhr.response;
        postForm.reset();
      addPostBtn.classList.remove('d-none');
      updatePostBtn.classList.add('d-none');

      let card = document.getElementById(UPDATED_ID).children;
      card[0].innerHTML=` <h3 class="m-0 ellipsis"> ${UPDATED_OBJ.title} </h3>`
      card[1].innerHTML=` <p class="m-0">${UPDATED_OBJ.body}</p>`;
      localStorage.removeItem('EDIT_ID');

     snackbar(`Post whose id is ${UPDATED_ID} Updated successfully`, 'success')
    }else{
     snackbar('error')
    }
    loader.classList.add('d-none')
     
}
 }


//get post from Backend

const fetchPost = ()=>{
  loader.classList.remove('d-none')
  //create instance

  let xhr = new XMLHttpRequest();

  // configuration
  xhr.open('GET', POST_URL, true);

  // send data to BE 
  xhr.send(null);

  // onload
  xhr.onload= function(){
    // if API call is success
    if(xhr.status>= 200 && xhr.status <= 299){
      let data = JSON.parse(xhr.response)
      cl(data)
     templating(data);
    }else{
      snackbar('Somthing went wrong while getting post','error')
    }
    loader.classList.add('d-none')
  }
}

 fetchPost()

const onAddPost =(eve)=>{
    loader.classList.remove('d-none');
  eve.preventDefault();

  let post_obj={
    title:titleControl.value,
    body: bodyControl.value,
    userId:userIdControl.value

  }
  cl(post_obj);

  // make API class
  let xhr= new XMLHttpRequest();
  xhr.open('POST', POST_URL);
  xhr.send(JSON.stringify(post_obj))

  xhr.onload=function(){
  
    if(xhr.status>= 200 && xhr.status <= 299){
     postForm.reset()
     let res= JSON.parse(xhr.response)
     cl(res)
       let col =document.createElement('div');
  col.classList = 'col-md-4 mb-4';
  col.innerHTML = `
             <div class="card text-white h-100" id=${res.id}>
               <div class="card-header">
                 <h3 class="m-0 ellipsis"> ${post_obj.title} </h3>
               </div>
               <div class="card-body">
                 <p class="m-0">${post_obj.body}</p>
               </div>
               <div class="card-footer d-flex justify-content-between">
                 <button type="button" class="btn btn-sm btn-outline-success" onclick="onEdit(this)">EDIT</button>
                 <button type="button" class="btn btn-sm btn-outline-danger"onclick="onRemove(this)">REMOVE</button>
               </div>
             </div>
          `
           postContainer.prepend(col)
             snackbar(` New Post  created successfully`, 'success')
    }else{
      cl('error')
    }
      loader.classList.add('d-none');
  }
}

const onRemove = ele=>{
   Swal.fire({
  title: `Are u sure, you want to remove todoItem ?`,
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    loader.classList.remove('d-none');
    let REMOVE_ID= ele.closest('.card').id;
let REMOVE_URL = `${BASE_URL}/posts/${REMOVE_ID}`;
let xhr = new XMLHttpRequest();
xhr.open('DELETE', REMOVE_URL);
xhr.send(null);

xhr.onload= function(){
      if(xhr.status>= 200 && xhr.status <= 299){
      ele.closest('.col-md-4').remove();
          snackbar(`Post whose id is ${REMOVE_ID} remove successfully`, 'success')

    }else{
     snackbar('error','error')
    }
    loader.classList.add('d-none')
     
}

}
})
}





 postForm.addEventListener('submit', onAddPost);
 updatePostBtn.addEventListener('click', onUpdatePost)