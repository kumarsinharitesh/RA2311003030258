# Stage 1

## Notification System Design: Priority Inbox

To ensure users do not miss critical notifications despite high volumes, we introduced a Priority Inbox. This system ranks notifications based on two key factors: **Weight** and **Recency**.

### Priority Logic
Notifications are assigned a numerical weight based on their type:
- **Placement:** 3 (Highest Priority)
- **Result:** 2 (Medium Priority)
- **Event:** 1 (Lowest Priority)

When two notifications share the same weight, **Recency** acts as the tie-breaker. The notification with the most recent `Timestamp` is ranked higher.

### Efficient Top 10 Maintenance Algorithm
In a real-time streaming environment where new notifications continuously arrive, re-sorting the entire dataset every time a new notification comes in is highly inefficient (`O(N log N)`). 

To efficiently maintain the Top 10 most important notifications, we can use a **Min-Heap (Priority Queue)** of a fixed size (`k = 10`):

1. **Initialization:** As notifications arrive, we insert them into the Min-Heap based on their computed priority score.
2. **Heap Capacity:** While the total number of processed notifications is less than 10, we simply add them to the heap (`O(log k)` time complexity per insertion).
3. **Continuous Streaming:** Once the heap reaches exactly 10 items, for every subsequent new notification, we compare its priority against the *root* of the Min-Heap (which represents the lowest priority item currently in the Top 10).
    - If the new notification has a **higher** priority than the root, we extract the root (`O(log k)`) and insert the new notification (`O(log k)`).
    - If it has a **lower** priority, we discard it.

**Why is this efficient?**
- Finding the lowest priority item in the top 10 is `O(1)` (it's always at the root).
- Updating the top 10 takes `O(log k)` operations, where `k` is 10. Since `k` is a small constant, the update operation is effectively `O(1)`.
- Memory footprint is extremely small, bounded by `O(k)`, as we only ever keep 10 items in memory rather than the entire notification history.
