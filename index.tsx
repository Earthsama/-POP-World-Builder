
import { GoogleGenAI, Modality, Type } from "@google/genai";

document.addEventListener('DOMContentLoaded', () => {

    // --- MAIN APP RENDER ---
    // First, render the entire HTML structure into the #root element.
    const appContainer = document.getElementById('root');
    if (!appContainer) {
        console.error("Fatal Error: #root element not found.");
        return;
    }

    const appHTML = `
        <header class="text-center mb-10">
            <div>
                <h1 class="title-font text-7xl md:text-8xl text-yellow-300 leading-none" style="text-shadow: 4px 4px 0px #c53030, 8px 8px 0px rgba(0,0,0,0.3);">PLAYER ONE PARTY</h1>
                <h2 class="title-font text-4xl md:text-5xl text-gray-200 tracking-widest mt-1">WORLD BUILDER</h2>
            </div>
            <p class="text-sm mt-4 text-gray-400 font-sans">兴趣岛世界构建器 v34-final @EarthSama</p>
        </header>
        <main class="space-y-8">
            <nav class="flex flex-wrap justify-center gap-3">
                <button data-tab="element" class="tab tab-active">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 15l-4 4-1.414-1.414L9 14.586l6.293-6.293a1 1 0 011.414 0L21 12m-5-9l2.293 2.293a1 1 0 010 1.414l-6.586 6.586a1 1 0 01-1.414 0L8 13" /></svg>
                    <span>元素生成器</span>
                </button>
                <button data-tab="scene" class="tab tab-inactive">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1-1m6-3l-2-2m5.5 5.5l-2-2m-3 3l-1-1m-6-3l-2-2" /></svg>
                    <span>场景合成器</span>
                </button>
                 <button data-tab="map" class="tab tab-inactive">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10v-5.5m0 0l6-3m-6 3L3 7" /></svg>
                    <span>地图生成器</span>
                </button>
                <button data-tab="font" class="tab tab-inactive">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    <span>字体工坊</span>
                </button>
                <button data-tab="brand" class="tab tab-inactive">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    <span>品牌融合</span>
                </button>
                <button data-tab="merch" class="tab tab-inactive">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    <span>潮玩工坊</span>
                </button>
            </nav>
            <div>
                <div id="element-panel" class="tab-panel tab-panel-active">
                    <section class="container-box p-6">
                        <div class="flex flex-col sm:flex-row justify-between sm:items-center">
                            <h2 class="section-title section-title-pink">元素描述</h2>
                            <button id="idea-btn-element" class="btn btn-idea bg-yellow-300 text-gray-900 font-bold px-5 py-2 hover:bg-yellow-400">🎲 神来一手</button>
                        </div>
                        <textarea id="element-prompt" class="w-full h-32 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-lg focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition" placeholder="例如：一个可爱的土星形状的收音机... 如果你想让Roro或浪疯兔等角色出现，请直接在描述中使用他们的名字。"></textarea>
                    </section>
                </div>
                <div id="scene-panel" class="tab-panel">
                    <section class="container-box p-6">
                        <div class="flex flex-col sm:flex-row justify-between sm:items-center">
                            <h2 class="section-title section-title-green">场景描述</h2>
                            <button id="idea-btn-scene" class="btn btn-idea bg-yellow-300 text-gray-900 font-bold px-5 py-2 hover:bg-yellow-400">🎲 神来一手</button>
                        </div>
                        <textarea id="scene-prompt" class="w-full h-32 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-lg focus:outline-none focus:ring-4 focus:ring-green-500/50 transition" placeholder="例如：一张桌子上，放着一个复古咖啡杯... 如果你想让Roro或浪疯兔等角色出现，请直接在描述中使用他们的名字。"></textarea>
                    </section>
                </div>
                <div id="map-panel" class="tab-panel">
                    <section class="container-box p-6">
                        <div class="flex flex-col sm:flex-row justify-between sm:items-center">
                            <h2 class="section-title section-title-yellow">地图描述</h2>
                            <button id="idea-btn-map" class="btn btn-idea bg-yellow-300 text-gray-900 font-bold px-5 py-2 hover:bg-yellow-400">🎲 神来一手</button>
                        </div>
                        <textarea id="map-prompt" class="w-full h-32 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-lg focus:outline-none focus:ring-4 focus:ring-yellow-500/50 transition" placeholder="例如：一个由早餐食物组成的群岛，有培根山脉和咖啡河流..."></textarea>
                    </section>
                </div>
                 <div id="font-panel" class="tab-panel">
                    <section class="container-box p-6 space-y-6">
                        <div>
                            <h2 class="section-title section-title-purple">1. 加载字体</h2>
                            <div class="space-y-4">
                                <div>
                                    <label for="font-file-upload" class="block text-sm font-medium text-gray-400 mb-1">本地上传 (.ttf, .otf)</label>
                                    <input type="file" id="font-file-upload" class="w-full text-gray-300" accept=".ttf,.otf">
                                </div>
                                <div class="flex items-center gap-4">
                                    <hr class="flex-grow border-gray-600">
                                    <span class="text-gray-400 font-bold">或</span>
                                    <hr class="flex-grow border-gray-600">
                                </div>
                                <div>
                                    <label for="font-google-name" class="block text-sm font-medium text-gray-400 mb-1">从 Google Fonts 加载 (输入英文名)</label>
                                    <div class="flex gap-2">
                                        <input type="text" id="font-google-name" class="w-full bg-gray-900 border-2 border-gray-600 rounded-lg p-2 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50" placeholder="e.g., Bangers, Ma Shan Zheng">
                                        <button id="font-google-load-btn" class="btn btn-secondary bg-purple-600 text-white font-bold px-5 py-2 hover:bg-purple-500">加载</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                           <h2 class="section-title section-title-purple">2. 输入文字</h2>
                           <textarea id="font-text-input" class="w-full h-24 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-3xl focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition" placeholder="兴趣岛"></textarea>
                        </div>
                        <div>
                            <h2 class="section-title section-title-purple">2.5. 预览文字</h2>
                            <div class="flex flex-col items-center gap-4">
                                <button id="font-preview-btn" class="btn btn-secondary bg-blue-500 text-white font-bold px-6 py-3 hover:bg-blue-400">预览</button>
                                <div id="font-preview-container" class="w-full font-preview-container p-2 rounded-lg hidden">
                                    <img id="font-preview-image" src="" alt="Font Preview" class="max-w-full h-auto mx-auto">
                                </div>
                            </div>
                        </div>
                        <div>
                            <div class="flex flex-col sm:flex-row justify-between sm:items-center">
                                <h2 class="section-title section-title-purple">3. 描述风格</h2>
                                <button id="idea-btn-font" class="btn btn-idea bg-yellow-300 text-gray-900 font-bold px-5 py-2 hover:bg-yellow-400">🎲 神来一手</button>
                            </div>
                           <textarea id="font-prompt" class="w-full h-24 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-lg focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition" placeholder="例如：由融化的奶酪制成，色彩鲜艳，有滴落效果..."></textarea>
                           <div class="mt-4">
                               <label for="font-style-image-upload" class="block text-sm font-medium text-gray-400 mb-1">上传风格参考图 (选填)</label>
                               <input type="file" id="font-style-image-upload" class="w-full text-gray-300" accept="image/*">
                           </div>
                        </div>
                    </section>
                </div>
                <div id="brand-panel" class="tab-panel">
                    <section class="container-box p-6 space-y-6">
                        <div>
                            <h2 class="section-title section-title-green">上传品牌产品图</h2>
                            <input type="file" id="brand-image-upload" class="w-full text-gray-300" accept="image/*">
                        </div>
                        <div>
                           <h2 class="section-title section-title-green">描述如何融合</h2>
                           <textarea id="brand-prompt" class="w-full h-24 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-lg focus:outline-none focus:ring-4 focus:ring-green-500/50 transition" placeholder="例如：让爱豆熊在他闪闪发光的舞台岛上... 如果你想让Roro或浪疯兔等角色出现，请直接在描述中使用他们的名字。"></textarea>
                        </div>
                    </section>
                </div>
                <div id="merch-panel" class="tab-panel">
                    <section class="container-box p-6 space-y-6">
                        <div>
                            <h2 class="section-title section-title-blue">上传创意图</h2>
                            <p class="text-sm text-gray-400 mb-2 -mt-4">你可以上传任何一张满意的图，无论是我们引擎生成的，还是你自己设计的！</p>
                            <input type="file" id="merch-image-upload" class="w-full text-gray-300" accept="image/*">
                        </div>
                        <div>
                           <h2 class="section-title section-title-blue">描述你想要的周边产品</h2>
                           <textarea id="merch-prompt" class="w-full h-24 bg-gray-900 border-2 border-gray-600 rounded-lg p-3 text-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition" placeholder="例如：一个可爱的搪胶盲盒玩具、一个印在白色马克杯上的图案、一件T恤上的印花..."></textarea>
                        </div>
                    </section>
                </div>
            </div>
            <div class="text-center pt-4">
                <button id="generate-btn" class="btn btn-generate bg-red-600 text-white title-font text-5xl px-16 py-5 hover:bg-red-500 disabled:opacity-50">
                    🚀LAUNCH
                </button>
            </div>
            <section id="output-section" class="container-box p-6 min-h-[300px] flex-col justify-center items-center gap-6 hidden">
                <div id="output-container" class="w-full flex justify-center items-center generated-image-container p-4 rounded-lg">
                    <div id="loader" class="loader hidden"></div>
                    <img id="result-image" src="" alt="生成的元素" class="w-full h-full object-contain rounded-lg shadow-2xl hidden">
                </div>
                
                <div id="post-generation-actions" class="w-full flex flex-wrap justify-center items-center gap-4 mt-6 hidden">
                    <button id="story-btn" class="btn btn-secondary bg-purple-600 text-white font-bold px-6 py-3 hover:bg-purple-500">
                        📖 给它写个小故事 ✨
                    </button>
                    <button id="bg-removal-btn" class="btn btn-secondary bg-blue-500 text-white font-bold px-6 py-3 hover:bg-blue-400 hidden">
                        一键抠图 🪄
                    </button>
                     <button id="revert-btn" class="btn btn-secondary bg-yellow-500 text-gray-900 font-bold px-6 py-3 hover:bg-yellow-400 hidden">
                        还原 ↩️
                    </button>
                    <button id="download-btn" class="btn btn-green bg-green-500 text-white font-bold px-6 py-3 hover:bg-green-400 hidden">
                        下载图片 🖼️
                    </button>
                </div>

                <div id="story-container" class="w-full bg-gray-800/50 p-4 rounded-lg border border-gray-600 mt-6 hidden">
                    <h3 class="text-xl font-bold mb-2 text-purple-300 flex items-center gap-2">✦ 它的故事...</h3>
                    <p id="story-text" class="text-gray-200 text-lg whitespace-pre-wrap break-words"></p>
                </div>
                 <div id="prompt-display-container" class="w-full bg-gray-800 p-4 rounded-lg border border-gray-600 mt-6 hidden">
                    <h3 class="text-xl font-bold mb-2 text-yellow-300">引擎生成的最终指令 (Prompt):</h3>
                    <p id="final-prompt" class="text-gray-300 text-sm font-mono whitespace-pre-wrap break-words"></p>
                </div>
            </section>
        </main>
    `;

    const modalHTML = `
        <div id="custom-modal" class="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 hidden">
            <div class="container-box p-8 max-w-sm w-full mx-4 text-center">
                <p id="modal-text" class="text-lg mb-6"></p>
                <button id="modal-close-btn" class="btn btn-generate bg-red-600 text-white font-bold px-8 py-3 hover:bg-red-500">
                    OK
                </button>
            </div>
        </div>
    `;

    appContainer.innerHTML = appHTML + modalHTML;
    
    // --- GEMINI API SETUP ---
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

    // --- DOM ELEMENTS (with TypeScript casting) ---
    const modal = document.getElementById('custom-modal') as HTMLDivElement;
    const modalText = document.getElementById('modal-text') as HTMLParagraphElement;
    const modalCloseBtn = document.getElementById('modal-close-btn') as HTMLButtonElement;
    
    const tabs = document.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.tab-panel');
    let activeTab = 'element'; 

    const generateBtn = document.getElementById('generate-btn') as HTMLButtonElement;
    
    // Idea buttons and prompts
    const ideaBtnElement = document.getElementById('idea-btn-element') as HTMLButtonElement;
    const elementPromptInput = document.getElementById('element-prompt') as HTMLTextAreaElement;
    const ideaBtnScene = document.getElementById('idea-btn-scene') as HTMLButtonElement;
    const scenePromptInput = document.getElementById('scene-prompt') as HTMLTextAreaElement;
    const ideaBtnMap = document.getElementById('idea-btn-map') as HTMLButtonElement;
    const mapPromptInput = document.getElementById('map-prompt') as HTMLTextAreaElement;
    const ideaBtnFont = document.getElementById('idea-btn-font') as HTMLButtonElement;
    
    // Brand panel
    const brandImageUpload = document.getElementById('brand-image-upload') as HTMLInputElement;
    const brandPromptInput = document.getElementById('brand-prompt') as HTMLTextAreaElement;
    
    // Merch panel
    const merchImageUpload = document.getElementById('merch-image-upload') as HTMLInputElement;
    const merchPromptInput = document.getElementById('merch-prompt') as HTMLTextAreaElement;

    // Font panel
    const fontFileUpload = document.getElementById('font-file-upload') as HTMLInputElement;
    const fontGoogleNameInput = document.getElementById('font-google-name') as HTMLInputElement;
    const fontGoogleLoadBtn = document.getElementById('font-google-load-btn') as HTMLButtonElement;
    const fontTextInput = document.getElementById('font-text-input') as HTMLTextAreaElement;
    const fontPrompt = document.getElementById('font-prompt') as HTMLTextAreaElement;
    const fontPreviewBtn = document.getElementById('font-preview-btn') as HTMLButtonElement;
    const fontPreviewContainer = document.getElementById('font-preview-container') as HTMLDivElement;
    const fontPreviewImage = document.getElementById('font-preview-image') as HTMLImageElement;
    const fontStyleImageUpload = document.getElementById('font-style-image-upload') as HTMLInputElement;


    // Output section
    const outputSection = document.getElementById('output-section') as HTMLElement;
    const loader = document.getElementById('loader') as HTMLDivElement;
    const resultImage = document.getElementById('result-image') as HTMLImageElement;
    const promptDisplayContainer = document.getElementById('prompt-display-container') as HTMLDivElement;
    const finalPromptText = document.getElementById('final-prompt') as HTMLParagraphElement;
    const postGenerationActions = document.getElementById('post-generation-actions') as HTMLDivElement;
    const storyBtn = document.getElementById('story-btn') as HTMLButtonElement;
    const storyContainer = document.getElementById('story-container') as HTMLDivElement;
    const storyText = document.getElementById('story-text') as HTMLParagraphElement;
    const bgRemovalBtn = document.getElementById('bg-removal-btn') as HTMLButtonElement;
    const revertBtn = document.getElementById('revert-btn') as HTMLButtonElement;
    const downloadBtn = document.getElementById('download-btn') as HTMLButtonElement;
    
    
    let lastUserInput = '';
    let preRenderedFontImage: { text: string; mimeType: string; data: string } | null = null;
    let originalImageSrc: string | null = null;
    let transparentImageSrc: string | null = null;


    // --- CONSTANTS & CONFIG ---
    const styleReferenceImageUrl = "https://i.imgur.com/b3ddxc6.png";
    const characterReferences = {
        'roro': { name: 'Roro', url: 'https://i.imgur.com/9m8Q4zp.png' },
        '爱豆熊': { name: 'Idol Bear (Grin and Bear It)', url: 'https://i.imgur.com/HdzreX2.png' },
        '奇想怪': { name: 'Creative Butterfly (Art & Creation)', url: 'https://i.imgur.com/CVPsosE.png' },
        '浪疯兔': { name: 'Surfer Bunny (Sports & Outdoor)', url: 'https://i.imgur.com/xROoRdm.png' },
        '治愈象': { name: 'Healing Elephant', url: 'https://i.imgur.com/aUZd0KV.png' },
        '满足鱼': { name: 'Foodie Fish', url: 'https://i.imgur.com/vGEGHq5.png' },
        '站立好玩薯': { name: '站立好玩薯', url: 'https://i.imgur.com/xdYeo0e.png' },
        '飞船好玩薯': { name: '飞船好玩薯', url: 'https://i.imgur.com/ntG5fKE.png' },
        '3D好玩薯': { name: '3D好玩薯', url: 'https://i.imgur.com/uI7aNUF.png' }
    };

    // --- UTILITY FUNCTIONS ---
    /**
     * Parses API errors and returns a user-friendly message.
     * @param error The error object.
     * @returns A string with a user-friendly error message.
     */
    function getFriendlyErrorMessage(error: unknown): string {
        const defaultMessage = "发生了一个意外错误，请稍后重试。";
        if (error instanceof Error) {
            try {
                // The API sometimes wraps errors in a JSON string within the message property.
                const errorObj = JSON.parse(error.message);
                if (errorObj.error && typeof errorObj.error.code !== 'undefined') {
                    const apiMessage = errorObj.error.message || "";
                    const apiCode = errorObj.error.code;
                    const apiStatus = errorObj.error.status || "";

                    // Handle 500 Internal Server Error
                    if (apiCode === 500) {
                        return "服务器发生内部错误。这通常是临时问题，请稍等片刻再试一次。";
                    }

                    // Handle 503 Overloaded error
                    if (apiCode === 503 || apiMessage.includes("model is overloaded")) {
                        return "模型当前负载过高，服务器繁忙。请稍等片刻再试一次。";
                    }

                    // Specifically handle the "User location is not supported" error.
                    if (apiMessage.includes("User location is not supported")) {
                        return "对不起，由于您所在的地区限制，此API服务暂时无法使用。这通常是由于网络代理或VPN设置造成的。请尝试关闭它们或更换网络环境。";
                    }
                    // For other structured API errors, return a meaningful message.
                    if (apiMessage) {
                        return `API返回错误: ${apiMessage}`;
                    }
                    if (apiStatus) {
                        return `API返回错误: ${apiStatus} (Code: ${apiCode})`;
                    }
                    return `发生未知API错误 (Code: ${apiCode})。`;
                }
            } catch (e) {
                // If parsing fails, it's not the JSON error we're looking for.
                // Fall through to return the original error message.
                return error.message || defaultMessage;
            }
        }
        return defaultMessage;
    }

    function showModal(message: string) {
        modalText.textContent = message;
        modal.classList.remove('hidden');
    }

    async function fileToBase64(file: File): Promise<{mimeType: string, data: string}> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                resolve({
                    mimeType: file.type,
                    data: result.split(',')[1]
                });
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    async function imageUrlToBase64(url: string): Promise<{mimeType: string, data: string} | null> {
        try {
            const proxyUrl = 'https://corsproxy.io/?';
            const response = await fetch(`${proxyUrl}${encodeURIComponent(url)}`);
            if (!response.ok) throw new Error(`Failed to fetch image with status: ${response.status}`);
            const blob = await response.blob();
            const reader = new FileReader();
            return new Promise((resolve, reject) => {
                reader.onloadend = () => {
                     const result = reader.result as string;
                     resolve({
                         mimeType: blob.type,
                         data: result.split(',')[1]
                     });
                };
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        } catch (error) {
            console.error("Error converting image to Base64:", error);
            showModal("无法加载风格参考图，请检查网络或稍后再试。");
            return null;
        }
    }

    /**
     * Uses the Gemini API to remove the background from an image.
     * @param base64Data The base64 string of the image (without the data: prefix).
     * @param mimeType The MIME type of the input image.
     * @returns A promise that resolves with the data URL of the transparent PNG.
     */
    async function removeBackgroundWithAI(base64Data: string, mimeType: string): Promise<string> {
        const prompt = `You are a specialized, automated image processing service. Your sole function is to remove the background from an image.

**INPUT:** An image with a solid, plain, pure white (#FFFFFF) background.

**TASK:**
1.  Identify the main subject(s) in the image.
2.  Completely and perfectly remove the solid white background.
3.  The output MUST be a PNG image with a real, transparent alpha channel.

**CRITICAL RULES:**
-   The subject's edges must be clean, smooth, and perfectly anti-aliased. There should be NO white halo, fringe, or artifacts.
-   The subject itself must NOT be altered in any other way (color, shape, etc.).
-   **ABSOLUTELY CRITICAL:** Do NOT simulate transparency by drawing a grey and white checkerboard pattern. This is a common mistake and must be avoided. The background must be genuinely empty (alpha channel).
-   Your response must ONLY be the final image file. Do not respond with text, confirmation, or any other content.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: [{
                parts: [
                    { text: prompt },
                    { inlineData: { mimeType: mimeType, data: base64Data } }
                ]
            }],
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(p => 'inlineData' in p);
        if (imagePart && 'inlineData' in imagePart) {
            return `data:image/png;base64,${imagePart.inlineData.data}`;
        } else {
            console.error("AI background removal response error:", response);
            const textResponse = response.text?.trim();
            if (textResponse) {
                 console.error("AI background removal returned text:", textResponse);
                 throw new Error(`AI抠图失败，模型返回了文本信息: "${textResponse}"`);
            }
            throw new Error("AI抠图失败，模型未返回有效的图片。");
        }
    }
    
    const loadedGoogleFonts = new Set<string>();
    function loadGoogleFont(fontName: string) {
        if (!fontName || loadedGoogleFonts.has(fontName)) {
             if (fontName) fontTextInput.style.fontFamily = `'${fontName}', sans-serif`;
            return;
        }
        const link = document.createElement('link');
        const formattedFontName = fontName.trim().replace(/\s+/g, '+');
        link.href = `https://fonts.googleapis.com/css2?family=${formattedFontName}:wght@400;700&display=swap`;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
        loadedGoogleFonts.add(fontName);
        fontTextInput.style.fontFamily = `'${fontName.trim()}', sans-serif`;
        showModal(`字体 '${fontName}' 已加载并预览！`);
    }

    // --- EVENT LISTENERS ---
    modalCloseBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabEl = tab as HTMLButtonElement;
            const tabName = tabEl.dataset.tab;
            if (tabEl.disabled || !tabName) return;
            
            activeTab = tabName;
            
            tabs.forEach(t => {
                const tEl = t as HTMLButtonElement;
                if (!tEl.disabled) {
                    t.classList.remove('tab-active');
                    t.classList.add('tab-inactive');
                }
            });
            tab.classList.add('tab-active');
            tab.classList.remove('tab-inactive');

            panels.forEach(panel => {
                 (panel as HTMLElement).id === `${tabName}-panel` ? panel.classList.add('tab-panel-active') : panel.classList.remove('tab-panel-active')
            });
            
            storyBtn.style.display = ['element', 'scene', 'map'].includes(tabName) ? 'block' : 'none';
        });
    });
    
    fontGoogleLoadBtn.addEventListener('click', () => {
        const fontName = fontGoogleNameInput.value;
        if (fontName) {
            loadGoogleFont(fontName);
        } else {
            showModal("请输入一个 Google Font 名称。");
        }
    });

    fontPreviewBtn.addEventListener('click', async () => {
        const text = fontTextInput.value.trim();
        const googleFont = fontGoogleNameInput.value.trim();
        const localFontFile = fontFileUpload.files?.[0];

        if (!text) {
            showModal("请输入要预览的文字。");
            return;
        }
        if (!googleFont && !localFontFile) {
            showModal("请先加载或上传一个字体。");
            return;
        }

        fontPreviewImage.src = ''; 
        preRenderedFontImage = null;
        
        let fontName = 'custom-font-preview';
        let isFontReady = false;

        try {
            if (localFontFile) {
                const fontBuffer = await localFontFile.arrayBuffer();
                const fontFace = new FontFace(fontName, fontBuffer);
                await fontFace.load();
                document.fonts.add(fontFace);
                isFontReady = true;
            } else if (googleFont) {
                if (!loadedGoogleFonts.has(googleFont)) {
                   showModal("请先点击'加载'按钮来加载Google字体。");
                   return;
                }
                fontName = googleFont;
                isFontReady = true;
            }

            if (!isFontReady) return;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error("Could not get canvas context");

            const fontSize = 128;
            const padding = 20;
            ctx.font = `${fontSize}px "${fontName}"`;
            
            const metrics = ctx.measureText(text);
            canvas.width = metrics.width + padding * 2;
            const actualHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
            canvas.height = actualHeight + padding * 2;

            // Fill background with white for high contrast
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw text in black
            ctx.font = `${fontSize}px "${fontName}"`;
            ctx.fillStyle = 'black';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, canvas.width / 2, canvas.height / 2);

            const dataUrl = canvas.toDataURL('image/png');
            fontPreviewImage.src = dataUrl;
            fontPreviewContainer.classList.remove('hidden');

            preRenderedFontImage = {
                text: text,
                mimeType: 'image/png',
                data: dataUrl.split(',')[1],
            };

        } catch (error) {
            console.error("Font rendering error:", error);
            showModal(`无法渲染字体: ${(error as Error).message}. 请确保上传的字体文件有效。`);
            preRenderedFontImage = null;
        }
    });


    async function generateIdea(button: HTMLButtonElement, input: HTMLTextAreaElement, prompt: string) {
        button.disabled = true;
        button.innerHTML = `<div class="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto"></div>`;
        input.placeholder = "AI 正在想一个绝妙的点子...";
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ parts: [{ text: prompt }] }],
                config: { maxOutputTokens: 2048 }
            });
            input.value = response.text.trim();
        } catch (error) {
            console.error("Error generating idea:", error);
            showModal(`生成灵感时出错: ${getFriendlyErrorMessage(error)}`);
        } finally {
            button.disabled = false;
            button.innerHTML = "🎲 神来一手";
        }
    }
    
    ideaBtnElement.addEventListener('click', () => generateIdea(ideaBtnElement, elementPromptInput, "你是一位名叫“兴趣岛”的IP品牌创意总监。我们的风格是充满活力的70年代复古卡通贴纸美学。请为这个世界想出一个可爱、独立的视觉元素。要简短，富有创意。例如：“一个冒着热气的复古咖啡杯”或“一颗闪亮的卡通星星”。请只返回这个元素的中文描述，不要任何多余的文字。"));
    ideaBtnScene.addEventListener('click', () => generateIdea(ideaBtnScene, scenePromptInput, "你是一位名叫“兴趣岛”的IP品牌创意总监。我们的风格是充满活力的70年代复古卡通贴纸美学。请为这个世界想出一个可爱、异想天开的场景。要简短，富有创意。例如：“一个漂浮在太空中的巨大汉堡星球”或“一群快乐的蘑菇在月光下开派对”。请只返回这个场景的中文描述，不要任何多余的文字。"));
    ideaBtnMap.addEventListener('click', () => generateIdea(ideaBtnMap, mapPromptInput, "你是一位名叫“兴趣岛”的IP品牌创意总监。我们的风格是充满活力的70年代复古卡通贴纸美学。请为这个世界想出一个可爱、异想天开的群岛地图概念。要简短，富有创意。例如：“一个由各种文具组成的群岛”或“一个漂浮在云端的音乐主题群岛”。请只返回这个地图概念的中文描述，不要任何多余的文字。"));
    ideaBtnFont.addEventListener('click', () => generateIdea(ideaBtnFont, fontPrompt, "You are an expert art director specializing in creative typography for the 'Interest Archipelago' IP, which has a vibrant 1970s retro cartoon sticker aesthetic. Generate a single, concise, and imaginative style description for text. The description should be evocative and focus on materials, textures, and themes. Examples: 'Made of glowing, molten lava with cartoon bubbles', 'Carved from a sparkling crystal with rainbow refractions', 'Like fuzzy, colorful monster fur'. Please return only the Chinese description of the style, with no extra text."));

    storyBtn.addEventListener('click', async () => {
        storyBtn.disabled = true;
        storyBtn.innerHTML = `<div class="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto"></div>`;
        storyContainer.classList.remove('hidden');
        storyText.textContent = "AI 正在为它构思一个动人的故事...";
        const userPrompt = `你是一位名叫“兴趣岛”的IP品牌创意总监。我们的风格是充满活力的70年代复古卡通贴纸美学，世界观温暖而富有想象力。请根据以下概念：“${lastUserInput}”，为它写一个不超过100字的、动人的、符合我们IP世界观的小故事。故事应该像小红书上普通人的分享一样，源于一份单纯的热爱。请只返回这个故事的中文内容，不要任何多余的文字。`;
        
        try {
             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ parts: [{ text: userPrompt }] }],
                config: { maxOutputTokens: 400 }
            });
            storyText.textContent = response.text.trim();
        } catch(e) {
            console.error("Error generating story:", e);
            storyText.textContent = `生成故事时出错: ${getFriendlyErrorMessage(e)}`;
        } finally {
            storyBtn.disabled = false;
            storyBtn.innerHTML = "📖 给它写个新故事 ✨";
        }
    });

    downloadBtn.addEventListener('click', () => {
        if (!resultImage.src || !resultImage.src.startsWith('data:')) {
            showModal("没有可下载的图片。");
            return;
        }
        const link = document.createElement('a');
        const fileName = (lastUserInput.substring(0, 20) || 'generated-element').replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const isTransparent = resultImage.src === transparentImageSrc;
        const extension = isTransparent ? '_transparent.png' : '.png';
        link.download = `${fileName}${extension}`;
        link.href = resultImage.src;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    bgRemovalBtn.addEventListener('click', async () => {
        if (!originalImageSrc) return;

        if (transparentImageSrc) {
            resultImage.src = transparentImageSrc;
            bgRemovalBtn.classList.add('hidden');
            revertBtn.classList.remove('hidden');
            return;
        }

        bgRemovalBtn.disabled = true;
        bgRemovalBtn.innerHTML = `<div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2"></div> 抠图中...`;
        downloadBtn.disabled = true;

        try {
            const [header, data] = originalImageSrc.split(',');
            const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
            
            const transparentSrc = await removeBackgroundWithAI(data, mimeType);
            transparentImageSrc = transparentSrc;
            resultImage.src = transparentImageSrc;

            bgRemovalBtn.classList.add('hidden');
            revertBtn.classList.remove('hidden');
        } catch (error) {
            console.error("Error during AI background removal:", error);
            showModal(`AI 抠图时发生错误: ${getFriendlyErrorMessage(error)}`);
        } finally {
            bgRemovalBtn.disabled = false;
            bgRemovalBtn.innerHTML = '一键抠图 🪄';
            downloadBtn.disabled = false;
        }
    });

    revertBtn.addEventListener('click', () => {
        if (!originalImageSrc) return;
        resultImage.src = originalImageSrc;
        revertBtn.classList.add('hidden');
        bgRemovalBtn.classList.remove('hidden');
    });

    generateBtn.addEventListener('click', async () => {
        let basePrompt = '';
        let userInput = '';
        const parts: any[] = [];
        
        const resetUI = () => {
            loader.classList.add('hidden');
            generateBtn.disabled = false;
            generateBtn.innerHTML = `🚀LAUNCH`;
            tabs.forEach(t => (t as HTMLButtonElement).disabled = false);
        };
        
        outputSection.classList.remove('hidden');
        loader.classList.remove('hidden');
        resultImage.classList.add('hidden');
        promptDisplayContainer.classList.add('hidden');
        postGenerationActions.classList.add('hidden');
        storyContainer.classList.add('hidden');
        bgRemovalBtn.classList.add('hidden');
        revertBtn.classList.add('hidden');
        downloadBtn.classList.add('hidden');
        generateBtn.disabled = true;
        generateBtn.textContent = "OH! WAIT...";
        tabs.forEach(t => (t as HTMLButtonElement).disabled = true);

        const styleImage = await imageUrlToBase64(styleReferenceImageUrl);
        if (['element', 'scene', 'brand', 'map', 'font'].includes(activeTab) && !styleImage) {
            resetUI();
            return;
        }

        const whiteBgInstruction = `
**CRITICAL REQUIREMENT:** The final image MUST have a solid, plain, pure white background (#FFFFFF). 
Do not add any shadows or gradients to the background. This is crucial for the next processing step.`;

        if (activeTab === 'element' || activeTab === 'scene') {
            if (styleImage) parts.push({ inlineData: styleImage });

            let promptSource: HTMLTextAreaElement;
            if (activeTab === 'element') promptSource = elementPromptInput;
            else promptSource = scenePromptInput;

            userInput = promptSource.value.trim();
            if (!userInput) {
                showModal('请输入描述！');
                resetUI();
                return;
            }

            if (activeTab === 'element') {
                basePrompt = `Using the provided image ONLY as a strict style reference for the 1970s retro cartoon sticker aesthetic (bold outlines, flat saturated colors, halftone dots, slightly grainy texture, no white borders), create a NEW, single, isolated element illustrating '${userInput}'. ${whiteBgInstruction}`;
            } else { // scene
                basePrompt = `Using the provided image ONLY as a strict style reference for the 1970s retro cartoon sticker aesthetic (bold outlines, flat saturated colors, halftone dots, slightly grainy texture, no white borders), create a NEW, complete scene illustrating '${userInput}'. ${whiteBgInstruction}`;
            }
        } else if (activeTab === 'map') {
             if (styleImage) parts.push({ inlineData: styleImage });
             userInput = mapPromptInput.value.trim();
             if (!userInput) {
                showModal('请输入描述！');
                resetUI();
                return;
            }
             basePrompt = `Using the provided image ONLY as a strict style reference for the 1970s retro cartoon sticker aesthetic (bold outlines, flat saturated colors, halftone dots, slightly grainy texture), create a NEW, cute, and imaginative cartoon archipelago map based on the following theme: '${userInput}'. The map should look like a fun, illustrated world map, a theme park map, or a children's treasure map. Include whimsical details related to the theme. ${whiteBgInstruction}`;
        } else if (activeTab === 'font') {
            const style = fontPrompt.value.trim();
            const fontStyleFile = fontStyleImageUpload.files?.[0];

            if (!preRenderedFontImage) {
                showModal("请先预览文字，然后再生成艺术字！");
                resetUI();
                return;
            }
            if (!style) {
                showModal("请输入风格描述！");
                resetUI();
                return;
            }
            
            const text = preRenderedFontImage.text;
            userInput = `${text} (${style})`;

            if (styleImage) parts.push({ inlineData: styleImage });
            parts.push({ inlineData: { mimeType: preRenderedFontImage.mimeType, data: preRenderedFontImage.data } });

            let fontStyleImageData = null;
            if (fontStyleFile) {
                fontStyleImageData = await fileToBase64(fontStyleFile);
                parts.push({ inlineData: fontStyleImageData });
            }

            if (fontStyleImageData) {
                 basePrompt = `You are an expert style transfer artist. Your task is to replicate the artistic style of a provided image onto a specific text shape. You are given multiple inputs:
1.  **[PRIMARY] A User-Provided Style Image:** This is your main reference for color, texture, material, and overall artistic feel. You must imitate this style as closely as possible.
2.  A **Text Mask Image** (black text on a white background): This provides the exact, non-negotiable letterforms.
3.  A **Style Description**: '${style}'. Use this for additional guidance and context.
4.  An optional overall IP Style Reference image (ignore if it contradicts the User-Provided Style Image).

**Your critical task:**
-   **Analyze** the black letter shapes in the **Text Mask Image**.
-   **Completely redraw** these exact letter shapes, applying the artistic style from the **User-Provided Style Image**.
-   The final artwork should look as if the text was created by the same artist who made the **User-Provided Style Image**.
-   Use the **Style Description** ('${style}') to resolve any ambiguities.
-   **DO NOT** include the original black text or the white background from the Text Mask Image in your final output. You are only using it as a shape guide.

The final image should feature ONLY the newly stylized text.
${whiteBgInstruction}`;

            } else {
                 basePrompt = `You are an expert illustrator for the 'Interest Archipelago' IP. Your task is to create a piece of stylized typography. You are given three inputs:
1. A **Style Reference Image** that defines the overall 1970s retro cartoon sticker aesthetic (bold outlines, vibrant colors, etc.).
2. A **Text Mask Image** (black text on a white background) that provides the exact, non-negotiable letterforms.
3. A **Style Description**: '${style}'.

**Your task:**
- **Analyze** the black letter shapes in the **Text Mask Image**.
- **Completely redraw** these exact shapes, transforming them according to the **Style Description** ('${style}').
- The final artwork's aesthetic (colors, textures, outlines) MUST perfectly match the **Style Reference Image**.
- **DO NOT** include the original black text or the white background from the Text Mask Image in your final output. You are only using it as a shape guide.

The final image should feature ONLY the newly stylized text.
${whiteBgInstruction}`;
            }

        } else if (activeTab === 'brand') {
            if (styleImage) parts.push({ inlineData: styleImage });
            userInput = brandPromptInput.value.trim();
            const brandImageFile = brandImageUpload.files?.[0];
            if (!brandImageFile || !userInput) {
                showModal('请上传品牌产品图并填写融合描述！');
                resetUI();
                return;
            }
            const brandImageData = await fileToBase64(brandImageFile);
            parts.push({ inlineData: brandImageData });
            basePrompt = `You are an expert illustrator for the 'Interest Archipelago' IP. Your task is to integrate a real-world product into this IP's unique art style. You are given two images: [IMAGE_1] is the strict style reference. [IMAGE_2] is the product to be integrated. Your task is to first, redraw [IMAGE_2] in the exact art style of [IMAGE_1]. Then, place this newly drawn product into a scene described as follows: '${userInput}'. The entire final image must perfectly match the art style of [IMAGE_1]. The background of the scene must be a solid, plain, pure white background (#FFFFFF).`;
        } else if (activeTab === 'merch') {
            userInput = merchPromptInput.value.trim();
            const merchImageFile = merchImageUpload.files?.[0];
            if (!merchImageFile || !userInput) {
                showModal('请上传创意图并描述周边产品！');
                resetUI();
                return;
            }
            const merchImageData = await fileToBase64(merchImageFile);
            parts.push({ inlineData: merchImageData });
            basePrompt = `You are a professional 3D product visualization artist. Your task is to take the provided 2D cartoon illustration and turn it into a photorealistic product mockup. The product is a '${userInput}'. The final image should be a high-quality product photograph, showcasing the product on a clean, minimalist, solid plain white studio background (#FFFFFF). Use soft lighting and realistic shadows.`
        }

        lastUserInput = userInput;

        if (activeTab !== 'merch') {
            let detectedCharacters = [];
            for (const key in characterReferences) {
                const names = [key, characterReferences[key].name.split(' (')[0]];
                for (const name of names) {
                    const regex = new RegExp(name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
                    if (regex.test(userInput)) {
                        if (!detectedCharacters.some(c => c.name === characterReferences[key].name)) {
                           detectedCharacters.push(characterReferences[key]);
                        }
                    }
                }
            }
            for (const char of detectedCharacters) {
                const charImage = await imageUrlToBase64(char.url);
                if (charImage) {
                    parts.push({ inlineData: charImage });
                    basePrompt += ` The character '${char.name}' MUST be replicated with 100% accuracy from its provided reference image.`;
                } else {
                    showModal(`无法加载角色 '${char.name}' 的参考图，生成将继续，但该角色可能不准确。`);
                }
            }
        }
        
        const finalInstruction = `**VERY IMPORTANT: Your task is to generate an image. Do NOT reply with text. Only output the final image.**\n\n${basePrompt}`;
        parts.unshift({ text: finalInstruction });
        finalPromptText.textContent = finalInstruction;
        
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image-preview',
                contents: [{ parts: parts }],
            });

            const imagePart = response.candidates?.[0]?.content?.parts?.find(p => 'inlineData' in p);
            
            if (imagePart && 'inlineData' in imagePart) {
                const base64Data = imagePart.inlineData.data;
                const mimeType = imagePart.inlineData.mimeType || 'image/jpeg';
                
                originalImageSrc = `data:${mimeType};base64,${base64Data}`;
                transparentImageSrc = null;

                resultImage.src = originalImageSrc;
                resultImage.classList.remove('hidden');
                promptDisplayContainer.classList.remove('hidden');
                postGenerationActions.classList.remove('hidden');
                downloadBtn.classList.remove('hidden');
                revertBtn.classList.add('hidden');

                const tabsForBgRemoval = ['element', 'scene', 'map', 'font'];
                if (tabsForBgRemoval.includes(activeTab)) {
                    bgRemovalBtn.classList.remove('hidden');
                } else {
                    bgRemovalBtn.classList.add('hidden');
                }

            } else {
                console.error("Unexpected API response structure:", response);
                 if(response.candidates?.[0]?.finishReason === "SAFETY") {
                    showModal("图片生成失败，因为内容可能违反了安全策略。请尝试修改你的描述。");
                } else {
                    const textResponse = response.text;
                    console.warn(`Model returned text instead of image. Response: "${textResponse}"`);
                    showModal("无法生成图片。模型可能无法理解您的请求，或者请求因其他原因被拒绝。请尝试修改您的描述。");
                }
            }
        } catch (error) {
            console.error("Error generating image:", error);
            showModal(`生成图片时出错: ${getFriendlyErrorMessage(error)}`);
        } finally {
            resetUI();
        }
    });
});
