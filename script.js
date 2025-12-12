// ===== DOM Elements =====
const apiKeyInput = document.getElementById('apiKey');
const toggleKeyBtn = document.getElementById('toggleKey');
const batchCountInput = document.getElementById('batchCount');
const decreaseBtn = document.getElementById('decreaseCount');
const increaseBtn = document.getElementById('increaseCount');
const voicePromptTextarea = document.getElementById('voicePrompt');
const previewTextTextarea = document.getElementById('previewText');
const promptCharCount = document.getElementById('promptCharCount');
const previewCharCount = document.getElementById('previewCharCount');
const generateBtn = document.getElementById('generateBtn');
const generateBtnText = document.getElementById('generateBtnText');
const clearBtn = document.getElementById('clearBtn');
const resultsContainer = document.getElementById('resultsContainer');
const loadingOverlay = document.getElementById('loadingOverlay');
const loadingText = document.getElementById('loadingText');
const progressFill = document.getElementById('progressFill');
const statusBadge = document.getElementById('statusBadge');
const presetButtons = document.querySelectorAll('.preset-btn');

// ===== Presets Data =====
const presets = {
    suspense: {
        prompt: '讲述悬疑故事的播音员，声音低沉富有磁性，语速时快时慢，营造紧张神秘的氛围。',
        preview: '夜深了，古屋里只有他一人。窗外传来若有若无的脚步声，他屏住呼吸，慢慢地，慢慢地，走向那扇吱呀作响的门……'
    },
    gentle: {
        prompt: '温柔知性的女声，声音甜美柔和，语调平缓舒适，给人以温暖和安心的感觉。',
        preview: '今天的天气真好，阳光洒在窗台上，温暖而明媚。让我们一起享受这美好的时光吧。'
    },
    energetic: {
        prompt: '充满活力的年轻主播，声音明亮有力，语速较快，充满激情和感染力。',
        preview: '大家好！欢迎来到我的直播间！今天我要给大家带来超级精彩的内容，准备好了吗？让我们一起嗨起来！'
    },
    professional: {
        prompt: '专业的纪录片解说员，声音沉稳有力，吐字清晰，节奏适中，给人以权威和信任感。',
        preview: '在广袤的自然界中，每一个生命都在遵循着自己的规律。让我们一起探索这个神奇的世界。'
    }
};

// ===== State =====
let generationHistory = [];

// ===== Initialize =====
function init() {
    loadFromLocalStorage();
    setupEventListeners();
    updateCharCounts();
}

// ===== Local Storage =====
function saveToLocalStorage() {
    const data = {
        apiKey: apiKeyInput.value,
        batchCount: batchCountInput.value,
        voicePrompt: voicePromptTextarea.value,
        previewText: previewTextTextarea.value
    };
    localStorage.setItem('minimax_voice_design', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('minimax_voice_design');
    if (saved) {
        const data = JSON.parse(saved);
        if (data.apiKey) apiKeyInput.value = data.apiKey;
        if (data.batchCount) batchCountInput.value = data.batchCount;
        if (data.voicePrompt) voicePromptTextarea.value = data.voicePrompt;
        if (data.previewText) previewTextTextarea.value = data.previewText;
    }
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Toggle API Key visibility
    toggleKeyBtn.addEventListener('click', () => {
        const type = apiKeyInput.type === 'password' ? 'text' : 'password';
        apiKeyInput.type = type;
    });

    // Batch count controls
    decreaseBtn.addEventListener('click', () => {
        const current = parseInt(batchCountInput.value);
        if (current > 1) {
            batchCountInput.value = current - 1;
            saveToLocalStorage();
        }
    });

    increaseBtn.addEventListener('click', () => {
        const current = parseInt(batchCountInput.value);
        if (current < 10) {
            batchCountInput.value = current + 1;
            saveToLocalStorage();
        }
    });

    batchCountInput.addEventListener('change', () => {
        let value = parseInt(batchCountInput.value);
        if (value < 1) value = 1;
        if (value > 10) value = 10;
        batchCountInput.value = value;
        saveToLocalStorage();
    });

    // Character count updates
    voicePromptTextarea.addEventListener('input', () => {
        updateCharCounts();
        saveToLocalStorage();
    });

    previewTextTextarea.addEventListener('input', () => {
        updateCharCounts();
        saveToLocalStorage();
    });

    // Save API key
    apiKeyInput.addEventListener('input', saveToLocalStorage);

    // Preset buttons
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;
            if (presets[preset]) {
                voicePromptTextarea.value = presets[preset].prompt;
                previewTextTextarea.value = presets[preset].preview;
                updateCharCounts();
                saveToLocalStorage();

                // Visual feedback
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => btn.style.transform = '', 150);
            }
        });
    });

    // Clear button
    clearBtn.addEventListener('click', () => {
        voicePromptTextarea.value = '';
        previewTextTextarea.value = '';
        updateCharCounts();
        saveToLocalStorage();
    });

    // Generate button
    generateBtn.addEventListener('click', handleGenerate);
}

// ===== Update Character Counts =====
function updateCharCounts() {
    const promptLength = voicePromptTextarea.value.length;
    const previewLength = previewTextTextarea.value.length;

    promptCharCount.textContent = `${promptLength} / 500 字符`;
    previewCharCount.textContent = `${previewLength} / 500 字符`;

    // Color coding
    promptCharCount.style.color = promptLength > 500 ? 'var(--error)' : 'var(--text-tertiary)';
    previewCharCount.style.color = previewLength > 500 ? 'var(--error)' : 'var(--text-tertiary)';
}

// ===== Validation =====
function validateInputs() {
    const apiKey = apiKeyInput.value.trim();
    const prompt = voicePromptTextarea.value.trim();
    const previewText = previewTextTextarea.value.trim();

    if (!apiKey) {
        alert('❌ 请输入 API Key');
        apiKeyInput.focus();
        return false;
    }

    if (!prompt) {
        alert('❌ 请输入音色描述');
        voicePromptTextarea.focus();
        return false;
    }

    if (!previewText) {
        alert('❌ 请输入试听文本');
        previewTextTextarea.focus();
        return false;
    }

    if (prompt.length > 500) {
        alert('❌ 音色描述不能超过 500 字符');
        return false;
    }

    if (previewText.length > 500) {
        alert('❌ 试听文本不能超过 500 字符');
        return false;
    }

    return true;
}

// ===== Generate Handler =====
async function handleGenerate() {
    if (!validateInputs()) return;

    const batchCount = parseInt(batchCountInput.value);
    const apiKey = apiKeyInput.value.trim();
    const prompt = voicePromptTextarea.value.trim();
    const previewText = previewTextTextarea.value.trim();

    // Show loading
    showLoading();
    generateBtn.disabled = true;
    updateStatus('生成中', 'warning');

    // Clear empty state if present
    if (resultsContainer.querySelector('.empty-state')) {
        resultsContainer.innerHTML = '';
    }

    try {
        for (let i = 0; i < batchCount; i++) {
            loadingText.textContent = `正在生成音色 ${i + 1}/${batchCount}...`;
            progressFill.style.width = `${((i + 1) / batchCount) * 100}%`;

            const result = await generateVoice(apiKey, prompt, previewText);

            if (result.success) {
                addResultCard(result.data, i + 1);
                generationHistory.push(result.data);
            } else {
                addErrorCard(result.error, i + 1);
            }

            // Small delay between requests
            if (i < batchCount - 1) {
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        }

        updateStatus('就绪', 'success');
    } catch (error) {
        console.error('Generation error:', error);
        alert('❌ 生成过程出错: ' + error.message);
        updateStatus('错误', 'error');
    } finally {
        hideLoading();
        generateBtn.disabled = false;
    }
}

// ===== API Call =====
async function generateVoice(apiKey, prompt, previewText) {
    const url = 'https://api.minimaxi.com/v1/voice_design';

    const payload = {
        prompt: prompt,
        preview_text: previewText
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.base_resp.status_code === 0) {
            return {
                success: true,
                data: {
                    voice_id: data.voice_id,
                    trial_audio: data.trial_audio,
                    prompt: prompt,
                    preview_text: previewText,
                    timestamp: new Date().toISOString()
                }
            };
        } else {
            return {
                success: false,
                error: data.base_resp.status_msg || '未知错误'
            };
        }
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

// ===== Add Result Card =====
function addResultCard(data, index) {
    const card = document.createElement('div');
    card.className = 'result-card';

    const audioBlob = hexToBlob(data.trial_audio);
    const audioUrl = URL.createObjectURL(audioBlob);

    card.innerHTML = `
        <div class="result-header">
            <div>
                <div style="font-weight: 600; margin-bottom: 0.25rem;">音色 #${index}</div>
                <div class="voice-id">${data.voice_id}</div>
            </div>
            <span class="status-success">✓ 成功</span>
        </div>
        <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
            ${data.prompt}
        </div>
        <audio class="result-audio" controls>
            <source src="${audioUrl}" type="audio/mpeg">
            您的浏览器不支持音频播放。
        </audio>
        <div style="margin-top: 0.75rem; display: flex; gap: 0.5rem;">
            <button class="btn btn-secondary" style="flex: 1; padding: 0.5rem; font-size: 0.75rem;" onclick="downloadAudio('${audioUrl}', '${data.voice_id}')">
                📥 下载音频
            </button>
            <button class="btn btn-secondary" style="flex: 1; padding: 0.5rem; font-size: 0.75rem;" onclick="copyVoiceId('${data.voice_id}')">
                📋 复制 ID
            </button>
        </div>
    `;

    resultsContainer.insertBefore(card, resultsContainer.firstChild);
}

// ===== Add Error Card =====
function addErrorCard(error, index) {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.style.borderColor = 'var(--error)';

    card.innerHTML = `
        <div class="result-header">
            <div style="font-weight: 600;">音色 #${index}</div>
            <span style="padding: 0.25rem 0.5rem; background: rgba(239, 68, 68, 0.2); border-radius: 0.375rem; font-size: 0.75rem; color: var(--error);">
                ✗ 失败
            </span>
        </div>
        <div style="font-size: 0.875rem; color: var(--error);">
            ${error}
        </div>
    `;

    resultsContainer.insertBefore(card, resultsContainer.firstChild);
}

// ===== Utility Functions =====
function hexToBlob(hex) {
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < hex.length; i += 2) {
        bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
    }
    return new Blob([bytes], { type: 'audio/mpeg' });
}

function downloadAudio(url, voiceId) {
    const a = document.createElement('a');
    a.href = url;
    a.download = `voice_${voiceId}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function copyVoiceId(voiceId) {
    navigator.clipboard.writeText(voiceId).then(() => {
        alert('✅ Voice ID 已复制到剪贴板');
    }).catch(err => {
        console.error('Copy failed:', err);
    });
}

function showLoading() {
    loadingOverlay.classList.add('active');
    progressFill.style.width = '0%';
}

function hideLoading() {
    loadingOverlay.classList.remove('active');
}

function updateStatus(text, type) {
    const badge = statusBadge.querySelector('span:last-child');
    const dot = statusBadge.querySelector('.status-dot');

    badge.textContent = text;

    statusBadge.style.background = type === 'success' ? 'rgba(16, 185, 129, 0.1)' :
        type === 'warning' ? 'rgba(245, 158, 11, 0.1)' :
            'rgba(239, 68, 68, 0.1)';

    statusBadge.style.borderColor = type === 'success' ? 'rgba(16, 185, 129, 0.3)' :
        type === 'warning' ? 'rgba(245, 158, 11, 0.3)' :
            'rgba(239, 68, 68, 0.3)';

    statusBadge.style.color = type === 'success' ? 'var(--success)' :
        type === 'warning' ? 'var(--warning)' :
            'var(--error)';

    dot.style.background = type === 'success' ? 'var(--success)' :
        type === 'warning' ? 'var(--warning)' :
            'var(--error)';
}

// ===== Init on Load =====
document.addEventListener('DOMContentLoaded', init);

// ===== Batch Mode Elements =====
const modeTabs = document.querySelectorAll('.tab-btn');
const singleMode = document.getElementById('singleMode');
const batchMode = document.getElementById('batchMode');
const csvFileInput = document.getElementById('csvFile');
const uploadZone = document.getElementById('uploadZone');
const selectFileLink = document.getElementById('selectFileLink');
const batchStats = document.getElementById('batchStats');
const totalRowsEl = document.getElementById('totalRows');
const validRowsEl = document.getElementById('validRows');
const processedRowsEl = document.getElementById('processedRows');
const dataPreview = document.getElementById('dataPreview');
const previewTableBody = document.getElementById('previewTableBody');
const batchActions = document.getElementById('batchActions');
const clearBatchBtn = document.getElementById('clearBatchBtn');
const batchGenerateBtn = document.getElementById('batchGenerateBtn');
const exportResultsBtn = document.getElementById('exportResultsBtn');

// ===== Batch Mode State =====
let csvData = [];
let batchResults = [];
let currentMode = 'single';

// ===== Mode Switching =====
modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const mode = tab.dataset.mode;
        switchMode(mode);
    });
});

function switchMode(mode) {
    currentMode = mode;

    // Update tabs
    modeTabs.forEach(tab => {
        if (tab.dataset.mode === mode) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // Update content
    if (mode === 'single') {
        singleMode.classList.add('active');
        singleMode.classList.remove('hidden');
        batchMode.classList.add('hidden');
        batchMode.classList.remove('active');
    } else {
        batchMode.classList.add('active');
        batchMode.classList.remove('hidden');
        singleMode.classList.add('hidden');
        singleMode.classList.remove('active');
    }
}

// ===== CSV File Upload =====
selectFileLink.addEventListener('click', () => {
    csvFileInput.click();
});

uploadZone.addEventListener('click', (e) => {
    if (e.target === uploadZone || e.target.closest('.upload-zone')) {
        csvFileInput.click();
    }
});

csvFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleCSVFile(file);
    }
});

// Drag and drop
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('drag-over');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');

    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
        handleCSVFile(file);
    } else {
        alert('❌ 请上传 CSV 文件');
    }
});

// ===== CSV Processing =====
async function handleCSVFile(file) {
    try {
        const text = await file.text();
        const parsed = parseCSV(text);

        if (parsed.length === 0) {
            alert('❌ CSV 文件为空或格式错误');
            return;
        }

        csvData = parsed;
        displayBatchData();

    } catch (error) {
        alert('❌ CSV 解析失败: ' + error.message);
        console.error(error);
    }
}

function parseCSV(text) {
    const lines = text.trim().split('\n');
    if (lines.length < 2) return [];

    // Parse header
    const headers = lines[0].split(',').map(h => h.trim());

    // Validate headers
    if (!headers.includes('filename') || !headers.includes('prompt') || !headers.includes('preview_text')) {
        throw new Error('CSV 必须包含: filename, prompt, preview_text 列');
    }

    const filenameIdx = headers.indexOf('filename');
    const promptIdx = headers.indexOf('prompt');
    const previewIdx = headers.indexOf('preview_text');

    // Parse rows
    const data = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Simple CSV parsing (note: doesn't handle quotes/commas in values perfectly)
        const values = line.split(',');

        if (values.length >= 3) {
            data.push({
                filename: values[filenameIdx]?.trim() || '',
                prompt: values[promptIdx]?.trim() || '',
                preview_text: values[previewIdx]?.trim() || ''
            });
        }
    }

    return data.filter(row => row.filename && row.prompt && row.preview_text);
}

function displayBatchData() {
    // Show stats
    batchStats.classList.remove('hidden');
    totalRowsEl.textContent = csvData.length;
    validRowsEl.textContent = csvData.length;
    processedRowsEl.textContent = '0';

    // Show preview table
    dataPreview.classList.remove('hidden');
    previewTableBody.innerHTML = '';

    const displayCount = Math.min(csvData.length, 10);
    for (let i = 0; i < displayCount; i++) {
        const row = csvData[i];
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${escapeHtml(row.filename)}</td>
            <td title="${escapeHtml(row.prompt)}">${truncate(row.prompt, 50)}</td>
            <td title="${escapeHtml(row.preview_text)}">${truncate(row.preview_text, 50)}</td>
        `;
        previewTableBody.appendChild(tr);
    }

    if (csvData.length > 10) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="4" style="text-align: center; color: var(--text-tertiary); font-style: italic;">...还有 ${csvData.length - 10} 行</td>`;
        previewTableBody.appendChild(tr);
    }

    // Show actions
    batchActions.classList.remove('hidden');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function truncate(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// ===== Clear Batch Data =====
clearBatchBtn.addEventListener('click', () => {
    csvData = [];
    batchResults = [];
    csvFileInput.value = '';

    batchStats.classList.add('hidden');
    dataPreview.classList.add('hidden');
    batchActions.classList.add('hidden');
    exportResultsBtn.classList.add('hidden');
});

// ===== Batch Generate =====
batchGenerateBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
        alert('❌ 请输入 API Key');
        return;
    }

    if (csvData.length === 0) {
        alert('❌ 请先上传 CSV 文件');
        return;
    }

    await processBatchGeneration(apiKey);
});

async function processBatchGeneration(apiKey) {
    batchResults = [];
    batchGenerateBtn.disabled = true;
    showLoading();
    updateStatus('批量生成中', 'warning');

    // Clear results
    if (resultsContainer.querySelector('.empty-state')) {
        resultsContainer.innerHTML = '';
    }

    // Get batch count (number of times to repeat the CSV)
    const repeatCount = parseInt(batchCountInput.value) || 1;
    const totalTasks = csvData.length * repeatCount;
    let processed = 0;
    let success = 0;
    let failed = 0;

    // Repeat CSV processing based on batchCount
    for (let iteration = 1; iteration <= repeatCount; iteration++) {
        for (let i = 0; i < csvData.length; i++) {
            const task = csvData[i];

            // Create filename with iteration number if repeatCount > 1
            const filename = repeatCount > 1
                ? `${task.filename}_${iteration}`
                : task.filename;

            loadingText.textContent = `正在处理: ${filename} (${processed + 1}/${totalTasks})`;
            progressFill.style.width = `${((processed + 1) / totalTasks) * 100}%`;

            try {
                const result = await generateVoice(apiKey, task.prompt, task.preview_text);

                if (result.success) {
                    // Save with custom filename
                    const audioBlob = hexToBlob(result.data.trial_audio);
                    const audioUrl = URL.createObjectURL(audioBlob);

                    // Download immediately with custom filename
                    downloadAudio(audioUrl, filename);

                    batchResults.push({
                        ...task,
                        filename: filename,
                        iteration: iteration,
                        status: 'success',
                        voice_id: result.data.voice_id,
                        audioUrl: audioUrl
                    });

                    addBatchResultCard(result.data, filename, 'success');
                    success++;
                } else {
                    batchResults.push({
                        ...task,
                        filename: filename,
                        iteration: iteration,
                        status: 'failed',
                        error: result.error
                    });

                    addBatchResultCard({ error: result.error }, filename, 'failed');
                    failed++;
                }
            } catch (error) {
                batchResults.push({
                    ...task,
                    filename: filename,
                    iteration: iteration,
                    status: 'failed',
                    error: error.message
                });

                addBatchResultCard({ error: error.message }, filename, 'failed');
                failed++;
            }

            processed++;
            processedRowsEl.textContent = processed;

            // Delay between requests
            if (processed < totalTasks) {
                await new Promise(resolve => setTimeout(resolve, 800));
            }
        }
    }

    hideLoading();
    batchGenerateBtn.disabled = false;
    updateStatus('就绪', 'success');

    // Show export button
    exportResultsBtn.classList.remove('hidden');

    alert(`✅ 批量生成完成！\n成功: ${success}\n失败: ${failed}\n总计: ${totalTasks} 个任务`);
}

function addBatchResultCard(data, filename, status) {
    const card = document.createElement('div');
    card.className = 'result-card';

    if (status === 'success') {
        card.innerHTML = `
            <div class="result-header">
                <div>
                    <div style="font-weight: 600; margin-bottom: 0.25rem;">${escapeHtml(filename)}</div>
                    <div class="voice-id">${data.voice_id}</div>
                </div>
                <span class="status-success">✓ 成功</span>
            </div>
            <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                ${escapeHtml(data.prompt)}
            </div>
        `;
    } else {
        card.style.borderColor = 'var(--error)';
        card.innerHTML = `
            <div class="result-header">
                <div style="font-weight: 600;">${escapeHtml(filename)}</div>
                <span style="padding: 0.25rem 0.5rem; background: rgba(239, 68, 68, 0.2); border-radius: 0.375rem; font-size: 0.75rem; color: var(--error);">
                    ✗ 失败
                </span>
            </div>
            <div style="font-size: 0.875rem; color: var(--error);">
                ${escapeHtml(data.error)}
            </div>
        `;
    }

    resultsContainer.insertBefore(card, resultsContainer.firstChild);
}

// ===== Export Results =====
exportResultsBtn.addEventListener('click', () => {
    exportResultsCSV();
});

function exportResultsCSV() {
    const headers = ['filename', 'prompt', 'preview_text', 'status', 'voice_id', 'error'];
    const rows = [headers.join(',')];

    batchResults.forEach(result => {
        const row = [
            result.filename,
            `"${result.prompt.replace(/"/g, '""')}"`,
            `"${result.preview_text.replace(/"/g, '""')}"`,
            result.status,
            result.voice_id || '',
            result.error || ''
        ];
        rows.push(row.join(','));
    });

    const csvContent = rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `batch_results_${new Date().getTime()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert('✅ 结果已导出到 CSV 文件');
}
