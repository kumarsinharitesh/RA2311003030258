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

/**
 * Priority logic for notifications.
 * Placement > Result > Event.
 * In case of a tie, more recent Timestamp wins.
 */
export function comparePriority(a: Notification, b: Notification): number {
    const weightA = TYPE_WEIGHTS[a.Type] || 0;
    const weightB = TYPE_WEIGHTS[b.Type] || 0;

    if (weightA !== weightB) {
        return weightB - weightA; // Higher weight first
    }

    // Tie-breaker: Recency
    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    
    return timeB - timeA; // Newer time first
}

/**
 * Stage 1: Function to extract Top N notifications.
 * In a real application with streaming data, this would be backed by a Min-Heap 
 * to efficiently maintain the top 10 as new items arrive O(log K).
 * Given an array here, sorting is acceptable for the display purpose.
 */
export function getTopPriorityNotifications(notifications: Notification[], limit: number = 10): Notification[] {
    // Clone and sort the array
    const sorted = [...notifications].sort(comparePriority);
    return sorted.slice(0, limit);
}
