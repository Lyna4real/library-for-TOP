const myLibrary=[];

function book(name, author, pages, state){
    this.id= 'Book' +crypto.randomUUID();
    this.name=name;
    this.author=author;
    this.pages=pages;
    this.state=state;
}

function addBookToLibrary(){
    let bookN1 = new book('prince', 'machiavelli', 164, 'not-read');
    myLibrary.push(bookN1);
    let bookN2= new book('Animal Farm', 'George Orwell', 141, 'read')
    myLibrary.push(bookN2);
}

let smth= document.querySelector('section');

addBookToLibrary();



let btn= document.querySelector('button');
let dialog=document.querySelector('dialog');
let inputs= document.querySelectorAll('input');
let inputsArr= Array.from(inputs);
let SubmitInput=document.querySelector('.sub')

let nameD=document.querySelector('#name');
let authorD=document.querySelector('#author');
let pagesD=document.querySelector('#pages');
let stateD=document.querySelector('#state')
let canceler=document.querySelector('.canceler')


btn.addEventListener('click', ()=>{
    dialog.style.display='block';
    btn.style.display='none'
})



SubmitInput.addEventListener('click', ()=>{
    //creating and adding to library
    let userBook= new book (`${nameD.value}`, `${authorD.value}`, `${pagesD.value}`, `${stateD.value}`);
    myLibrary.push(userBook);

    //displaying the newly added book
    let itemDisp =document.createElement('div');
    itemDisp.id= userBook.id;
    itemDisp.innerText=`Name: ${userBook.name} \n Author: ${userBook.author}\n Number of Pages: ${userBook.pages}\n State: ${userBook.state}`;
    smth.appendChild(itemDisp);

    //refresh the inputs:
    nameD.value='';
    authorD.value='';
    pagesD.value='';
    stateD.value='';
})


canceler.addEventListener('click', ()=>{
    dialog.style.display='none';
    btn.style.display='block'
})


// diplaying the default books
myLibrary.forEach((item)=>{
    let itemDisp =document.createElement('div');
    itemDisp.id= item.id;
    itemDisp.innerText=`Name: ${item.name} \n Author: ${item.author}\n Number of Pages: ${item.pages}\n State: ${item.state}`;
    smth.appendChild(itemDisp);

    // creating a button that deletes the newly added book
    let deleteBook=document.createElement('button');
    deleteBook.innerText='delete';
    itemDisp.appendChild(deleteBook);

    //attributing the deleting function to the delete button
    deleteBook.addEventListener('click', ()=>{
        function getId(){return itemDisp.id}
        theElementId=getId();
        let index= myLibrary.findIndex((element)=>element.id===theElementId);
        if(index!==-1){
            myLibrary.splice(index, 1);
        }
        
        itemDisp.remove();
    })


    // adding the read status feature
    let readingStatus=document.createElement('button');
    itemDisp.appendChild(readingStatus);
    readingStatus.innerText='not read'
  

    readingStatus.addEventListener('click', ()=>{
        if(readingStatus.innerText==='not read'){
            readingStatus.innerText='read'
        }else{
            readingStatus.innerText='not read'
        }
    })
    })
