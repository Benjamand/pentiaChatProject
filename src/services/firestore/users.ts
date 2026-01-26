import firestore from '@react-native-firebase/firestore';

export const usersRef = firestore().collection('users');

export async function createUserProfile(
  uid: string,
  email: string
) {
  const userDoc = usersRef.doc(uid);

  const snapshot = await userDoc.get();
  if (!snapshot.exists) {
    await userDoc.set({
      email,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  }
}