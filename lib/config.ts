import rawConfig from '@/config/app.json'

export interface FieldConfig {
  name: string
  type: 'text' | 'email' | 'number' | 'date' | 'textarea' | 'select'
  label: string
  required?: boolean
  options?: string[]
}

export interface ColumnConfig {
  key: string
  label: string
}

export interface ComponentConfig {
  type: string
  id: string
  title?: string
  dataSource?: string
  fields?: FieldConfig[]
  columns?: ColumnConfig[]
}

export interface PageConfig {
  id: string
  title: string
  components: ComponentConfig[]
}

export interface AppConfig {
  app: { id: string; name: string; language: string }
  pages: PageConfig[]
}

function safeField(f: any): FieldConfig {
  return {
    name: f?.name ?? 'unnamed',
    type: f?.type ?? 'text',
    label: f?.label ?? f?.name ?? 'Field',
    required: f?.required ?? false,
    options: Array.isArray(f?.options) ? f.options : [],
  }
}

function safeComponent(c: any): ComponentConfig {
  return {
    type: c?.type ?? 'unknown',
    id: c?.id ?? Math.random().toString(36).slice(2),
    title: c?.title ?? '',
    dataSource: c?.dataSource ?? '',
    fields: Array.isArray(c?.fields) ? c.fields.map(safeField) : [],
    columns: Array.isArray(c?.columns) ? c.columns : [],
  }
}

function safePage(p: any): PageConfig {
  return {
    id: p?.id ?? 'page',
    title: p?.title ?? 'Untitled',
    components: Array.isArray(p?.components) ? p.components.map(safeComponent) : [],
  }
}

function safeConfig(raw: any): AppConfig {
  return {
    app: {
      id: raw?.app?.id ?? 'app',
      name: raw?.app?.name ?? 'My App',
      language: raw?.app?.language ?? 'en',
    },
    pages: Array.isArray(raw?.pages) ? raw.pages.map(safePage) : [],
  }
}

export const appConfig = safeConfig(rawConfig)
export default appConfig