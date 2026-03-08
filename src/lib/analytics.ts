import { supabase } from './supabase';

export type EventType = 'page_view' | 'wa_click' | 'call_click' | 'form_submit';

export interface AnalyticsEvent {
    event_type: EventType;
    page_path: string;
    metadata?: Record<string, any>;
    session_id?: string;
}

// Simple session helper
const getSessionId = () => {
    let sessionId = localStorage.getItem('st_mama_session');
    if (!sessionId) {
        sessionId = Math.random().toString(36).substring(2, 15);
        localStorage.setItem('st_mama_session', sessionId);
    }
    return sessionId;
};

export const trackEvent = async (event: Omit<AnalyticsEvent, 'session_id' | 'page_path'>) => {
    try {
        const { error } = await supabase.from('analytics_events').insert({
            ...event,
            session_id: getSessionId(),
            page_path: window.location.pathname,
        });

        if (error) console.error('Analytics Error:', error.message);
    } catch (err) {
        console.error('Failed to log analytics:', err);
    }
};

// Hook-like component for page tracking
export const useAnalytics = () => {
    const logPageView = () => {
        trackEvent({ event_type: 'page_view' });
    };

    const logInteraction = (type: 'wa_click' | 'call_click', label: string) => {
        trackEvent({
            event_type: type,
            metadata: { label }
        });
    };

    return { logPageView, logInteraction };
};
