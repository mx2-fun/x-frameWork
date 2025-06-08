import { _decorator, Component, Node, cclegacy, approx, EPSILON, StencilManager, UIRenderer, clamp, RenderData, gfx } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 改写2D渲染
 * 新增分层渲染
 */
@ccclass('Batch2DExtension')
export class Batch2DExtension extends Component {

    static ON = true;

    static Lauch() {
        Object.defineProperty(cclegacy.internal.Batcher2D.prototype, "walk", {
            value: function (node: Node, level = 0): void {
                if (!node.activeInHierarchy) {
                    return;
                }
                const children = node.children;
                const uiProps = node._uiProps;
                const render = uiProps.uiComp as UIRenderer;

                // Save opacity
                const parentOpacity = this._pOpacity;
                let opacity = parentOpacity;
                // TODO Always cascade ui property's local opacity before remove it
                const selfOpacity = render && render.color ? render.color.a / 255 : 1;
                this._pOpacity = opacity *= selfOpacity * uiProps.localOpacity;
                // TODO Set opacity to ui property's opacity before remove it
                // @ts-ignore
                uiProps.setOpacity(opacity);
                if (!approx(opacity, 0, EPSILON)) {
                    if (uiProps.colorDirty) {
                        // Cascade color dirty state
                        this._opacityDirty++;
                    }

                    // Render assembler update logic
                    if (render && render.enabledInHierarchy) {
                        render.fillBuffers(this);// for rendering
                    }

                    // Update cascaded opacity to vertex buffer
                    if (this._opacityDirty && render && !render.useVertexOpacity && render.renderData && render.renderData.vertexCount > 0) {
                        // HARD COUPLING
                        Batch2DExtension.updateOpacity(render.renderData, opacity);
                        const buffer = render.renderData.getMeshBuffer();
                        if (buffer) {
                            buffer.setDirty();
                        }
                    }
/**
 * -》修改1:新增分层渲染
 */
                    if( node["layerRender"]) {

                    } else {
                        if (children.length > 0 && !node._static) {
                        for (let i = 0; i < children.length; ++i) {
                            const child = children[i];
                            this.walk(child, level);
                        }
                    }
                    }
// * 修改1源代码
                    // if (children.length > 0 && !node._static) {
                    //     for (let i = 0; i < children.length; ++i) {
                    //         const child = children[i];
                    //         this.walk(child, level);
                    //     }
                    // }

                    if (uiProps.colorDirty) {
                        // Reduce cascaded color dirty state
                        this._opacityDirty--;
                        // Reset color dirty
                        uiProps.colorDirty = false;
                    }
                }
                // Restore opacity
                this._pOpacity = parentOpacity;

                // Post render assembler update logic
                // ATTENTION: Will also reset colorDirty inside postUpdateAssembler
                if (render && render.enabledInHierarchy) {
                    render.postUpdateAssembler(this);
/**
 * -》修改2:render.stencilStage无法引用到
 */
                    if ((render.stencilStage === 2 || render.stencilStage === 6)
                        && (StencilManager.sharedManager!.getMaskStackSize() > 0)) {
                        this.autoMergeBatches(this._currComponent!);
                        this.resetRenderStates();
                        StencilManager.sharedManager!.exitMask();
                    }

// * 修改2源代码
                    // if ((render.stencilStage === Stage.ENTER_LEVEL || render.stencilStage === Stage.ENTER_LEVEL_INVERTED)
                    //     && (StencilManager.sharedManager!.getMaskStackSize() > 0)) {
                    //     this.autoMergeBatches(this._currComponent!);
                    //     this.resetRenderStates();
                    //     StencilManager.sharedManager!.exitMask();
                    // }


                }

                level += 1;


            }
        })
    }

    //无法引用到，只能拷贝过来
    static updateOpacity(renderData: RenderData, opacity: number): void {
        const vfmt = renderData.vertexFormat;
        const vb = renderData.chunk.vb;
        let attr; let format; let stride;
        // Color component offset
        let offset = 0;
        for (let i = 0; i < vfmt.length; ++i) {
            attr = vfmt[i];
            format = gfx.FormatInfos[attr.format];
            if (format.hasAlpha) {
                stride = renderData.floatStride;
                if (format.size / format.count === 1) {
                    const alpha = ~~clamp(Math.round(opacity * 255), 0, 255);
                    // Uint color RGBA8
                    for (let color = offset; color < vb.length; color += stride) {
                        vb[color] = ((vb[color] & 0xffffff00) | alpha) >>> 0;
                    }
                } else if (format.size / format.count === 4) {
                    // RGBA32 color, alpha at position 3
                    for (let alpha = offset + 3; alpha < vb.length; alpha += stride) {
                        vb[alpha] = opacity;
                    }
                }
            }
            offset += format.size >> 2;
        }
    }
}


