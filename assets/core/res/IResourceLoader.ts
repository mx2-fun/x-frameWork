export interface IResourceLoader {
    loadRes(abName: string, resPath: string, onComplete?: (...args: any[]) => void, target?: any): Promise<any>;
    loadUI(uiPath: string, abName: string, onComplete?: (...args: any[]) => void, target?: any): Promise<any>;
    loadSpriteFrame(atlas: string, iconName: string, onComplete?: (...args: any[]) => void, ABName?: string, target?: any): Promise<any>;
    loadAllConfigs(abName: string, dirPath: string, onComplete?: (...args: any[]) => void, target?: any): Promise<any[]>;
}

