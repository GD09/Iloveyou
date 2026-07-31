export interface PromiseItem {
  id: number;
  title: string;
  promise: string;
  iconName: string;
}

export const promises: PromiseItem[] = [
  {
    id: 1,
    title: "Always Listen",
    promise: "I promise to always listen to your thoughts, dreams, and worries with an open heart and zero judgment.",
    iconName: "BiHeart"
  },
  {
    id: 2,
    title: "Hold Your Hand",
    promise: "I promise to hold your hand through life's storms and celebrate every single victory by your side.",
    iconName: "BiSun"
  },
  {
    id: 3,
    title: "Never Let Go",
    promise: "I promise that no matter how difficult things get, I will always choose us and work through everything together.",
    iconName: "BiShield"
  },
  {
    id: 4,
    title: "Make You Laugh",
    promise: "I promise to keep making goofy jokes, silly dances, and surprise coffee runs just to see your dimpled smile.",
    iconName: "BiLaugh"
  },
  {
    id: 5,
    title: "Support Your Dreams",
    promise: "I promise to stand firmly behind every dream you chase and remind you of how extraordinary you are.",
    iconName: "BiStar"
  },
  {
    id: 6,
    title: "Love You Unconditionally",
    promise: "I promise to love you for who you are today, who you were yesterday, and the incredible person you will become tomorrow.",
    iconName: "BiCrown"
  }
];
