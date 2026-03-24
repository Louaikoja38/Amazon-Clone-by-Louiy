import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";

export const registerUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return userCredential.user;
  } catch (error) {
    throw error; // لنتمكن من إظهار الخطأ في الواجهة
  }
};
