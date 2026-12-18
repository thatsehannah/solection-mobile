export type Condition = "deadstock" | "vnds" | "used";

type SneakerTypeInfo = {
  label: string;
  description: string;
};

export const SNEAKER_TYPES = {
  everyday: {
    label: "everyday",
    description:
      "Sneakers you wear anywhere, like for a quick store run or around the house.",
  },
  outdoor: {
    label: "outdoor",
    description: "Sneakers you wear outside to play, do yard work, etc.",
  },
  athletic: {
    label: "athletic",
    description: "Your gym or running sneakers.",
  },
  beaters: {
    label: "beaters",
    description:
      "The beat-up sneakers that you don't mind beating up some more.",
  },
  comfort: {
    label: "comfort",
    description:
      "Sneakers that you wear strictly because they're comfortable for standing, walking, etc.",
  },
  grails: {
    label: "grails",
    description: "Sneakers you wear on rare or special occassions.",
  },
} as const satisfies Record<string, SneakerTypeInfo>;

export type SneakerType = keyof typeof SNEAKER_TYPES;

export type Sneaker = {
  id: string;
  brand: string;
  model: string;
  colorway: string;
  sku: string;
  size: number;
  condition: Condition;
  type: SneakerType;
  imageUrl: string;
  wearCount: number;
  favorite: boolean;
};
