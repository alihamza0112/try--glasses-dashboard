import { initializeApp, cert, getApps, getApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// Wordpress Firebase Admin
if (!getApps().find(app => app.name === 'wordpress')) {
  const serviceAccount = {
    type: process.env.WORDPRESS_FIREBASE_TYPE || 'service_account',
    project_id: process.env.WORDPRESS_FIREBASE_PROJECT_ID,
    private_key_id: process.env.WORDPRESS_FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.WORDPRESS_FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    client_email: process.env.WORDPRESS_FIREBASE_CLIENT_EMAIL,
    client_id: process.env.WORDPRESS_FIREBASE_CLIENT_ID,
    auth_uri: process.env.WORDPRESS_FIREBASE_AUTH_URI,
    token_uri: process.env.WORDPRESS_FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.WORDPRESS_FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    client_x509_cert_url: process.env.WORDPRESS_FIREBASE_CLIENT_X509_CERT_URL,
    universe_domain: process.env.WORDPRESS_FIREBASE_UNIVERSE_DOMAIN,
  };
  initializeApp({
    credential: cert(serviceAccount),
  }, 'wordpress');
}

export const adminDb = getFirestore(getApp('wordpress'));
export const adminAuth = getAuth(getApp('wordpress'));

// Shopify Firebase Admin
if (!getApps().find(app => app.name === 'shopify')) {
  const shopifyServiceAccount = {
    type: process.env.SHOPIFY_FIREBASE_TYPE || 'service_account',
    project_id: process.env.SHOPIFY_FIREBASE_PROJECT_ID,
    private_key_id: process.env.SHOPIFY_FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.SHOPIFY_FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    client_email: process.env.SHOPIFY_FIREBASE_CLIENT_EMAIL,
    client_id: process.env.SHOPIFY_FIREBASE_CLIENT_ID,
    auth_uri: process.env.SHOPIFY_FIREBASE_AUTH_URI,
    token_uri: process.env.SHOPIFY_FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.SHOPIFY_FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    client_x509_cert_url: process.env.SHOPIFY_FIREBASE_CLIENT_X509_CERT_URL,
    universe_domain: process.env.SHOPIFY_FIREBASE_UNIVERSE_DOMAIN,
  };
  initializeApp({
    credential: cert(shopifyServiceAccount),
  }, 'shopify');
}

export const adminShopifyDb = getFirestore(getApp('shopify'));

// Support Widget Firebase Admin
if (!getApps().find(app => app.name === 'support-widget')) {
  const supportServiceAccount = {
    type: process.env.SUPPORT_FIREBASE_TYPE || 'service_account',
    project_id: process.env.SUPPORT_FIREBASE_PROJECT_ID,
    private_key_id: process.env.SUPPORT_FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.SUPPORT_FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    client_email: process.env.SUPPORT_FIREBASE_CLIENT_EMAIL,
    client_id: process.env.SUPPORT_FIREBASE_CLIENT_ID,
    auth_uri: process.env.SUPPORT_FIREBASE_AUTH_URI,
    token_uri: process.env.SUPPORT_FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.SUPPORT_FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    client_x509_cert_url: process.env.SUPPORT_FIREBASE_CLIENT_X509_CERT_URL,
    universe_domain: process.env.SUPPORT_FIREBASE_UNIVERSE_DOMAIN,
  };
  initializeApp({
    credential: cert(supportServiceAccount),
  }, 'support-widget');
}

export const adminSupportDb = getFirestore(getApp('support-widget')); 