// console.log("js connected")

const url = `https://fakestoreapi.com/products`;

const bringData = async () =>{
    const res = await fetch(url);
    const data = await res.json();
    // console.log(data);
    htmldata(data);
    // console.log("helloworld")
}

const data = bringData();

const htmldata = (data) =>{
    const container = document.getElementById('item');
    container.innerHTML="";
    // console.log(data);
    data.forEach(element => {
        const div = document.createElement('div');
        div.className = 'border p-4 rounded-xl'
        div.innerHTML = `
          
        <div><img src=${element.image} alt=""></div>
        <div class="flex flex-col gap-2">
            <div class="flex justify-between">
                <p>${element.category}</p>
                <p>${element.rating.rate}</p>
            </div>
            <p class="text-xl vhJ6Pe font-bold">${element.description}</p>
            <p class="font-bold text-2xl text-blue-500">${element.price}</p>
            <div class="flex justify-between">
                <button class="bg-blue-500 px-4 py-1 text-2xl text-white rounded hover:bg-blue-700">Details</button>
                <button class="bg-green-500 px-4 py-1 text-2xl text-white rounded hover:bg-green-700">Add</button>
            </div>
        </div>
    

        `;

        container.appendChild(div);
    });
    const cart = document.createElement("div");

}

