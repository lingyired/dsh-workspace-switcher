/** Curated line-icon library for Session/Workspace appearance, searchable by English or Chinese keyword. */
import {
  IconAgentPresetOutlineRegular, IconAlarmClockOutlineRegular, IconApiOutlineRegular,
  IconArchiveOutlineRegular, IconBranchOutlineRegular, IconBrowseOutlineRegular,
  IconCheckCircleOutlineRegular, IconChecklistOutlineRegular, IconClockOutlineRegular,
  IconCodeOutlineRegular, IconCopyOutlineRegular, IconCordisPluginOutlineRegular,
  IconCursorOutlineRegular, IconDarkOutlineRegular, IconDataOutlineRegular,
  IconDatabaseOutlineRegular, IconDownloadOutlineRegular, IconEditOutlineRegular,
  IconEnhanceOutlineRegular, IconEyeOutlineRegular, IconFilesDiffOutlineRegular,
  IconFolderOpenOutlineRegular, IconGlobeOutlineRegular,
  IconGoalOutlineRegular, IconHubOutlineRegular, IconInfoOutlineRegular,
  IconInspectOutlineRegular, IconKeyboardOutlineRegular, IconLayersOutlineRegular,
  IconLightOutlineRegular, IconLikeOutlineRegular, IconLinkOutlineRegular,
  IconMailReadOutlineRegular, IconMicrophoneOutlineRegular, IconNewChatOutlineRegular,
  IconPanelLeftOutlineRegular, IconPaperPlaneOutlineRegular, IconPaperclipOutlineRegular,
  IconPauseOutlineRegular, IconPinOutlineRegular, IconPlanOutlineRegular,
  IconPlayOutlineRegular, IconPluginPinwheelOutlineRegular, IconQuestionOutlineRegular,
  IconQueueOutlineRegular, IconRefreshOutlineRegular, IconSaveOutlineRegular,
  IconScreenshotOutlineRegular, IconSearchOutlineRegular, IconSettingsOutlineRegular,
  IconShareOutlineRegular, IconShieldOutlineRegular, IconSkillOutlineRegular,
  IconSlidersTwoOutlineRegular, IconSpeakerOutlineRegular, IconThinkOutlineRegular,
  IconTrashOutlineRegular, IconUploadOutlineRegular, IconUserOutlineRegular,
  IconUsersOutlineRegular, IconWarningOutlineRegular, IconWifiOutlineRegular,
  IconWindowOutlineRegular, IconWorkspaceTreeOutlineRegular,
} from '@deepseek-ai/dsh-client-ui-primitives/client'

import {
  APPEARANCE_ICON_BODIES, APPEARANCE_ICON_KEYWORDS, APPEARANCE_ICON_POPULAR,
} from './icons-data.ts'

/** One pickable icon from the plugin catalog: stored id, SVG body, and search keywords. */
export interface AppearancePluginIcon {
  /** `lucide:<name>` or `brand:<name>`; persisted as `icon:<id>`. */
  readonly id: string
  /** Inline SVG group body rendered inside a 24x24 viewBox. */
  readonly body: string
  /** English label derived from the icon name. */
  readonly label: string
  /** English name plus Chinese and English keywords. */
  readonly keywords: readonly string[]
}

const POPULAR_ORDER = new Map(APPEARANCE_ICON_POPULAR.map((id, index) => [id, index]))

/** The full plugin icon catalog: popular icons first, then alphabetical. */
export const APPEARANCE_PLUGIN_ICONS: readonly AppearancePluginIcon[] = Object.entries(APPEARANCE_ICON_BODIES)
  .map(([id, body]) => ({
    id,
    body,
    label: id.slice(id.indexOf(':') + 1).replaceAll('-', ' '),
    keywords: [id.slice(id.indexOf(':') + 1).replaceAll('-', ' '), ...(APPEARANCE_ICON_KEYWORDS[id] ?? [])],
  }))
  .sort((left, right) => (POPULAR_ORDER.get(left.id) ?? Number.MAX_SAFE_INTEGER)
    - (POPULAR_ORDER.get(right.id) ?? Number.MAX_SAFE_INTEGER)
    || left.id.localeCompare(right.id))

/** One pickable line icon: stable stored key, English label, and search keywords. */
export interface AppearanceIcon {
  /** Component name persisted as `icon:<name>`. */
  readonly name: string
  /** Short English label shown to assistive tech and used in searches. */
  readonly label: string
  /** English and Chinese search keywords. */
  readonly keywords: readonly string[]
  readonly component: (props: { readonly size?: number }) => React.ReactNode
}

/** The line-icon catalog offered by the appearance editor. */
export const APPEARANCE_ICONS: readonly AppearanceIcon[] = [
  { name: 'IconLightOutlineRegular', label: 'idea', keywords: ['idea', 'light', 'tip', '想法', '灵感'], component: IconLightOutlineRegular },
  { name: 'IconLikeOutlineRegular', label: 'like', keywords: ['like', 'heart', '喜欢', '赞'], component: IconLikeOutlineRegular },
  { name: 'IconCheckCircleOutlineRegular', label: 'done', keywords: ['done', 'check', 'complete', '完成', '勾'], component: IconCheckCircleOutlineRegular },
  { name: 'IconChecklistOutlineRegular', label: 'checklist', keywords: ['checklist', 'todo', 'task', '清单', '任务'], component: IconChecklistOutlineRegular },
  { name: 'IconPinOutlineRegular', label: 'pin', keywords: ['pin', 'pinned', '置顶', '图钉'], component: IconPinOutlineRegular },
  { name: 'IconWarningOutlineRegular', label: 'warning', keywords: ['warning', 'bug', 'alert', '警告', '缺陷'], component: IconWarningOutlineRegular },
  { name: 'IconCodeOutlineRegular', label: 'code', keywords: ['code', 'dev', '代码', '开发'], component: IconCodeOutlineRegular },
  { name: 'IconDatabaseOutlineRegular', label: 'database', keywords: ['database', 'data', '数据', '数据库'], component: IconDatabaseOutlineRegular },
  { name: 'IconGlobeOutlineRegular', label: 'globe', keywords: ['globe', 'web', 'network', '网络', '地球'], component: IconGlobeOutlineRegular },
  { name: 'IconShieldOutlineRegular', label: 'security', keywords: ['security', 'shield', '安全', '盾'], component: IconShieldOutlineRegular },
  { name: 'IconGoalOutlineRegular', label: 'goal', keywords: ['goal', 'target', '目标'], component: IconGoalOutlineRegular },
  { name: 'IconClockOutlineRegular', label: 'clock', keywords: ['clock', 'time', '时间', '钟'], component: IconClockOutlineRegular },
  { name: 'IconAlarmClockOutlineRegular', label: 'alarm', keywords: ['alarm', 'reminder', '提醒', '闹钟'], component: IconAlarmClockOutlineRegular },
  { name: 'IconPlanOutlineRegular', label: 'plan', keywords: ['plan', '计划', '规划'], component: IconPlanOutlineRegular },
  { name: 'IconSearchOutlineRegular', label: 'search', keywords: ['search', 'find', '搜索', '查找'], component: IconSearchOutlineRegular },
  { name: 'IconSettingsOutlineRegular', label: 'settings', keywords: ['settings', 'gear', '设置', '配置'], component: IconSettingsOutlineRegular },
  { name: 'IconSlidersTwoOutlineRegular', label: 'tune', keywords: ['sliders', 'tune', '调节', '参数'], component: IconSlidersTwoOutlineRegular },
  { name: 'IconEditOutlineRegular', label: 'edit', keywords: ['edit', 'write', '编辑', '写作'], component: IconEditOutlineRegular },
  { name: 'IconSaveOutlineRegular', label: 'save', keywords: ['save', '保存'], component: IconSaveOutlineRegular },
  { name: 'IconUploadOutlineRegular', label: 'upload', keywords: ['upload', '上传'], component: IconUploadOutlineRegular },
  { name: 'IconDownloadOutlineRegular', label: 'download', keywords: ['download', '下载'], component: IconDownloadOutlineRegular },
  { name: 'IconShareOutlineRegular', label: 'share', keywords: ['share', '分享'], component: IconShareOutlineRegular },
  { name: 'IconLinkOutlineRegular', label: 'link', keywords: ['link', 'url', '链接'], component: IconLinkOutlineRegular },
  { name: 'IconFilesDiffOutlineRegular', label: 'file', keywords: ['file', 'diff', '文件', '变更'], component: IconFilesDiffOutlineRegular },
  { name: 'IconFolderOpenOutlineRegular', label: 'folder', keywords: ['folder', '目录', '文件夹'], component: IconFolderOpenOutlineRegular },
  { name: 'IconWorkspaceTreeOutlineRegular', label: 'workspace', keywords: ['workspace', 'tree', '工作区'], component: IconWorkspaceTreeOutlineRegular },
  { name: 'IconWindowOutlineRegular', label: 'window', keywords: ['window', '窗口'], component: IconWindowOutlineRegular },
  { name: 'IconPanelLeftOutlineRegular', label: 'sidebar', keywords: ['sidebar', 'panel', '侧栏', '面板'], component: IconPanelLeftOutlineRegular },
  { name: 'IconLayersOutlineRegular', label: 'layers', keywords: ['layers', '层级', '图层'], component: IconLayersOutlineRegular },
  { name: 'IconHubOutlineRegular', label: 'hub', keywords: ['hub', 'center', '中心', '枢纽'], component: IconHubOutlineRegular },
  { name: 'IconApiOutlineRegular', label: 'api', keywords: ['api', '接口'], component: IconApiOutlineRegular },
  { name: 'IconBranchOutlineRegular', label: 'branch', keywords: ['branch', 'git', '分支'], component: IconBranchOutlineRegular },
  { name: 'IconPluginPinwheelOutlineRegular', label: 'plugin', keywords: ['plugin', 'extension', '插件', '扩展'], component: IconPluginPinwheelOutlineRegular },
  { name: 'IconCordisPluginOutlineRegular', label: 'cordis', keywords: ['cordis', 'plugin', '插件'], component: IconCordisPluginOutlineRegular },
  { name: 'IconSkillOutlineRegular', label: 'skill', keywords: ['skill', '技能'], component: IconSkillOutlineRegular },
  { name: 'IconAgentPresetOutlineRegular', label: 'agent', keywords: ['agent', 'preset', '智能体', '预设'], component: IconAgentPresetOutlineRegular },
  { name: 'IconUsersOutlineRegular', label: 'team', keywords: ['team', 'users', '团队', '用户组'], component: IconUsersOutlineRegular },
  { name: 'IconUserOutlineRegular', label: 'user', keywords: ['user', 'person', '用户', '人'], component: IconUserOutlineRegular },
  { name: 'IconMicrophoneOutlineRegular', label: 'mic', keywords: ['mic', 'voice', '语音', '麦克风'], component: IconMicrophoneOutlineRegular },
  { name: 'IconSpeakerOutlineRegular', label: 'sound', keywords: ['sound', 'speaker', '声音', '扬声器'], component: IconSpeakerOutlineRegular },
  { name: 'IconPlayOutlineRegular', label: 'play', keywords: ['play', 'run', '播放', '运行'], component: IconPlayOutlineRegular },
  { name: 'IconPauseOutlineRegular', label: 'pause', keywords: ['pause', '暂停'], component: IconPauseOutlineRegular },
  { name: 'IconScreenshotOutlineRegular', label: 'screenshot', keywords: ['screenshot', '截图'], component: IconScreenshotOutlineRegular },
  { name: 'IconMailReadOutlineRegular', label: 'mail', keywords: ['mail', 'email', '邮件'], component: IconMailReadOutlineRegular },
  { name: 'IconPaperclipOutlineRegular', label: 'attach', keywords: ['attach', 'file', '附件'], component: IconPaperclipOutlineRegular },
  { name: 'IconPaperPlaneOutlineRegular', label: 'send', keywords: ['send', 'rocket', 'launch', '发送', '火箭', '发布'], component: IconPaperPlaneOutlineRegular },
  { name: 'IconQuestionOutlineRegular', label: 'question', keywords: ['question', 'help', '问题', '帮助'], component: IconQuestionOutlineRegular },
  { name: 'IconInfoOutlineRegular', label: 'info', keywords: ['info', '信息'], component: IconInfoOutlineRegular },
  { name: 'IconEyeOutlineRegular', label: 'view', keywords: ['view', 'eye', '查看', '眼睛'], component: IconEyeOutlineRegular },
  { name: 'IconCopyOutlineRegular', label: 'copy', keywords: ['copy', '复制'], component: IconCopyOutlineRegular },
  { name: 'IconTrashOutlineRegular', label: 'delete', keywords: ['delete', 'trash', '删除'], component: IconTrashOutlineRegular },
  { name: 'IconArchiveOutlineRegular', label: 'archive', keywords: ['archive', '归档'], component: IconArchiveOutlineRegular },
  { name: 'IconRefreshOutlineRegular', label: 'refresh', keywords: ['refresh', 'reload', '刷新'], component: IconRefreshOutlineRegular },
  { name: 'IconWifiOutlineRegular', label: 'wifi', keywords: ['wifi', 'network', '网络', '无线'], component: IconWifiOutlineRegular },
  { name: 'IconKeyboardOutlineRegular', label: 'keyboard', keywords: ['keyboard', '键盘'], component: IconKeyboardOutlineRegular },
  { name: 'IconCursorOutlineRegular', label: 'cursor', keywords: ['cursor', '光标', '指针'], component: IconCursorOutlineRegular },
  { name: 'IconDarkOutlineRegular', label: 'dark', keywords: ['dark', 'theme', '深色', '主题'], component: IconDarkOutlineRegular },
  { name: 'IconEnhanceOutlineRegular', label: 'enhance', keywords: ['enhance', 'magic', '增强', '魔法'], component: IconEnhanceOutlineRegular },
  { name: 'IconInspectOutlineRegular', label: 'inspect', keywords: ['inspect', '检查', '审查'], component: IconInspectOutlineRegular },
  { name: 'IconQueueOutlineRegular', label: 'queue', keywords: ['queue', '队列'], component: IconQueueOutlineRegular },
  { name: 'IconDataOutlineRegular', label: 'data', keywords: ['data', '数据'], component: IconDataOutlineRegular },
  { name: 'IconBrowseOutlineRegular', label: 'browse', keywords: ['browse', '浏览'], component: IconBrowseOutlineRegular },
  { name: 'IconThinkOutlineRegular', label: 'think', keywords: ['think', 'brain', '思考', '大脑'], component: IconThinkOutlineRegular },
  { name: 'IconNewChatOutlineRegular', label: 'chat', keywords: ['chat', 'message', '会话', '消息'], component: IconNewChatOutlineRegular },
]

/** Preset row tints, matching the plugin palette the picker replaces. */
export const SESSION_COLOR_PRESETS: readonly string[] = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#64748b', '#94a3b8',
]
