export interface IResourceLoader {
    loadRes(abName: string, resPath: string, onComplete?: (...args: any[]) => void): Promise<any>;
    loadUI(uiPath: string, abName: string, onComplete?: (...args: any[]) => void): Promise<any>;
    loadSpriteFrame(atlas: string, iconName: string, onComplete?: (...args: any[]) => void, ABName?: string): Promise<any>;
    loadAllConfigs(abName: string, dirPath: string, onComplete?: (...args: any[]) => void): Promise<any[]>;
}

