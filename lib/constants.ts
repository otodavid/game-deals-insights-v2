import { IconType } from "react-icons";
import { FaSteam } from "react-icons/fa6";
import {
  SiEpicgames,
  SiGogdotcom,
  SiHumblebundle,
  SiUbisoft,
} from "react-icons/si";

export const DEFAULT_DEALS_PARAMS = {
  filter: "N4IgLgngDgpiBcBtAjAXQDTmjAcgezAUQCZ0BmVAXyA%3D",
  shops: "61,16,35,37,62",
  country: "CA",
};

export const DEFAULT_SHOPS: Record<number, { name: string; icon: IconType }> = {
  61: {
    name: "Steam",
    icon: FaSteam,
  },
  16: {
    name: "Epic Games",
    icon: SiEpicgames,
  },
  35: {
    name: "GOG",
    icon: SiGogdotcom,
  },
  37: {
    name: "Humble",
    icon: SiHumblebundle,
  },
  62: {
    name: "Ubisoft",
    icon: SiUbisoft,
  },
};

export const getGameStoreLogo = (storeId: number) => {
  const store = DEFAULT_SHOPS[storeId];

  if (!store) {
    console.log("store id not found in default shops");
    return null;
  }

  return store;
};
