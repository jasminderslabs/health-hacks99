import { db } from "../fireabaseConfig";
import {
  collection,
  collectionGroup,
  doc,
  getDoc,
  getDocs,
  query,
} from "firebase/firestore";
import { getImage } from "./getImage";

export const getHealthCards = async () => {
  try {
    const collectionRef = collection(db, "health-hacks");

    const docs = await getDocs(collectionRef);

    const documents = docs.docs.map(async (doc) => {
      const url = await getImage(doc.data().imageSrc);
      return {
        id: doc.id,
        name: doc.data().name,
        url,
      };
    });
    const data = await Promise.all(documents);

    return data;
  } catch (error) {
    console.log(error.code);
  }
};
