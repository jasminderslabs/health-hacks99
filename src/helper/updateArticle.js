import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../fireabaseConfig";

export const UpdateArticle = async (pID, catID, artID) => {
  try {
    // pID => health-hacks => doc
    // catID => health-hacks => doc(pID) => categories => catID
    // artID => health-hacks => doc(pID) => categories=> doc(catID) =articles => artID
    // console.log(pID, catID, artID);
    const docRef = doc(
      db,
      "health-hacks",
      pID,
      "categories",
      catID,
      "articles",
      artID
    );
    const docData = await getDoc(docRef);
    await updateDoc(docRef, {
      read: true,
    });
  } catch (error) {
    console.log(error);
    if (error.code) {
      alert(error.code.replace(/-/g, " "));
    }
  }
};
