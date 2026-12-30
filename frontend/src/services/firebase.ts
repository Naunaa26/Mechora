import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyArZcccOMTkFZvoqLX-tkW0eDxe2eARKA0',
  authDomain: 'mechora-acb18.firebaseapp.com',
  projectId: 'mechora-acb18',
  storageBucket: 'mechora-acb18.firebasestorage.app',
  messagingSenderId: '682141091376',
  appId: '1:682141091376:web:1e7c91b9ea579bfe6a4ff5'
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)