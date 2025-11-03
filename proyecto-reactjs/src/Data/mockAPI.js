import products from './products'
function getMockAPIData(){
const promiseProducts = new Promise( (resolve) => {
    setTimeout( ()=> {
        console.log("devolviendo datos...")
        resolve(products)
        //reject("Servicio/Base de Datos caída")//
    }, 1000)
    })
    return promiseProducts;
}

 export function getProductById( idRequested) {

    const reqItem = products.find((item) => item.id === Number(idRequested))
    const promiseProduct = new Promise ( (resolve) => {
    setTimeout( ()=> {
        console.log("devolviendo item...", reqItem)
        resolve(reqItem)
        //reject("Servicio/Base de Datos caída")//
    }, 1000)
    
})
return promiseProduct

}

export function getProductByCateg(categRequested){
    const itemFilter=products.filter(item =>
        item.category.toLowerCase() === categRequested.toLowerCase()
    )

    return new Promise ((resolve) =>{
        setTimeout(() => {
            console.log("Productos devueltos...", itemFilter)
            resolve(itemFilter)
        }, 1000)

    })

    
}
export default getMockAPIData;