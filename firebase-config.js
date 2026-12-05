// Configuração do Firebase do Trust Play
// 1. No console do Firebase, abra Configurações do projeto → Seus apps → App da Web (</>)
// 2. Copie o objeto "firebaseConfig" e substitua os valores abaixo.
// Esses valores não são senhas: quem protege os dados são as regras do Firestore (firestore.rules).
// Enquanto apiKey estiver como "COLE_AQUI", o app roda em modo demonstração (salva só no navegador).

export const firebaseConfig = {
  apiKey: "COLE_AQUI",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
