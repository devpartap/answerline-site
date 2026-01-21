
export interface DisplayQuestion {
    label: string;
    message: string;
}

export interface UIConfig {
    appName?: string;
    avatars?: string[];
    titleText?: string;
    titleTextEmo?: string;
    displayQuestions?: DisplayQuestion[];
}

export interface ThemeConfig {
    primary: string;
    surface: string;
    background: string;
    text: string;
    text_dark: string;
    font: string;
}

export interface WidgetConfig {
    ui: UIConfig;
    theme: ThemeConfig;
}

export interface TokenLimits {
    maxSessionTokens: number;
    maxClientTokens: number;
}

export interface ClientTools {
    contact_form: string;
}


export interface ClientDoc {
    onService: boolean;
    id: string;
    domains: string[];
    prompt: string;
    createdAt: Date;
    ui: UIConfig;
    theme: ThemeConfig;
    limits: TokenLimits;
    tools: ClientTools;
}


export interface AgentDoc {
    id: string;
    master_prompt: string;
    created_at: Date;
    model: string;
    temperature: number;
}