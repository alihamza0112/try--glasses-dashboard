import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Shopify Firebase Config
const shopifyConfig = {
  apiKey: process.env.REACT_APP_SHOPIFY_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_SHOPIFY_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_SHOPIFY_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_SHOPIFY_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_SHOPIFY_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_SHOPIFY_FIREBASE_APP_ID
};

// WordPress Firebase Config
const wordpressConfig = {
  apiKey: process.env.REACT_APP_WORDPRESS_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_WORDPRESS_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_WORDPRESS_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_WORDPRESS_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_WORDPRESS_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_WORDPRESS_FIREBASE_APP_ID
};

// Support Widget Firebase Config
const supportWidgetConfig = {
  apiKey: process.env.REACT_APP_SUPPORT_WIDGET_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_SUPPORT_WIDGET_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_SUPPORT_WIDGET_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_SUPPORT_WIDGET_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_SUPPORT_WIDGET_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_SUPPORT_WIDGET_FIREBASE_APP_ID
};

// Initialize Firebase instances
const shopifyApp = initializeApp(shopifyConfig, 'shopify');
const wordpressApp = initializeApp(wordpressConfig, 'wordpress');
const supportWidgetApp = initializeApp(supportWidgetConfig, 'support-widget');

// Initialize Firestore instances
export const shopifyDb = getFirestore(shopifyApp);
export const wordpressDb = getFirestore(wordpressApp);
export const supportWidgetDb = getFirestore(supportWidgetApp);

// Initialize Auth instances
export const shopifyAuth = getAuth(shopifyApp);
export const wordpressAuth = getAuth(wordpressApp);
export const supportWidgetAuth = getAuth(supportWidgetApp); 