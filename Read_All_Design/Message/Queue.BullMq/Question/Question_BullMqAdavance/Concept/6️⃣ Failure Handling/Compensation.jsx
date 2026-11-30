5. Compensation

Most important Microservice concept.

Imagine:

Order Created ✅
Payment Done ✅
Inventory Reduced ✅
Shipping Failed ❌

Now system is inconsistent.

Compensation means:

Undo Previous Steps

Example:

Refund Payment
Restore Inventory
Cancel Order

Flow:

Payment
   ↓
Inventory
   ↓
Shipping ❌
   ↓
Compensation
E-commerce Example
User Places Order
        ↓
Payment Service
        ↓
Inventory Service
        ↓
Shipping Service

Shipping fails:

Payment  ✅
Inventory ✅
Shipping ❌

Compensation:

Refund Payment
Add Stock Back

This pattern is called:

Saga Pattern
Interview Summary
Retry
→ Try again.

Backoff
→ Wait before retrying.

DLQ
→ Store permanently failed messages/jobs.

Recovery
→ Continue after crash/restart.

Compensation
→ Undo completed steps when a later step fails.
Easy Memory Trick
Failure
   ↓
Retry
   ↓
Backoff
   ↓
Still Fail?
   ↓
DLQ
   ↓
System Crash?
   ↓
Recovery
   ↓
Business Failure?
   ↓
Compensation

For Node.js backend interviews, Retry, Backoff, DLQ, and Compensation (Saga Pattern) are the most frequently discussed when designing reliable Kafka/BullMQ-based systems.