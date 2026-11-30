12. Queue-Based Architecture

Services:

Upload Service
Thumbnail Service
AI Moderation Service
Notification Service

All consume events independently.

Example:

IMAGE_UPLOADED

Consumers:

thumbnail-worker
moderation-worker
analytics-worker