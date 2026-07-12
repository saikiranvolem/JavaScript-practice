// fetch("https://fakestoreapi.com/products/21")
//   .then((response) => response.json())
//   .then((data) => console.log(data.price))
//   .catch((error) => console.error(error));

async function fetchAPI() {
    try{
        let response = await fetch("https://fakestoreapi.com/products/20")
        let data = await response.json();
        console.log(data);
    }catch (error){
     console.log(error);
    }
}
fetchAPI();