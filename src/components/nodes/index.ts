import TextNode from './TextNode';
import AudioNode from './AudioNode';
import ImageNode from './ImageNode';
import UserInputNode from './UserInputNode';
import AINode from './AINode';
import ConditionNode from './ConditionNode';
import StartNode from './StartNode';

export const NodeTypes = {
  textNode: TextNode,
  audioNode: AudioNode,
  imageNode: ImageNode,
  userInputNode: UserInputNode,
  aiNode: AINode,
  conditionNode: ConditionNode,
  startNode: StartNode,
};