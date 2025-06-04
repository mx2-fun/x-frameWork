export class RedotNode {
    public key: string;
    public get redotNum(): number {
        if (!this.children || this.children.size <= 0) {
            return 0;
        }
        return this.children.size;
    }
    public children: Map<string, RedotNode>;
    public parent: RedotNode | null;

    public constructor(key: string) {
        this.key = key;
        this.children = new Map<string, RedotNode>();
        this.parent = null;
    }
}
