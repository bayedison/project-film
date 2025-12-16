import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword, 
  signOut} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDQMQcq6QpxdiEn83SmTxyQ2o9r3o-AOy0",
  authDomain: "chill-react.firebaseapp.com",
  projectId: "chill-react",
  storageBucket: "chill-react.firebasestorage.app",
  messagingSenderId: "260695665934",
  appId: "1:260695665934:web:b7396c10a15645d2b83b5f"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password)=>{
try {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const user = res.user;
  await addDoc(collection(db, "user"), {
    uid: user.uid,
    name,
    authProvider: "local",
    email,
  });
} catch (error) {
  console.log(error);
  alert(error);
}
}

const login = async (email, password)=>{
  try {
    signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    alert(error);
  }
}

const logout = ()=>{ 
  signOut(auth);
}

export {auth, db, login, signUp, logout};