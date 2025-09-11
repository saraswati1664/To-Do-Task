let arr = [];


// button for submit
let submitbtn = document.querySelector('#submit')
submitbtn.addEventListener('click', (event) =>{
    event.preventDefault();
    addElement(); // call function
})

// to add element in array
const addElement = () =>{
    let input = document.querySelector('#input').value;
    if (input === "") return; 
    arr.push(input);  //push new value
    console.log(arr);
    showValue(); //call a function
}


let lists = document.querySelector('#ul-list') // ul list

//print value
const showValue = () =>{
    lists.innerText = '';
    for(let i = 0; i<arr.length;i++){
        const li = document.createElement("li");
        li.innerText = arr[i];
        lists.appendChild(li);
        const btn = document.createElement("button");
        btn.innerText = "x";
        btn.className = "delete-btn";
        li.appendChild(btn)
        btn.addEventListener('click', ()=>{
        arr.splice(i, 1); // i se start kro or 1 item delete kro
        console.log(arr);
        showValue();

        })
    }
}
