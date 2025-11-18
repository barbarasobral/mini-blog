import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmM-O97UpJ-V9nH64LbnRQ0xtI9l2zcoc",
  authDomain: "miniblog-7974f.firebaseapp.com",
  projectId: "miniblog-7974f",
  storageBucket: "miniblog-7974f.firebasestorage.app",
  messagingSenderId: "417580783926",
  appId: "1:417580783926:web:d63284f654c30c5c5b3b97"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export {db, app};