import { ref } from "vue";
import { defineStore } from "pinia";
import { useRouter } from "vue-router";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../lib/firebase-auth";
import type { User } from "../types";

export const useAuthStore = defineStore("auth", () => {
  const router = useRouter();

  const user = ref<User | null>(null);

  let clearNotes: (() => void) | undefined;

  const init = async () => {
    onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        user.value = {
          id: currentUser.uid,
          email: currentUser.email,
        };
        const { useNotesStore } = await import("./notes");
        const notesStore = useNotesStore();
        clearNotes = notesStore.clearNotes;
        notesStore.init();
        router.push({ name: "notes" });
      } else {
        user.value = null;
        clearNotes?.();
        router.push({ name: "auth", replace: true });
      }
    });
  };

  const registerUser = async (credentials: {
    email: string;
    password: string;
  }) => {
    try {
      await createUserWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password,
      );
    } catch (error) {
      console.error(error);
    }
  };

  const loginUser = async (credentials: {
    email: string;
    password: string;
  }) => {
    try {
      await signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password,
      );
    } catch (error) {
      console.error(error);
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error(error);
    }
  };

  return {
    user,
    init,
    registerUser,
    loginUser,
    logoutUser,
  };
});
