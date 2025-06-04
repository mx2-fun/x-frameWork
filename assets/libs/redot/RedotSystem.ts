import { RedotNode } from "./RedotNode";

export class RedotSystem {
    private root: RedotNode | null;

    public Init(rootName: string): void {
        this.root = new RedotNode(rootName);
    }

    public Find(key: string): RedotNode | null {
        if (!this.root) return null;
        if (key == null || key.length == 0) return null;
        let strArray = key.split("_");
        let curNode = this.root;
        let nodeName = "";
        for (let i = 0; i < strArray.length; i++) {
            nodeName += strArray[i];
            let node = curNode.children.get(nodeName);
            if (node == null) {
                return null;
            }
            curNode = node;
            if (i != strArray.length - 1) {
                nodeName += "_";
            }
        }
        return curNode;
    }

    public Add(key: string): boolean {
        let node = this.Find(key);

        if (node != null) {
            return false;
        }

        let strArray = key.split("_");
        let curNode = this.root;
        if (!curNode)  return false;
        let nodeName = "";
        for (let i = 0; i < strArray.length; i++) {
            nodeName += strArray[i];
            let node = curNode?.children.get(nodeName);
            if (node == null) {
                node = new RedotNode(nodeName);
                curNode?.children.set(nodeName, node);
                node.parent = curNode;
            }
            curNode = node;

            if (i != strArray.length - 1) {
                nodeName += "_";
            }
        }

        return true;
    }

    public Delete(key: string): boolean {
        let node = this.Find(key);

        if (node == null) {
            return true;
        }

        if (node.parent) {
            this._delete(node.parent, node.key);
        }

        return true;
    }

    private _delete(node: RedotNode, key: string): void {
        if (!node) return;

        let children = node.children.get(key);
        if (!children) return;
        children.parent = null;
        node.children.delete(key);
        if (node.redotNum <= 0) {
            if(node.parent)
            this._delete(node.parent, node.key);
        }
    }

    public Clear(): boolean {
        if (!this.root) return false;
        this.root.children.clear();
        this.root = null;
        return true;
    }
}
