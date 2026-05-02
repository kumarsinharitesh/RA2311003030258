export type NotificationType = "Placement" | "Result" | "Event";

export interface Notification {
    ID: string;
    Type: NotificationType;
    Message: string;
    Timestamp: string;
}

const TYPE_WEIGHTS: Record<NotificationType, number> = {
    "Placement": 3,
    "Result": 2,
    "Event": 1,
};


export function comparePriority(a: Notification, b: Notification): number {
    const weightA = TYPE_WEIGHTS[a.Type] || 0;
    const weightB = TYPE_WEIGHTS[b.Type] || 0;

    if (weightA !== weightB) {
        return weightB - weightA; 
    }

    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    
    return timeB - timeA; // Newer time first
}


export function getTopPriorityNotifications(notifications: Notification[], limit: number = 10): Notification[] {
    const sorted = [...notifications].sort(comparePriority);
    return sorted.slice(0, limit);
}
