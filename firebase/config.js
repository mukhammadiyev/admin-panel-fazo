import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
const firebaseConfig = {
	apiKey: 'AIzaSyAV12hu9qOY7QDkQd27lTzn00L_q_a4SgM',
	authDomain: 'fazo-shop-main.firebaseapp.com',
	projectId: 'fazo-shop-main',
	storageBucket: 'fazo-shop-main.appspot.com',
	messagingSenderId: '451398070186',
	appId: '1:451398070186:web:0fd9b161efe387357585d3',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
// db
export const db = getFirestore(app)
