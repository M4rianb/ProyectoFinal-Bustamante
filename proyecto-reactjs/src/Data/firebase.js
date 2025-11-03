// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { collection, doc, query, where, getDocs, getDoc, addDoc, getFirestore } from "firebase/firestore";
import products from './products'
const firebaseConfig = {
  apiKey: "AIzaSyDdRuStcHlcPr4iefHN3G_IjMi7smsln8s",
  authDomain: "proyecto-reactjs-c54c9.firebaseapp.com",
  projectId: "proyecto-reactjs-c54c9",
  storageBucket: "proyecto-reactjs-c54c9.firebasestorage.app",
  messagingSenderId: "547173626168",
  appId: "1:547173626168:web:2405463e29e8fbcf8a51cd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)



export async  function getProducts(){

    const productsRef = collection(db, "products");
    const productsSnapshot = await getDocs (productsRef);
    
    //const document0 = productsSnapshot.docs [0];
    //console.log(document0.data(), document0.id)
    //resp.json()

    const documents= productsSnapshot.docs;

    const dataDocs= documents.map(item => {
        return {id: item.id, ...item.data()}
    })

    
    return dataDocs


}

export async function getProductById(idParam){
    const docRef = doc(db, "products", idParam)
    const docSnapshot= await getDoc(docRef)
    const docData = docSnapshot.data();
    docData.id = docSnapshot.id

    return docData;

}

export async function getProductByCateg(categParam){
    const productsRef = collection(db, "products");

    const queryCategory = query(productsRef, where("category", "==", categParam))
    const productsSnapshot = await getDocs (queryCategory);
    
    const documents= productsSnapshot.docs;
    const dataDocs= documents.map(item => {
        return {id: item.id, ...item.data()}
    })

    
    return dataDocs

}

export async function createOrder(orderData) {
    const productsRef = collection(db, "orders")
    const newDoc = await addDoc(productsRef, orderData)
    return newDoc;
}

export async function exportProductsData(){
    const productsRef = collection(db, "products")
    for( let item of products){
        delete item.id;
        const docCreated = await addDoc(productsRef, item)
        console.log("Creado el doc", docCreated.id)

    }
    

}

export default app;