export { default as LionIllustration } from "./Lion";
export { default as HouseIllustration } from "./House";
export { default as AppleIllustration } from "./Apple";
export { default as SnakeIllustration } from "./Snake";
export { default as CamelIllustration } from "./Camel";
export { default as HorseIllustration } from "./Horse";
export { default as MapIllustration } from "./Map";
export { default as BearIllustration } from "./Bear";
export { default as TailIllustration } from "./Tail";
export { default as HeadIllustration } from "./Head";
export { default as FlowerIllustration } from "./Flower";
export { default as FishIllustration } from "./Fish";
export { default as TreeIllustration } from "./Tree";
export { default as SoapIllustration } from "./Soap";
export { default as FrogIllustration } from "./Frog";

import LionIllustration from "./Lion";
import HouseIllustration from "./House";
import AppleIllustration from "./Apple";
import SnakeIllustration from "./Snake";
import CamelIllustration from "./Camel";
import HorseIllustration from "./Horse";
import MapIllustration from "./Map";
import BearIllustration from "./Bear";
import TailIllustration from "./Tail";
import HeadIllustration from "./Head";
import FlowerIllustration from "./Flower";
import FishIllustration from "./Fish";
import TreeIllustration from "./Tree";
import SoapIllustration from "./Soap";
import FrogIllustration from "./Frog";

export const WORD_ILLUSTRATIONS: Record<string, React.FC<{ size?: number }>> = {
  Lion: LionIllustration,
  House: HouseIllustration,
  Apple: AppleIllustration,
  Snake: SnakeIllustration,
  Camel: CamelIllustration,
  Horse: HorseIllustration,
  Map: MapIllustration,
  Bear: BearIllustration,
  Tail: TailIllustration,
  Head: HeadIllustration,
  Flower: FlowerIllustration,
  Fish: FishIllustration,
  Tree: TreeIllustration,
  Soap: SoapIllustration,
  Frog: FrogIllustration,
};
