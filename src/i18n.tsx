import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { RU_GENERATED } from './i18n.ru.generated';
import { RU_GENERATED2 } from './i18n.ru.generated2';
import { ZH_GENERATED } from './i18n.zh.generated';
import { JA_GENERATED } from './i18n.ja.generated';
import { ES_GENERATED } from './i18n.es.generated';
import {
    normalizeLanguagePreference,
    resolveLanguagePreference,
    type AppLanguage,
    type LanguagePreference,
} from './lib/locale';

// ─── Lightweight in-house i18n ────────────────────────────────────────────────
// No external dependency. `t(englishText)` returns the translation for the
// active language (ru / zh / ja / es), falling back to the English source when
// a phrase isn't in the dictionary. `en` returns the English source unchanged.
// Keying the dictionary by the English source string keeps call sites readable
// (`{t('Start Natively')}`) and means untranslated phrases degrade gracefully to
// English instead of showing a raw key.
//
// Scope: key screens only (launcher home, settings menu, AI Providers, Audio,
// General). Abbreviations that read the same in every language — API, AI, STT,
// RAG, URL, JSON, etc. — are intentionally left untranslated.

export type Lang = AppLanguage;

const STORAGE_KEY = 'natively_lang';

// English source string → translation. Each dictionary is a record keyed by the
// English source. The per-language GENERATED file (parallel-agent output) is
// spread first; the hand-authored entries below override any key collision.
// Missing keys in any non-English language silently fall back to the English
// source so the UI stays readable while translations fill in.
const RU: Record<string, string> = {
    ...RU_GENERATED,
    ...RU_GENERATED2,
    // ── Settings sidebar / navigation ──
    'General': 'Основные',
    'AI Providers': 'AI-провайдеры',
    'Skills': 'Навыки',
    'Calendar': 'Календарь',
    'Audio': 'Звук',
    'Keybinds': 'Горячие клавиши',
    'Sync': 'Синхронизация',
    'Intelligence': 'Интеллект',
    'Setup & Help': 'Настройка и помощь',
    'About': 'О программе',
    'Quit Natively': 'Выйти из Natively',
    'Close': 'Закрыть',
    'Settings': 'Настройки',
    'Language': 'Язык',
    'English': 'Английский',
    'Russian': 'Русский',
    'Interface language for Natively': 'Язык интерфейса Natively',

    // ── Launcher (home) ──
    'My Natively': 'Мой Natively',
    'Start Natively': 'Запустить Natively',
    'Detectable': 'Виден при захвате экрана',
    'Undetectable': 'Скрыт от захвата',
    'Today': 'Сегодня',
    'Search or ask anything...': 'Найти или спросить что угодно...',
    'Upcoming features': 'Скоро в приложении',
    'Link your calendar to': 'Подключите календарь, чтобы',
    'see upcoming events': 'видеть предстоящие события',
    'Connect calendar': 'Подключить календарь',

    // ── AI Providers ──
    'Pick a default model and connect the cloud, local, or custom providers you want available.':
        'Выберите модель по умолчанию и подключите нужные облачные, локальные или свои провайдеры.',
    'Active Model': 'Активная модель',
    'Applies to new chats instantly.': 'Применяется к новым чатам сразу.',
    'Cloud Providers': 'Облачные провайдеры',
    'Add API keys to unlock cloud AI models.': 'Добавьте API-ключи, чтобы разблокировать облачные AI-модели.',
    'Save': 'Сохранить',
    'Test Connection': 'Проверить соединение',
    'Fetch Models': 'Загрузить модели',
    'Saved': 'Сохранено',
    'Select model': 'Выберите модель',
    'Select Provider': 'Выберите провайдера',
    'Custom Providers': 'Свои провайдеры',
    'Add Provider': 'Добавить провайдера',
    'API Key': 'API-ключ',
    'Get Key': 'Получить ключ',
    'Saving...': 'Сохранение...',
    'Saved!': 'Сохранено!',
    'Remove API Key': 'Удалить API-ключ',
    'Testing...': 'Проверка...',
    'Connected': 'Подключено',
    'Error': 'Ошибка',
    'Fetching...': 'Загрузка...',
    'Model fetch error:': 'Ошибка загрузки моделей:',
    'Fast Response Mode': 'Режим быстрого ответа',
    'Routes responses through the fastest available provider (Codex fast mode model, Groq, or Natively). Turn off to use your selected model above.':
        'Направляет ответы через самый быстрый доступный провайдер (быстрый режим Codex, Groq или Natively). Выключите, чтобы использовать выбранную выше модель.',
    'Requires Groq, Natively API, or Codex CLI to be configured.':
        'Требуется настроенный Groq, Natively API или Codex CLI.',
    'No models available': 'Нет доступных моделей',
    'Use your ChatGPT Plus/Pro subscription as an AI provider — no API key needed.':
        'Используйте подписку ChatGPT Plus/Pro как AI-провайдера — API-ключ не нужен.',
    'ChatGPT Account': 'Аккаунт ChatGPT',
    'Sign in with ChatGPT': 'Войти через ChatGPT',
    'Local Models (Ollama)': 'Локальные модели (Ollama)',
    'Run open-source models locally.': 'Запускайте модели с открытым кодом локально.',
    'Ollama not detected': 'Ollama не обнаружен',
    'Add your own AI endpoints via cURL.': 'Добавьте свои AI-эндпоинты через cURL.',
    'No custom providers added yet.': 'Свои провайдеры пока не добавлены.',
    'Screen understanding': 'Понимание экрана',
    'Pick how Natively reads what is on your screen. All paths use the vision-capable AI provider directly; OCR is no longer used.':
        'Выберите, как Natively читает содержимое экрана. Все режимы используют vision-модель напрямую; OCR больше не используется.',
    'Vision first': 'Сначала vision',
    'Vision only': 'Только vision',
    'Private vision (local only)': 'Приватный vision (только локально)',
    'Technical interview direct vision': 'Прямой vision для тех. интервью',
    'Cloud provider data scopes': 'Область данных облачных провайдеров',
    'Control what data cloud AI providers can access. Disabled types are handled locally for privacy.':
        'Управляйте доступом облачных провайдеров к данным. Отключённые типы обрабатываются локально ради приватности.',

    // ── Sync (Phone Mirror) ──
    'Enable Phone Mirror': 'Включить зеркалирование телефона',
    'Browser Extension': 'Расширение браузера',
    'Phone Mirror runs on your local network. No traffic leaves this machine.':
        'Зеркалирование телефона работает в локальной сети. Трафик не покидает этот компьютер.',

    // ── Meeting interface (overlay) ──
    'Listening...': 'Слушаю...',
    'Ask anything on screen or conversation, or': 'Спросите что угодно об экране или разговоре, или',
    'for selective screenshot': 'для выборочного скриншота',
    'Screenshot attached': 'Скриншот прикреплён',

    // ── Intelligence ──
    'Long-term memory': 'Долговременная память',
    'Smart features': 'Умные функции',
    'Try it': 'Попробовать',

    // ── Meeting details (notes) ──
    'Summary': 'Резюме',
    'What changed': 'Что изменилось',
    'Decisions': 'Решения',
    'Action Items': 'Задачи',
    'Open Questions': 'Открытые вопросы',
    'Transcript': 'Транскрипт',
    'Risks / Blockers': 'Риски / Блокеры',
    'Follow-up draft': 'Черновик письма',
    'Follow-up Draft': 'Черновик письма',
    'Next Steps': 'Следующие шаги',
    'Coaching': 'Коучинг',
    'Connecting...': 'Подключение...',

    // ── Other settings tabs ──
    'Process Disguise': 'Маскировка процесса',
    'Keyboard shortcuts': 'Горячие клавиши',
    'Visible Calendars': 'Видимые календари',
    'No calendars': 'Нет календарей',
    'Theme': 'Тема',
    'Meeting Interface Style': 'Стиль интерфейса встречи',
    'Disguise Natively as another application to prevent detection during screen sharing.':
        'Маскирует Natively под другое приложение, чтобы избежать обнаружения при демонстрации экрана.',

    // ── About ──
    'About Natively': 'О программе Natively',
    'Designed to be invisible, intelligent, and trusted.': 'Создано быть незаметным, умным и надёжным.',
    "What's New in v2.8": 'Что нового в v2.8',
    'How Natively Works': 'Как работает Natively',
    'Privacy & Data': 'Приватность и данные',
    'Stealth & Control': 'Скрытность и контроль',
    'No Recording': 'Без записи',
    'Community': 'Сообщество',
    'Core Technology': 'Основные технологии',
    'Official Website': 'Официальный сайт',
    'Visit Website': 'Открыть сайт',
    'Telegram Community': 'Сообщество в Telegram',
    'Join Chat': 'Войти в чат',
    'LinkedIn Company Page': 'Страница компании в LinkedIn',
    'Follow Page': 'Подписаться',
    'Creator': 'Автор',
    'Star on GitHub': 'Звезда на GitHub',
    'Love Natively? Support us by starring the repo.': 'Нравится Natively? Поддержите нас звездой репозиторию.',
    'Report an Issue': 'Сообщить о проблеме',
    'Found a bug? Let us know so we can fix it.': 'Нашли баг? Сообщите нам, и мы исправим.',
    'Get in Touch': 'Связаться',
    'Open for professional collaborations and job offers.': 'Открыт для сотрудничества и предложений о работе.',
    'Contact Me': 'Написать мне',
    'Support Development': 'Поддержать разработку',
    'Natively is independent source-available software.': 'Natively — независимое ПО с открытым исходным кодом.',
    'Support Project': 'Поддержать проект',
    'Enter your license key': 'Введите лицензионный ключ',
    'Help & Setup Guide': 'Помощь и настройка',
    'Help Guide': 'Руководство',
    'Want to skip the manual setup?': 'Хотите пропустить ручную настройку?',
    'Hardware & Engine Configurations': 'Оборудование и настройки движка',
    'API Keys & Testing': 'API-ключи и проверка',
    'Specific Provider Setup': 'Настройка конкретных провайдеров',
    'Quick Actions & Hotkeys': 'Быстрые действия и горячие клавиши',
    'Global System Shortcuts': 'Глобальные системные сочетания',
    'Microphone': 'Микрофон',
    'Microphone & Speaker Loopback Selection': 'Выбор микрофона и захвата звука динамиков',
    'Language & Regional Accents': 'Язык и региональные акценты',
    'Settings > Privacy > Microphone': 'Параметры > Конфиденциальность > Микрофон',
    'Natively can capture both what you say and what you hear globally. At the top of the Audio Settings, use the Dropdowns to explicitly select your hardware Input (e.g. your physical microphone) and Output capture (what the speakers play). By default, Natively uses the System Default, so audio routing automatically follows your OS preferences.':
        'Natively может захватывать и то, что вы говорите, и то, что вы слышите. В верхней части настроек звука в выпадающих списках явно выберите аппаратный вход (например, ваш микрофон) и захват вывода (то, что играют динамики). По умолчанию используется «Системный по умолчанию», поэтому маршрутизация звука следует настройкам ОС.',
    "The recommended backend for macOS 13.0+. Uses Apple's modern, highly optimized internal framework for 0-latency loopback speaker capture securely.":
        'Рекомендуемый бэкенд для macOS 13.0+. Использует современный оптимизированный фреймворк Apple для безопасного захвата звука динамиков с нулевой задержкой.',
    'Fallback engine for older hardware. Relies on internal device aggregation to trap output audio. Only use this if SCK repeatedly drops speaker packets.':
        'Запасной движок для старого оборудования. Использует агрегацию устройств для перехвата вывода. Используйте только если SCK постоянно теряет пакеты звука.',
    'Below the provider list, specify the Language you will be speaking (e.g., English). Most importantly, select your specific regional Accent / Region mapping (e.g., en-US vs en-GB vs en-IN) — STT backends use this to greatly improve transcription accuracy based on regional inflections.':
        'Под списком провайдеров укажите язык, на котором будете говорить (например, русский). Важнее всего — выберите конкретный регион/акцент (напр. en-US, en-GB, en-IN): STT-движки используют это, чтобы заметно повысить точность распознавания с учётом региональных особенностей речи.',
    'Required to capture what you say during meetings. Windows prompts the first time you start a meeting.':
        'Нужно для захвата вашей речи во время встреч. Windows запросит доступ при первом запуске встречи.',
    'Natively supports over 8 different Audio engines to transcribe what you hear and say. From the Audio tab in settings, use the overarching dropdown to switch the active engine.':
        'Natively поддерживает более 8 движков распознавания того, что вы слышите и говорите. На вкладке «Звук» переключайте активный движок через основной выпадающий список.',
    'We strongly recommend testing connections before jumping into a live meeting. The system shows successful pings or explicit errors if credits/permissions fail.':
        'Настоятельно рекомендуем проверить соединение перед реальной встречей. Система покажет успешный отклик или явную ошибку, если не хватает кредитов/прав.',

    // ── Audio ──
    'Speech Provider': 'Провайдер распознавания речи',
    'Choose the engine that transcribes audio to text.': 'Выберите движок, который переводит речь в текст.',
    'Privacy-first: runs 100% on your device': 'Приватно: работает на 100% на вашем устройстве',
    'Local Engine Configuration': 'Настройка локального движка',
    'Select the AI models you want to use for Speech-to-Text inference.':
        'Выберите AI-модели для распознавания речи (Speech-to-Text).',
    'Split Audio Channels': 'Разделять аудиоканалы',
    'Use different models for microphone and system audio':
        'Использовать разные модели для микрофона и системного звука',
    'Model Manager': 'Менеджер моделей',
    'Install': 'Установить',
    'Audio Configuration': 'Настройка звука',
    'Manage input and output devices.': 'Управление устройствами ввода и вывода.',
    'Select the primary language being spoken in the meeting.':
        'Выберите основной язык, на котором говорят на встрече.',
    'Test Sound': 'Проверить звук',

    // ── General settings ──
    'General settings': 'Основные настройки',
    'Customize how Natively works for you': 'Настройте Natively под себя',
    'Natively is currently detectable by screen-sharing.': 'Сейчас Natively виден при демонстрации экрана.',
    'Mouse Passthrough': 'Сквозные клики мыши',
    'Overlay stays visible but lets all mouse clicks pass through to the app beneath.':
        'Оверлей остаётся видимым, но все клики мыши проходят сквозь него в приложение под ним.',
    'Open Natively when you log in': 'Открывать Natively при входе в систему',
    'Natively will open automatically when you log in to your computer.':
        'Natively будет открываться автоматически при входе в систему.',
    'Natively will open automatically when you log in to your computer':
        'Natively будет открываться автоматически при входе в систему',
    'When enabled, live assistance works but transcripts, summaries, and history are discarded when the meeting ends':
        'Когда включено, живая помощь работает, но транскрипты, резюме и история удаляются по завершении встречи',
    'Do not save meetings': 'Не сохранять встречи',
    'Verbose debug logging': 'Подробное журналирование',
    'Print detailed audio, STT, and pipeline diagnostics': 'Выводить подробную диагностику звука, STT и пайплайна',
    'Interviewer Transcript': 'Транскрипт интервьюера',
    'Show real-time transcription of the interviewer': 'Показывать транскрипцию интервьюера в реальном времени',
    'Auto Scroll': 'Автопрокрутка',
    'Automatically scroll to the latest message as new responses arrive':
        'Автоматически прокручивать к последнему сообщению при новых ответах',
};

// Chinese — ZH_GENERATED spread first, then hand-authored overrides on any collision.
const ZH: Record<string, string> = {
    ...ZH_GENERATED,
    'Language': '语言',
    'English': '英语',
    'Russian': '俄语',
    'Chinese': '中文',
    'Japanese': '日语',
    'Spanish': '西班牙语',
    'Interface language for Natively': 'Natively 界面语言',
    'Settings': '设置',
    'General': '通用',
    'Close': '关闭',

    // ── Language & regional experience ──
    'Follow system': '跟随系统',
    'Controls menus and buttons only. Speech recognition and AI response languages are configured separately.':
        '仅控制菜单和按钮。语音识别语言和 AI 回复语言需分别设置。',
    'Language for AI suggestions and notes': 'AI 建议和会议笔记使用的语言',
    "Mirrors user's language automatically": '自动跟随用户使用的语言',
    'Select Language': '选择语言',
    'Select Region': '选择地区',
    'Accent / Region': '口音与地区',
    'Region': '地区',
    'Auto Detect': '自动检测',
    'Auto (Detect)': '自动检测',
    'Indonesian': '印度尼西亚语',
    'French': '法语',
    'German': '德语',
    'Italian': '意大利语',
    'Portuguese': '葡萄牙语',
    'Korean': '韩语',
    'Turkish': '土耳其语',
    'Ukrainian': '乌克兰语',
    'Romanian': '罗马尼亚语',
    'Polish': '波兰语',
    'Dutch': '荷兰语',
    'Arabic': '阿拉伯语',
    'Hindi': '印地语',
    'Swedish': '瑞典语',
    'Norwegian': '挪威语',
    'Danish': '丹麦语',
    'Czech': '捷克语',
    'Hungarian': '匈牙利语',
    'Vietnamese': '越南语',
    'Thai': '泰语',
    'Greek': '希腊语',
    'Bulgarian': '保加利亚语',
    'Hebrew': '希伯来语',
    'Malay': '马来语',
    'Finnish': '芬兰语',
    'Chinese (Simplified)': '简体中文',
    'United States': '美国',
    'United Kingdom': '英国',
    'India': '印度',
    'Australia': '澳大利亚',
    'Canada': '加拿大',
    'Auto mode — detected:': '自动模式 — 已检测：',
    'Auto mode — language will be detected from the first few seconds of audio.':
        '自动模式会根据最开始几秒的音频识别语言。',

    // ── Launcher, calendar, and meeting history ──
    'Today': '今天',
    'Yesterday': '昨天',
    'Tomorrow': '明天',
    'Just now': '刚刚',
    'Upcoming': '即将开始',
    'No upcoming events': '暂无即将开始的日程',
    'Nothing scheduled.': '暂无安排。',
    'Your week is clear for now.': '未来一周暂时没有安排。',
    'Calendar Connected': '日历已连接',
    'Calendar linked': '日历已关联',
    'Connect Google': '连接 Google',
    'Get started by connecting a Google account.': '连接 Google 账号即可开始使用。',
    'Refresh upcoming events': '刷新即将开始的日程',
    'Upcoming meetings are synchronized from these calendars': '即将开始的会议将从这些日历同步',
    'next 7 days': '未来 7 天',
    'next 7 days from your primary calendar': '主日历未来 7 天的日程',
    'No calendars': '没有可用日历',
    'No meeting link': '没有会议链接',
    'Join': '加入',
    'meeting': '场会议',
    'meetings': '场会议',
    'Latest': '最新',
    'Beta': '测试版',
    "What's New in 2.8": '2.8 版本新功能',
    'Profile Intelligence': '个人资料智能',
    'Setting up AI memory...': '正在设置 AI 记忆...',
    'Natively works with these easy to remember commands.': '你可以使用这些简单易记的命令操作 Natively。',
    'Supported apps here': '在此查看支持的应用',

    // ── Meeting overlay and assistance ──
    'Answer': '回答',
    'Answer detail': '回答详细程度',
    'Ask a question or click Answer': '输入问题或点击“回答”',
    'Chat': '聊天',
    'Suggestion': '建议',
    'Listening...': '正在聆听...',
    'Screenshot attached': '已附加截图',
    'Selective Screenshot': '区域截图',
    'Take Screenshot': '截取屏幕',
    'Capture Screen & Ask AI': '截取屏幕并询问 AI',
    'Capture Page (Browser)': '捕获网页（浏览器）',
    'Process Screenshots': '处理截图',
    'Copied': '已复制',
    'Copied answer': '已复制回答',
    'Copy to clipboard': '复制到剪贴板',
    'Coaching': '指导建议',
    'Concise': '简洁',
    'Professional': '专业',
    'Friendly': '友好',
    'Fastest': '最快',
    'Most Accurate': '最准确',
    'Warm': '亲切',
    'So how would you optimize the current algorithm?': '你会如何优化当前算法？',
    'Open Questions': '待解决问题',
    'Decisions': '决策',
    'Follow-up Draft': '跟进邮件草稿',
    'confidence': '置信度',

    // ── General settings and overlay appearance ──
    'Mouse Passthrough': '鼠标穿透',
    'Undetectable': '隐身',
    'Detectable': '可见',
    'Fast Response': '快速响应',
    'Transcript': '转录文本',
    'Interview Mode': '面试模式',
    'Profile Mode': '个人资料模式',
    'Show/Hide': '显示/隐藏',
    'Screenshot': '截图',
    'Requires Groq or Natively API key': '需要 Groq 或 Natively API 密钥',
    'Requires Pro license to be active': '需要有效的 Pro 许可证',
    'Overlay stays visible but lets all mouse clicks pass through to the app beneath.':
        '悬浮窗保持可见，但所有鼠标点击都会穿透到下方应用。',
    'Toggle Mouse Passthrough': '切换鼠标穿透',
    'Toggle Visibility': '切换显示/隐藏',
    'Controls the visibility of the in-meeting overlay.': '控制会议中悬浮窗的显示状态。',
    'Interface Opacity': '界面透明度',
    'Hold the slider to preview.': '拖动滑块时可实时预览。',
    'Fully Visible': '完全可见',
    'More Stealth': '更加隐蔽',
    'Default overlay appearance': '默认悬浮窗外观',
    'Liquid glass — Apple-inspired transparent overlay': '液态玻璃 — Apple 风格透明悬浮窗',
    'Modern — polished dark glass with cobalt accents': '现代 — 精致深色玻璃与钴蓝强调色',
    'Natively is currently detectable by screen-sharing.': '屏幕共享目前可以看到 Natively。',
    'Natively is currently undetectable by screen-sharing.': '屏幕共享目前无法看到 Natively。',
    'Select a disguise to be automatically applied when Undetectable mode is on.':
        '选择在隐身模式开启时自动应用的伪装。',
    'Disable Undetectable mode first to change disguise.': '请先关闭隐身模式，再更改伪装。',
    'Window': '窗口',
    'Restore Default': '恢复默认值',
    'Verbose debug logging': '详细调试日志',
    'Skills': '技能',
    'Stealth typing hotkey': '隐形输入快捷键',
    'Stealth typing needs Accessibility access. Grant it in System Settings, then restart Natively.':
        '隐形输入需要辅助功能权限。请在系统设置中授权，然后重新启动 Natively。',
    'Rebind': '重新绑定',
    'is already in use. Click the input to activate, or rebind in Settings.':
        '已被占用。点击输入框启用，或在设置中重新绑定。',

    // ── Audio and speech recognition ──
    'Audio': '音频',
    'Audio Configuration': '音频配置',
    'Audio Capture Issue': '音频捕获问题',
    'Input Device': '输入设备',
    'Output Device': '输出设备',
    'Input Level': '输入音量',
    'Speakers': '扬声器',
    'Default Microphone': '默认麦克风',
    'Default Speakers': '默认扬声器',
    'Whisper Model': 'Whisper 模型',
    'Selected microphone': '所选麦克风',
    'Selected output device': '所选输出设备',
    "couldn't be opened — using": '无法打开 — 正在使用',
    'instead.': '作为替代。',
    'no device': '无设备',
    'Get API Key': '获取 API 密钥',
    'Enter Groq API key': '输入 Groq API 密钥',
    'Enter OpenAI STT API key': '输入 OpenAI STT API 密钥',
    'Enter Deepgram API key': '输入 Deepgram API 密钥',
    'Enter ElevenLabs API key': '输入 ElevenLabs API 密钥',
    'Enter Azure API key': '输入 Azure API 密钥',
    'Enter IBM Watson API key': '输入 IBM Watson API 密钥',
    'Enter Soniox API key': '输入 Soniox API 密钥',
    'This key is separate from your main AI Provider key.': '此密钥与主要 AI 服务提供商密钥相互独立。',
    'Custom Base URL': '自定义基础 URL',
    'OpenAI-compatible Whisper API': '兼容 OpenAI 的 Whisper API',
    'Point at any OpenAI-compatible server (e.g. Speaches). Custom servers use REST only — Realtime WebSocket is skipped. Leave blank for default.':
        '可连接任何兼容 OpenAI 的服务器（例如 Speaches）。自定义服务器仅使用 REST，不使用实时 WebSocket；留空则使用默认地址。',
    'https://api.openai.com (default)': 'https://api.openai.com（默认）',
    'Ultra-fast REST transcription': '超高速 REST 转录',
    'High-accuracy REST transcription': '高精度 REST 转录',
    'Scribe v2 Realtime API': 'Scribe v2 实时 API',
    'Microsoft Cognitive Services STT': 'Microsoft 认知服务语音转文字',
    'IBM Watson cloud STT service': 'IBM Watson 云端语音转文字服务',
    'Managed transcription via Natively backend': '由 Natively 后端托管的转录服务',
    'gRPC streaming via Service Account': '使用服务账号进行 gRPC 流式传输',
    'Service Account JSON': '服务账号 JSON',
    'Required for Google Cloud Speech-to-Text.': 'Google Cloud 语音转文字功能需要此文件。',
    'No file selected': '未选择文件',
    'Select File': '选择文件',
    'Use the ScreenCaptureKit backend. An optimized alternative to CoreAudio if you experience any capture issues.':
        '使用 ScreenCaptureKit 后端。如果 CoreAudio 出现捕获问题，这是经过优化的替代方案。',
    'Open Mic Settings': '打开麦克风设置',
    'Open Screen Settings': '打开屏幕录制设置',
    'Open Natively Settings': '打开 Natively 设置',
    'Open macOS Microphone privacy settings': '打开 macOS 麦克风隐私设置',
    'Open macOS Screen Recording privacy settings': '打开 macOS 屏幕录制隐私设置',
    'Repair Permissions': '修复权限',

    // ── Accounts, providers, and common actions ──
    'Connected': '已连接',
    'Connected as': '当前连接账号：',
    'Disconnect': '断开连接',
    'Disconnecting...': '正在断开连接...',
    'Check': '检查',
    'Checking': '正在检查',
    'Testing...': '正在测试...',
    'Saving...': '正在保存...',
    'Alternative': '备选方案',
    'Unknown': '未知',
    'Remove all': '全部移除',
    'Reset / Cancel': '重置 / 取消',
    'by': '由',
    'in': '于',
    'e.g. eastus': '例如 eastus',
    'e.g. eastus, westeurope, westus2': '例如 eastus、westeurope、westus2',

    // ── Updates and installation ──
    'Update': '更新',
    'Update Available': '有可用更新',
    'Downloading Update...': '正在下载更新...',
    'Finalizing package...': '正在完成安装包...',
    'Please wait while we prepare the update.': '正在准备更新，请稍候。',
    'Includes performance improvements and bug fixes.': '包含性能改进和错误修复。',
    'Up to date': '已是最新版本',
    'Restart & Install': '重新启动并安装',
    'Not Now': '暂不更新',
    'Check your internet connection or download the update manually from GitHub.':
        '请检查网络连接，或从 GitHub 手动下载更新。',
    'The download has started in your browser. Follow these steps to install the update:':
        '浏览器已开始下载。请按照以下步骤安装更新：',
    'Run the downloaded installer (.exe) and follow the prompts. Natively will restart when finished.':
        '运行下载的安装程序（.exe）并按照提示操作。完成后 Natively 将重新启动。',
    'If macOS says "App is damaged"': '如果 macOS 提示“应用已损坏”',
    'Move app to Applications folder, then run:': '将应用移到“应用程序”文件夹，然后运行：',
    'is ready to install.': '已准备好安装。',
    'You are currently using Natively version': '当前使用的 Natively 版本为',

    // ── Code verification ──
    'Verify coding answers': '验证编程答案',
    'Run generated code against test cases and self-correct': '使用测试用例运行生成的代码并自动修正',
};

// Japanese — JA_GENERATED (parallel-agent output) spread first, then hand-authored
// overrides win on any key collision.
const JA: Record<string, string> = {
    ...JA_GENERATED,
    'Language': '言語',
    'English': '英語',
    'Russian': 'ロシア語',
    'Chinese': '中国語',
    'Japanese': '日本語',
    'Spanish': 'スペイン語',
    'Interface language for Natively': 'Natively のインターフェース言語',
    'Settings': '設定',
    'General': '一般',
    'Close': '閉じる',
};

// Spanish — ES_GENERATED spread first, then hand-authored overrides on any collision.
const ES: Record<string, string> = {
    ...ES_GENERATED,
    'Language': 'Idioma',
    'English': 'Inglés',
    'Russian': 'Ruso',
    'Chinese': 'Chino',
    'Japanese': 'Japonés',
    'Spanish': 'Español',
    'Interface language for Natively': 'Idioma de la interfaz de Natively',
    'Settings': 'Ajustes',
    'General': 'General',
    'Close': 'Cerrar',
};

// Per-language dictionary lookup. `en` always returns the source string (no
// dictionary needed). Missing keys in any other language fall through to the
// English source so the UI stays readable while translations are in progress.
const DICT: Record<Exclude<Lang, 'en'>, Record<string, string>> = {
    ru: RU,
    zh: ZH,
    ja: JA,
    es: ES,
};

interface LanguageContextValue {
    lang: Lang;
    preference: LanguagePreference;
    setLang: (l: LanguagePreference) => void;
    t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
    lang: 'en',
    preference: 'system',
    setLang: () => {},
    t: (text: string) => text,
});

function readStoredPreference(): LanguagePreference {
    try {
        return normalizeLanguagePreference(localStorage.getItem(STORAGE_KEY));
    } catch {
        return 'system';
    }
}

function readSystemLocale(): string {
    try {
        return navigator.languages?.[0] || navigator.language || 'en-US';
    } catch {
        return 'en-US';
    }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [preference, setPreferenceState] = useState<LanguagePreference>(readStoredPreference);
    const [systemLocale, setSystemLocale] = useState<string>(readSystemLocale);
    const lang = resolveLanguagePreference(preference, systemLocale);

    const setLang = useCallback((l: LanguagePreference) => {
        setPreferenceState(l);
        try { localStorage.setItem(STORAGE_KEY, l); } catch { /* ignore */ }
    }, []);

    // Keep other windows (settings-popup, overlay) in sync — the `storage` event
    // fires in every OTHER same-partition renderer when one of them writes.
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY) {
                setPreferenceState(normalizeLanguagePreference(e.newValue));
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    // A "follow system" preference stays live when the operating-system language
    // changes while Natively is running.
    useEffect(() => {
        const onLanguageChange = () => setSystemLocale(readSystemLocale());
        window.addEventListener('languagechange', onLanguageChange);
        return () => window.removeEventListener('languagechange', onLanguageChange);
    }, []);

    // Keep accessibility metadata and the Chinese typography hook aligned across
    // every renderer window.
    useEffect(() => {
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
        document.documentElement.dataset.locale = lang;
    }, [lang]);

    const t = useCallback(
        (text: string) => (lang === 'en' ? text : (DICT[lang][text] ?? text)),
        [lang],
    );

    return (
        <LanguageContext.Provider value={{ lang, preference, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export function useLanguage(): LanguageContextValue {
    return useContext(LanguageContext);
}

// Convenience hook: `const t = useT();` then `t('Save')`.
export function useT(): (text: string) => string {
    return useContext(LanguageContext).t;
}
