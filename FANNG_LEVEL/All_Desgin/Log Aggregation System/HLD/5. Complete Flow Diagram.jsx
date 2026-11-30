5. Complete Flow Diagram
Microservices
 ├── User Service
 ├── Payment Service
 ├── Upload Service
 └── Search Service
          ↓
     Local Log Files
          ↓
   Log Collector Agent
   (Fluentd/Filebeat)
          ↓
        Kafka
          ↓
   Log Processing Service
          ↓
   Elasticsearch Storage
          ↓
        Kibana
          ↓
   Engineers Search Logs