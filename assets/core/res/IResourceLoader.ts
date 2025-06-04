export interface IResourceLoader {
    loadRes(bName: string, resPath: string, callback: Function);
    loadUI(uiPath: string, args?: any, callback?: Function): Promise<void>;
    loadSpriteFrameBySpriteAltas(atlas: string, iconName: string, callback?: Function, ABName?: string): void;
}

