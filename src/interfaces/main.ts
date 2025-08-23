export type NodeType = 'textNode' | 'endCallNode' | 'beginNode';

export type NodeTypeData = {
    [key in NodeType]: {
        prompt: string;
    };
};
